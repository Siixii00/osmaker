// 訂製機的畫面：像 Figma 一樣，左邊先選畫面再選零件、中間是那個畫面的預覽、右邊是那個零件的屬性（色輪、填色、外型、邊框、陰影）。
import {
    LOOKS, FILLS, SHAPES, BORDERS, SHADOWS, GOOGLE_FONTS, BOOTS, UNLOCKS, UI_STYLES, COLUMNS, ICON_SIZES, DOCKS, FILE_KEYS, SHELLS, SHELL_COLOR, shellModel,
    BUBBLE_BASE, MAX_STICKERS, usedImages, SCREENS, screenParts,
    normalizeDesign, applyLook, iconStyle, boxCss, fillCss, hsvToHex, hexToHsv, pickFiles, googleFontHref
} from './design.js';
import { APPS, BASE_APPS } from './apps.js';
import { ICON_GROUPS } from './icons.js';
import { openStore } from './store.js';
import { ENTRY_TABLES, pickable, buildPack, normalizePack, parseBackup } from './pack.js';
import { playBoot } from './boot.js';
import { fontFileError } from '../js/core/user-font.js';

const TITLE = { wall: '桌布', icon: '圖示', button: '按鈕', dock: '下方的 Dock', label: '功能名稱', page: '背景和文字', shell: '外殼', bubbleMe: '我的氣泡', bubbleThem: '對方的氣泡' };
// 鎖定畫面的這兩樣和桌面是同一個設定，名字上講清楚
const LOCK_TITLE = { wall: '桌布（和桌面同一張）', label: '時間的顏色（和功能名稱同色）' };
const partName = kind => (screen === 'lock' && LOCK_TITLE[kind]) || TITLE[kind];
const BUBBLE = { bubbleMe: 'me', bubbleThem: 'them' };
const $ = id => document.getElementById(id);

const store = openStore();
const files = {}; // 匯入的字型、開機圖（data 網址）
const images = {}; // 圖庫和貼圖：代號 → data 網址
let gallery = []; // 圖庫裡的代號（貼圖記在 design.stickers）
let pack = null; // 下載時要順便帶走的世界書和角色
let design;
try {
    design = normalizeDesign(await store.get('design'));
    for (const key of FILE_KEYS) files[key] = await store.get(key);
    gallery = await store.get('gallery') || [];
    pack = normalizePack(await store.get('pack'));
    for (const id of new Set([...gallery, ...usedImages(design)])) images[id] = await store.get('img:' + id);
} catch { design = normalizeDesign(null); }

let sel = null; // { kind: 'wall'|'icon'|'button'|'dock'|'label'|'page'|'shell'|'bubbleMe'|'bubbleThem', path, only }
let chip = 'c1'; // 色輪正在改哪一個顏色
let screen = 'home'; // 正在改哪一個畫面
const past = [];

let timer = 0, warned = false;
const warn = () => { if (!warned) { warned = true; alert('這個瀏覽器存不下（空間不夠或在無痕模式），關掉網頁後改過的東西可能不會留著。'); } };
const flush = () => { clearTimeout(timer); timer = 0; store.set('design', design).catch(warn); };
const save = () => { clearTimeout(timer); timer = setTimeout(flush, 200); }; // 拖色輪時不要每一下都寫
window.addEventListener('pagehide', () => { if (timer) flush(); });
const saveFile = (key, value) => { files[key] = value; store.set(key, value).catch(warn); };

// 改之前先記一份，給「上一步」用
const snapshot = () => { const now = JSON.stringify(design); if (past.at(-1) !== now) past.push(now); if (past.length > 50) past.shift(); };
const info = path => APPS.find(a => a.path === path);
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.flat().filter(Boolean)); return e; };
const glyph = name => h('span', { className: 'material-symbols-outlined', textContent: name });
const btn = (props, ...kids) => h('button', { type: 'button', ...props }, ...kids);
const paint = (el, css, kind) => { el.style.cssText = css; if (kind) el.dataset.kind = kind; return el; };
const row = (title, ...kids) => h('div', { className: 'mk-row' }, h('span', { className: 'mk-name', textContent: title }), ...kids);
const seg = (list, active, pick, content = o => [o.name]) => h('div', { className: 'mk-seg' }, list.map(o =>
    btn({ className: o.id === active ? 'on' : '', onclick: () => pick(o.id) }, content(o))));

function pickFile(accept, onFile, multiple = false) {
    const input = $('file');
    input.accept = accept;
    input.multiple = multiple;
    input.value = '';
    input.onchange = () => input.files[0] && onFile(multiple ? [...input.files] : input.files[0]);
    input.click();
}
const dataUrl = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
});

// ───── 圖庫與貼圖 ─────
const IMAGE_TYPES = 'image/png,image/jpeg,image/webp,image/gif';

// 縮小再存：手機照片動輒好幾 MB。GIF 保留原檔才會動
async function shrink(file, max, gifLimit) {
    if (!IMAGE_TYPES.includes(file.type)) return null;
    if (file.type === 'image/gif') return file.size <= gifLimit ? dataUrl(file) : null;
    const bitmap = await createImageBitmap(file).catch(() => null);
    if (!bitmap) return null;
    const k = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = h('canvas', { width: Math.max(1, Math.round(bitmap.width * k)), height: Math.max(1, Math.round(bitmap.height * k)) });
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    if (file.type === 'image/jpeg') return canvas.toDataURL('image/jpeg', 0.85);
    const webp = canvas.toDataURL('image/webp', 0.85); // 保留透明；不支援的瀏覽器（Safari）會給 PNG
    if (webp.startsWith('data:image/webp')) return webp;
    return webp.length < 3_000_000 ? webp : canvas.toDataURL('image/jpeg', 0.85);
}

async function addImages(list, max, gifLimit) {
    const added = [];
    let bad = 0;
    for (const file of list) {
        const data = await shrink(file, max, gifLimit);
        if (!data) { bad++; continue; }
        const id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        images[id] = data;
        store.set('img:' + id, data).catch(warn);
        added.push({ id, name: file.name.replace(/\.[^.]+$/, '').slice(0, 20) });
    }
    if (bad) alert(`有 ${bad} 張加不進來：只能用 PNG、JPG、WEBP、GIF，而且 GIF 不能超過 ${gifLimit / 1024 / 1024}MB。`);
    return added;
}

const saveGallery = () => store.set('gallery', gallery).catch(warn);

const uploadToGallery = after => pickFile(IMAGE_TYPES, async list => {
    const added = await addImages(list, 1600, 8 * 1024 * 1024);
    if (!added.length) return;
    gallery = [...added.map(a => a.id), ...gallery];
    saveGallery();
    drawGallery();
    after?.(added[0].id);
}, true);

const thumbs = (ids, active, pick, remove) => h('div', { className: 'mk-thumbs' }, ids.filter(id => images[id]).map(id => {
    const b = btn({ className: 'mk-thumb' + (id === active ? ' on' : ''), ariaLabel: '這張圖', onclick: () => pick?.(id) });
    b.style.backgroundImage = `url("${images[id]}")`;
    return remove ? h('span', { className: 'mk-thumb-wrap' }, b, btn({ className: 'mk-x', textContent: '✕', ariaLabel: '刪掉這張', onclick: () => remove(id) })) : b;
}));

function removePicture(id) {
    if (!confirm('刪掉這張圖？用到它的地方會變回底色。')) return;
    gallery = gallery.filter(g => g !== id);
    saveGallery();
    delete images[id];
    store.set('img:' + id, undefined).catch(warn);
    drawGallery();
    drawPhone();
    drawPanel();
}

function drawGallery() {
    $('gallery').replaceChildren(
        btn({ className: 'mk-go', textContent: '上傳圖片（可一次選多張）', onclick: () => uploadToGallery() }),
        thumbs(gallery, null, null, removePicture),
        h('p', { className: 'mk-hint', textContent: '圖只存在你這台裝置。點桌布、圖示、按鈕、Dock 或聊天氣泡，把「填色」改成「圖片」就能用。請只放你自己有權使用的圖。' })
    );
}

const uploadStickers = () => pickFile(IMAGE_TYPES, async list => {
    const room = MAX_STICKERS - design.stickers.length;
    if (list.length > room) alert(`貼圖最多 ${MAX_STICKERS} 張，只加前 ${room} 張。`);
    const added = await addImages(list.slice(0, room), 320, 1024 * 1024);
    if (!added.length) return;
    snapshot();
    design.stickers = [...design.stickers, ...added.map(a => ({ id: a.id, name: a.name || '貼圖' }))];
    save();
    drawStickers();
    drawPhone();
}, true);

function drawStickers() {
    const remove = id => { snapshot(); design.stickers = design.stickers.filter(s => s.id !== id); save(); drawStickers(); drawPhone(); }; // 圖先留著，「上一步」才找得回來
    $('stickers').replaceChildren(
        btn({ className: 'mk-go', textContent: '上傳貼圖（可一次選多張）', onclick: uploadStickers }),
        thumbs(design.stickers.map(s => s.id), null, null, remove),
        h('p', { className: 'mk-hint', textContent: '裝好的手機裡，聊天室的貼圖就會有這些。' })
    );
}

// ───── 字型 ─────
function loadGoogle(family) {
    const id = `gf-${family}`;
    if (document.getElementById(id)) return Promise.resolve(true);
    return new Promise(resolve => {
        const link = h('link', { id, rel: 'stylesheet', href: googleFontHref(family) });
        link.onload = () => resolve(true);
        link.onerror = () => { link.remove(); resolve(false); };
        document.head.appendChild(link);
    });
}

let mounted = '';
async function mountFile() {
    const data = files['font-file'];
    if (!data || mounted === data) return;
    mounted = data;
    const face = new FontFace('MakerFont', await (await fetch(data)).arrayBuffer());
    await face.load();
    [...document.fonts].filter(f => f.family === 'MakerFont').forEach(f => document.fonts.delete(f));
    document.fonts.add(face);
}

function previewFont() {
    const { source, family } = design.font;
    if (source === 'google') { loadGoogle(family); return `"${family}", sans-serif`; }
    if (source === 'file') { mountFile(); return 'MakerFont, sans-serif'; }
    return '';
}

function setFont(font) {
    snapshot();
    design.font = font;
    save();
    drawPhone();
    drawFont();
}

async function useGoogle(family) {
    if (!/^[A-Za-z0-9 ]{1,60}$/.test(family)) return alert('Google 字型名稱只有英文、數字和空格，例如 Noto Sans TC');
    if (!await loadGoogle(family)) return alert('Google Fonts 上找不到這個名字（大小寫要一樣）');
    setFont({ source: 'google', family });
}

const uploadFont = () => pickFile('', async file => {
    const error = fontFileError(file.name, file.size);
    if (error) return alert(error);
    try { await new FontFace('probe', await file.arrayBuffer()).load(); }
    catch { return alert('這個檔案不是可以用的字型'); }
    saveFile('font-file', await dataUrl(file));
    setFont({ source: 'file', family: file.name.replace(/["\\<>/]/g, '_').slice(-100) });
});

function drawFont() {
    const { source, family } = design.font;
    const other = h('input', { type: 'text', placeholder: '貼上其他 Google 字型名稱', autocapitalize: 'off', spellcheck: false });
    if (source === 'google' && !GOOGLE_FONTS.some(([f]) => f === family)) other.value = family;
    other.onchange = () => { if (other.value.trim()) useGoogle(other.value.trim()); };
    $('font').replaceChildren(
        h('div', { className: 'mk-seg' },
            btn({ className: source === 'default' ? 'on' : '', textContent: '原本', onclick: () => setFont({ source: 'default', family: '' }) }),
            GOOGLE_FONTS.map(([f, name]) => btn({ className: source === 'google' && family === f ? 'on' : '', textContent: name, title: f, onclick: () => useGoogle(f) }))),
        other,
        btn({ className: 'mk-go', textContent: source === 'file' ? `已匯入 ${family}（換一個）` : '匯入自己的字型檔', onclick: uploadFont }),
        h('p', { className: 'mk-hint', textContent: 'Google 字型要連網，選了會向 Google 下載。改字的顏色：直接點手機上的字。' })
    );
}

// ───── 開機與解鎖 ─────
const preview = () => playBoot(design, files['boot-file'], $('phone'));

function setBoot(style) {
    snapshot();
    design.boot = { ...design.boot, style };
    save();
    drawBoot();
    preview();
}

const uploadBoot = () => pickFile('image/gif,image/png,image/jpeg,image/webp', async file => {
    if (file.size > 8 * 1024 * 1024) return alert('圖太大（超過 8MB），換一張小一點的。');
    const data = await dataUrl(file);
    if (!pickFiles({ 'boot-file': data })['boot-file']) return alert('只能用 GIF、PNG、JPG、WEBP。');
    saveFile('boot-file', data);
    setBoot('file');
});

function drawBoot() {
    const { style, text } = design.boot;
    const words = h('input', { type: 'text', maxLength: 30, placeholder: '開機時顯示的字（可以空著）', value: text });
    words.onchange = () => { snapshot(); design.boot = { ...design.boot, text: words.value.trim() }; save(); preview(); };
    $('boot').replaceChildren(...[
        row('開機動畫', seg(BOOTS, style, id => (id === 'file' && !files['boot-file'] ? uploadBoot() : setBoot(id)))),
        style === 'file' && btn({ className: 'mk-go', textContent: '換一張圖／GIF', onclick: uploadBoot }),
        style !== 'none' && words,
        style !== 'none' && btn({ className: 'mk-go', textContent: '播放看看', onclick: preview }),
        row('怎麼進桌面', seg(UNLOCKS, design.unlock, id => { snapshot(); design.unlock = id; save(); drawBoot(); drawPhone(); }))
    ].filter(Boolean));
}

// ───── 排版 ─────
function drawLayout() {
    const set = key => id => {
        snapshot();
        design.layout = { ...design.layout, [key]: id };
        save();
        if (sel && !screenParts(design, screen).includes(sel.kind)) sel = null; // 剛把那個零件關掉了
        drawNav(); drawPhone(); drawPanel(); drawLayout();
    };
    const { layout } = design;
    $('layout').replaceChildren(
        row('桌面風格', seg(UI_STYLES, layout.ui, set('ui'))),
        row('一排幾個', seg(COLUMNS, layout.columns, set('columns'))),
        row('圖示大小', seg(ICON_SIZES, layout.icon, set('icon'))),
        row('功能名稱', seg([{ id: true, name: '顯示' }, { id: false, name: '不顯示' }], layout.labels, set('labels'))),
        row('下方的 Dock', seg(DOCKS, layout.dock, set('dock'))),
        h('p', { className: 'mk-hint', textContent: '要換功能的順序：點手機上的圖示，按「往前」「往後」。' })
    );
}

// ───── 外框（電腦／平板） ─────
function setShell(model) {
    design.shell = { ...design.shell, model };
    save();
    drawPhone();
   
}

// 預覽大約是實際大小的八成：邊寬、外框圓角、螢幕圓角
const SHELL_VIEW = {
    notch: ['8px', 42, 34], pill: ['7px', 46, 39], hole: ['7px', 30, 23], drop: ['7px', 34, 27], full: ['6px', 38, 32],
    button: ['50px 11px 70px', 42, 3], tablet: ['18px', 34, 16], none: ['0', 6, 6]
};

function drawShell() {
    const shell = $('shell'), phone = $('phone');
    const model = shellModel(design), { color } = design.shell;
    const [padding, outer, inner] = SHELL_VIEW[model];
    Object.assign(shell.style, { padding, borderRadius: `${outer}px`, background: model === 'none' ? 'transparent' : color });
    phone.style.borderRadius = `${inner}px`;
    phone.style.width = model === 'tablet' ? '440px' : '';
    shell.querySelectorAll('.mk-deco').forEach(e => e.remove());
    const deco = (className, background) => {
        const el = h('i', { className: `mk-deco ${className}` });
        el.dataset.kind = 'shell';
        if (background) el.style.background = background;
        return el;
    };
    if (model !== 'full' && model !== 'none') shell.append(deco(`mk-cut-${model}`, { notch: color, drop: color, button: '#3a3a3c' }[model] || '#000'));
    if (model === 'button') shell.append(deco('mk-home'));
}

// ───── 手機預覽 ─────
function icon(path) {
    const { image, icon: name } = design.pictures[path] || {};
    const el = paint(h('span', { className: 'mk-icon' }, !image && glyph(name || info(path).icon)), boxCss(iconStyle(design, path), { images }), 'icon');
    if (image) el.style.background = `center / cover url("${image}")`;
    el.dataset.path = path;
    return el;
}

const bubble = (who, text) => paint(h('div', { className: `mk-bubble ${who}`, textContent: text }), boxCss(design.bubbles[who] || BUBBLE_BASE[who], { pill: true, images }), who === 'me' ? 'bubbleMe' : 'bubbleThem');

const pageColors = () => ({
    bg: design.page.bg || (design.dark ? '#1c1c1e' : '#ffffff'),
    ink: design.page.ink || (design.dark ? '#f5f5f7' : '#141413')
});

// 每個畫面裡放什麼；外框那頁看的是桌面
function views(date) {
    const { layout } = design;
    const text = `color: ${design.label}`;
    const home = () => [
        layout.ui === 'android' && paint(h('div', { className: 'mk-date', textContent: date }), text, 'label'),
        h('div', { className: 'mk-grid' }, design.apps.map(p => h('div', { className: 'mk-app' }, icon(p), layout.labels && paint(h('span', { className: 'mk-label', textContent: info(p).name }), text, 'label')))),
        layout.dock > 0 && paint(h('div', { className: 'mk-dock' }, design.apps.slice(0, layout.dock).map(icon)), boxCss(design.dock, { pill: true, images }), 'dock')
    ];
    const lock = () => [
        paint(h('div', { className: 'mk-lock' }, h('b', { textContent: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false }) }), h('span', { textContent: date })), text, 'label'),
        paint(h('div', { className: 'mk-unlock', textContent: { up: '上滑解鎖', right: '往右滑解鎖', tap: '點一下解鎖' }[design.unlock] || '現在設定「直接進桌面」，不會出現鎖定畫面' }), text, 'label')
    ];
    const sticker = images[design.stickers[0]?.id];
    const chat = () => [
        h('div', { className: 'mk-title', textContent: '聊天室' }),
        bubble('them', '你今天過得好嗎？'),
        bubble('me', '很好呀！'),
        bubble('them', '那就好～'),
        sticker && h('img', { className: 'mk-sticker', src: sticker, alt: '' }),
        h('div', { className: 'mk-input', textContent: '輸入訊息…' })
    ];
    const app = () => [
        h('div', { className: 'mk-title', textContent: '設定' }),
        h('div', { className: 'mk-card' }, ['通知', '外觀', '關於'].map(t => h('span', { textContent: t }))),
        h('p', { textContent: 'App 裡面的字長這樣' }),
        paint(btn({ className: 'mk-button', textContent: '按鈕' }), boxCss(design.button, { pill: true, images }), 'button')
    ];
    return { home, lock, chat, app, frame: home };
}

function drawPhone() {
    const phone = $('phone');
    const { layout } = design;
    const { bg, ink } = pageColors();
    phone.style.background = screen === 'app' ? bg : screen === 'chat' ? '#faf9f6' : fillCss(design.wall, images);
    phone.style.color = screen === 'app' ? ink : '';
    // 點到空白的地方算哪個零件（聊天室的底色不在這裡改）
    const back = { home: 'wall', lock: 'wall', app: 'page' }[screen];
    if (back) phone.dataset.kind = back;
    else delete phone.dataset.kind;
    phone.style.fontFamily = previewFont();
    phone.style.setProperty('--cols', layout.columns);
    phone.style.setProperty('--icon', `${Math.round(ICON_SIZES.find(z => z.id === layout.icon).px * 0.83)}px`); // 預覽比真的手機小
    const date = new Intl.DateTimeFormat('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date());
    phone.replaceChildren(...views(date)[screen]().filter(Boolean));
    drawShell();
    mark();
}

function mark() {
    const phone = $('phone');
    $('shell').classList.toggle('mk-sel', sel?.kind === 'shell');
    phone.classList.toggle('mk-sel', !!sel && sel.kind === phone.dataset.kind);
    phone.querySelectorAll('[data-kind]').forEach(e => e.classList.toggle('mk-sel', !!sel && e.dataset.kind === sel.kind && (sel.kind !== 'icon' || !sel.only || e.dataset.path === sel.path)));
    document.querySelectorAll('#parts button').forEach(e => e.classList.toggle('on', e.dataset.part === sel?.kind));
}

// ───── 選畫面、選零件 ─────
function drawNav() {
    $('screens').replaceChildren(...SCREENS.map(s => btn({ className: s.id === screen ? 'on' : '', textContent: s.name, onclick: () => { screen = s.id; sel = null; drawNav(); drawPhone(); drawPanel(); } })));
    $('parts').replaceChildren(...screenParts(design, screen).map(kind => {
        const b = btn({ textContent: partName(kind), onclick: () => {
            select(kind, design.apps[0], false);
            // 手機上：抽屜放在那個零件的另一半
            const r = $('shell').querySelector('.mk-sel')?.getBoundingClientRect();
            drawPanel(r && r.top + r.height / 2);
        } });
        b.dataset.part = kind;
        return b;
    }));
    document.querySelectorAll('[data-screen]').forEach(e => { e.hidden = e.dataset.screen !== screen; });
    mark();
}

function select(kind, path, only) {
    sel = { kind, path, only };
    mark();
}

// ───── 目前選到的東西 ─────
function current() {
    if (sel.kind === 'label') return { c1: design.label };
    if (sel.kind === 'page') return pageColors();
    if (sel.kind === 'shell') return design.shell;
    if (BUBBLE[sel.kind]) return design.bubbles[BUBBLE[sel.kind]] || BUBBLE_BASE[BUBBLE[sel.kind]];
    if (sel.kind === 'icon' && sel.only) return iconStyle(design, sel.path);
    return design[sel.kind];
}
function patch(p) {
    if (sel.kind === 'label') design.label = p.c1;
    else if (sel.kind === 'page') design.page = { ...design.page, ...p };
    else if (sel.kind === 'shell') design.shell = { ...design.shell, ...p };
    else if (BUBBLE[sel.kind]) design.bubbles = { ...design.bubbles, [BUBBLE[sel.kind]]: { ...current(), ...p } };
    else if (sel.kind === 'icon' && sel.only) design.overrides[sel.path] = { ...iconStyle(design, sel.path), ...p };
    else design[sel.kind] = { ...design[sel.kind], ...p };
    save();
    drawPhone();
}
function resetSelected() {
    const base = LOOKS.find(l => l.id === design.look);
    if (sel.kind === 'page') { design.page = { bg: '', ink: '' }; design.dark = false; }
    else if (sel.kind === 'shell') design.shell = { model: '', color: SHELL_COLOR };
    else if (BUBBLE[sel.kind]) design.bubbles = { ...design.bubbles, [BUBBLE[sel.kind]]: null };
    else if (sel.kind === 'icon' && sel.only) { delete design.overrides[sel.path]; sel.only = false; }
    else design[sel.kind] = typeof base[sel.kind] === 'string' ? base[sel.kind] : { ...base[sel.kind] };
}

// ───── 色輪 ─────
function colorWheel() {
    let { h: hue, s, v } = hexToHsv(current()[chip]);
    const knob = h('i', { className: 'mk-knob' });
    const disc = h('div', { className: 'mk-wheel' }, knob);
    const bright = h('input', { type: 'range', className: 'mk-bright', min: 0, max: 100, value: Math.round(v * 100), ariaLabel: '明暗' });
    const place = () => {
        const a = hue * Math.PI / 180;
        Object.assign(knob.style, { left: `${50 + 50 * s * Math.sin(a)}%`, top: `${50 - 50 * s * Math.cos(a)}%`, background: hsvToHex(hue, s, v) });
        bright.style.background = `linear-gradient(90deg, #000, ${hsvToHex(hue, s, 1)})`;
    };
    const apply = () => {
        const hex = hsvToHex(hue, s, v);
        place();
        const dot = $('panel').querySelector('.mk-chip.on i');
        if (dot) dot.style.background = hex;
        patch({ [chip]: hex });
    };
    const pick = e => {
        const r = disc.getBoundingClientRect();
        const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
        hue = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
        s = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
        if (v < 0.15) v = 1; // 原本是黑色時，點色輪要看得到顏色
        apply();
    };
    disc.onpointerdown = e => { snapshot(); disc.setPointerCapture(e.pointerId); pick(e); disc.onpointermove = pick; };
    disc.onpointerup = disc.onpointercancel = () => { disc.onpointermove = null; };
    bright.onpointerdown = snapshot;
    bright.oninput = () => { v = bright.value / 100; apply(); };
    place();
    return h('div', { className: 'mk-color' }, disc, bright);
}

// ───── 換圖案、順序 ─────
function setPicture(path, value) {
    snapshot();
    if (value) design.pictures[path] = value;
    else delete design.pictures[path];
    save();
    drawPhone();
    drawPanel();
}

function move(path, step) {
    const apps = [...design.apps];
    const from = apps.indexOf(path), to = from + step;
    if (to < 0 || to >= apps.length) return;
    snapshot();
    [apps[from], apps[to]] = [apps[to], apps[from]];
    design.apps = apps;
    save();
    drawPhone();
}

async function setIconImage(path, blob) {
    const bitmap = await createImageBitmap(blob).catch(() => null);
    if (!bitmap) return alert('這個檔案讀不出圖片，換一張試試。');
    const side = Math.min(bitmap.width, bitmap.height);
    const canvas = h('canvas', { width: 192, height: 192 }); // 裁中間的正方形、縮小再存
    canvas.getContext('2d').drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 192, 192);
    setPicture(path, { image: canvas.toDataURL('image/png') });
}
const uploadPicture = path => pickFile('image/png,image/jpeg,image/webp', file => setIconImage(path, file));

function openDialog(title, ...body) {
    const dialog = $('dialog');
    dialog.replaceChildren(h('div', { className: 'mk-head' }, h('strong', { textContent: title }), btn({ className: 'mk-done', textContent: '關閉', onclick: () => dialog.close() })), ...body.flat().filter(Boolean));
    if (!dialog.open) dialog.showModal();
}

let group = 0;
function openPicker(path) {
    const search = h('input', { type: 'text', placeholder: '搜尋，或貼上圖示名稱（例如 pets）', autocapitalize: 'off', spellcheck: false });
    const tabs = h('div', { className: 'mk-seg' });
    const grid = h('div', { className: 'mk-icons' });
    const cell = name => btn({ title: name, onclick: () => { $('dialog').close(); setPicture(path, { icon: name }); } }, glyph(name));
    const draw = () => {
        const q = search.value.trim().toLowerCase().replace(/ +/g, '_');
        const found = ICON_GROUPS.flatMap(g => g.icons).filter(n => n.includes(q));
        const typed = /^[a-z0-9_]{1,40}$/.test(q) && !found.includes(q) && cell(q);
        tabs.replaceChildren(...ICON_GROUPS.map((g, i) => btn({ className: !q && i === group ? 'on' : '', textContent: g.name, onclick: () => { group = i; search.value = ''; draw(); } })));
        grid.replaceChildren(...[typed, ...(q ? [...new Set(found)] : ICON_GROUPS[group].icons).map(cell)].filter(Boolean));
        // 打的名字 Google 沒有這個圖示時，字型只會印出英文字（比一格寬），拿掉
        if (typed && typed.firstChild.offsetWidth > 36) typed.remove();
    };
    search.oninput = draw;
    openDialog(`「${info(path).name}」的圖案`, search, tabs, grid,
        h('a', { href: 'https://fonts.google.com/icons', target: '_blank', rel: 'noopener', textContent: '到 Google Fonts 找更多圖示名稱' }));
    draw();
}

function openGalleryIcon(path) {
    openDialog(`「${info(path).name}」用哪張圖`, thumbs(gallery, null, async id => { $('dialog').close(); setIconImage(path, await (await fetch(images[id])).blob()); }));
}

// ───── 順便帶世界書和角色 ─────
// 直接讀同一個瀏覽器裡小手機的資料（只讀）。沒有的話不要幫忙建一個空的資料庫
async function readSiios() {
    const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('sxios');
        req.onupgradeneeded = () => req.transaction.abort();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
    const read = (table, action) => new Promise((resolve, reject) => {
        if (!db.objectStoreNames.contains(table)) return resolve(undefined);
        const req = action(db.transaction(table).objectStore(table));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
    try {
        const data = { worldbooks: (await read('settings', s => s.get('worldbooks')))?.value };
        for (const table of ['characters', ...Object.values(ENTRY_TABLES)]) data[table] = await read(table, s => s.getAll());
        return data;
    } finally { db.close(); }
}

function setPack(next) {
    pack = next;
    store.set('pack', next ?? undefined).catch(warn);
    flush(); // 訂製版手機是照著存好的設定去拿這包資料，沒改過外觀也要存一份
}

const packSummary = () => {
    if (!pack) return '目前不帶';
    const books = new Set(pack.books.map(b => b.id));
    const loose = Object.values(pack.entries).flat().filter(e => !books.has(e.book_id)).length;
    return `會帶 ${pack.characters.length} 個角色、${pack.books.length} 本世界書${loose ? `、${loose} 條沒歸進書的條目` : ''}`;
};

const hint = text => h('p', { className: 'mk-hint', textContent: text });

function openPackSource(problem) {
    openDialog('世界書和角色從哪裡拿？',
        problem && h('p', { textContent: problem }),
        btn({ className: 'mk-go', textContent: '這個瀏覽器裡的小手機', onclick: async () => {
            const data = await readSiios().catch(() => null);
            if (data) openPackList(data);
            else openPackSource('這個瀏覽器裡沒有小手機的資料，改用備份檔試試。');
        } }),
        btn({ className: 'mk-go', textContent: '選小手機的備份檔', onclick: () => {
            $('dialog').close();
            pickFile('application/json,.json', async file => {
                const data = parseBackup(await file.text());
                if (data) openPackList(data);
                else openPackSource('這個檔案不是小手機的備份檔。');
            });
        } }),
        hint('小手機是加到 iPhone 主畫面的話，這裡直接讀不到：先在小手機「設定 → 資料備份與還原」下載備份檔，再選那個檔案。')
    );
}

function openPackList(data) {
    const can = pickable(data);
    const check = (value, text) => {
        const box = h('input', { type: 'checkbox', checked: true, value });
        return { box, label: h('label', { className: 'mk-check' }, box, h('span', { textContent: text })) };
    };
    const nameOf = id => can.characters.find(c => c.id === id)?.name;
    const characters = can.characters.map(c => check(c.id, c.name || '未命名'));
    const books = can.books.map(b => check(b.id, `${b.name}（${b.count} 條${b.character_ids?.length ? '，只給 ' + (b.character_ids.map(nameOf).filter(Boolean).join('、') || '沒帶到的角色') + ' 用' : ''}）`));
    const loose = can.loose > 0 && check('', `沒歸進書的條目（${can.loose} 條）`);
    const picked = rows => rows.filter(r => r.box.checked).map(r => r.box.value);
    openDialog('要帶哪些？',
        h('strong', { textContent: '角色' }),
        characters.length ? characters.map(r => r.label) : hint('沒有可以帶的角色'),
        h('strong', { textContent: '世界書' }),
        books.length || loose ? [...books.map(r => r.label), loose && loose.label] : hint('沒有可以帶的世界書'),
        (can.locked.characters > 0 || can.locked.books > 0) && hint(`匯入的角色卡和書依規則不能帶出（${can.locked.characters} 個角色、${can.locked.books} 本書）。`),
        btn({ className: 'mk-go', textContent: '帶這些', onclick: () => {
            setPack(buildPack(data, { characters: picked(characters), books: picked(books), loose: !!(loose && loose.box.checked) }));
            openDownload();
        } })
    );
}

// ───── 下載安裝版 ─────
function downloadDesign() {
    const used = {
        ...(design.font.source === 'file' && { 'font-file': files['font-file'] }),
        ...(design.boot.style === 'file' && { 'boot-file': files['boot-file'] }),
        ...Object.fromEntries(usedImages(design).map(id => ['img:' + id, images[id]]))
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify({ ...design, files: used, ...(pack && { data: pack }) })], { type: 'application/json' }));
    h('a', { href: url, download: '訂製機設定.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

const openDownload = () => openDialog('下載安裝版', h('ol', {},
    h('li', {}, `要順便帶世界書和角色嗎？（${packSummary()}）`,
        btn({ className: 'mk-go', textContent: pack ? '重新挑' : '挑要帶的', onclick: () => openPackSource() }),
        pack && btn({ className: 'mk-go', textContent: '不帶了', onclick: () => { setPack(null); openDownload(); } }),
        pack && hint('設定檔裡會有這些角色和世界書，自己用就好，不要傳給別人。API 金鑰不會帶，裝好後自己填。')),
    h('li', {}, 'iPhone 要先下載設定檔（Android、電腦可以跳過）', btn({ className: 'mk-go', textContent: '下載設定檔', onclick: downloadDesign })),
    h('li', {}, '打開訂製版', h('a', { className: 'mk-go', href: '../my.html', textContent: '打開訂製版' })),
    h('li', { textContent: '加到主畫面。iPhone：用 Safari 按「分享 → 加入主畫面」，從主畫面打開後，選剛剛下載的設定檔。Android：Chrome 選單按「安裝應用程式」或「加到主畫面」，外觀會自己套上。' })));

// ───── 面板 ─────
// 改成「圖片」要先有圖：圖庫是空的就先上傳
function setFill(id) {
    if (id !== 'image') return patch({ fill: id });
    const use = image => patch({ fill: 'image', image });
    const image = images[current().image] ? current().image : gallery[0];
    if (image) use(image);
    else uploadToGallery(first => { use(first); drawPanel(); });
}

function drawPanel(clickY) {
    const panel = $('panel');
    panel.classList.toggle('open', !!sel);
    if (!sel) { panel.replaceChildren(h('p', { className: 'mk-hint', textContent: '先選畫面，再點要改的零件，這裡就會出現可以改的項目。' })); return; }
    if (clickY !== undefined) panel.classList.toggle('top', clickY > window.innerHeight / 2); // 手機上：抽屜放在另一半，不蓋住點的地方

    const v = current();
    const isBox = ['icon', 'button', 'dock'].includes(sel.kind) || !!BUBBLE[sel.kind];
    const hasFill = isBox || sel.kind === 'wall';
    const chips = [];
    if (sel.kind === 'label') chips.push({ id: 'c1', name: '文字顏色' });
    else if (sel.kind === 'page') chips.push({ id: 'bg', name: '背景' }, { id: 'ink', name: '文字' });
    else if (sel.kind === 'shell') { if (shellModel(design) !== 'none') chips.push({ id: 'color', name: '外殼顏色' }); }
    else {
        if (v.fill !== 'none') chips.push({ id: 'c1', name: v.fill === 'gradient' ? '顏色一' : '底色' });
        if (v.fill === 'gradient') chips.push({ id: 'c2', name: '顏色二' });
        if (isBox && sel.kind !== 'dock') chips.push({ id: 'ink', name: sel.kind === 'icon' ? '圖案' : '字' });
        if (isBox && (v.border || v.shadow === 'glow')) chips.push({ id: 'line', name: '邊框' });
    }
    if (!chips.some(c => c.id === chip)) chip = chips[0]?.id;

    const choice = (title, list, active, pick, content) => row(title, seg(list, active, id => { snapshot(); pick(id); drawPanel(); }, content));
    const angle = v.fill === 'gradient' && h('input', { type: 'range', min: 0, max: 360, step: 5, value: v.angle, onpointerdown: snapshot, oninput: e => patch({ angle: Number(e.target.value) }) });

    panel.replaceChildren(...[
        h('div', { className: 'mk-head' }, h('strong', { textContent: partName(sel.kind) }), btn({ className: 'mk-done', textContent: '完成', onclick: () => { sel = null; mark(); drawPanel(); } })),
        sel.kind === 'icon' && choice('改哪些', [{ id: 'all', name: '全部圖示' }, { id: 'one', name: `只有「${info(sel.path).name}」` }], sel.only ? 'one' : 'all', id => { sel.only = id === 'one'; mark(); }),
        sel.kind === 'icon' && row(`「${info(sel.path).name}」的圖案`, h('div', { className: 'mk-seg' },
            btn({ textContent: 'Google 圖示', onclick: () => openPicker(sel.path) }),
            btn({ textContent: '上傳 PNG', onclick: () => uploadPicture(sel.path) }),
            gallery.length > 0 && btn({ textContent: '從圖庫挑', onclick: () => openGalleryIcon(sel.path) }),
            design.pictures[sel.path] && btn({ textContent: '換回原本', onclick: () => setPicture(sel.path, null) }))),
        sel.kind === 'icon' && row(`「${info(sel.path).name}」的順序`, h('div', { className: 'mk-seg' },
            btn({ textContent: '← 往前', onclick: () => move(sel.path, -1) }),
            btn({ textContent: '往後 →', onclick: () => move(sel.path, 1) }))),
        sel.kind === 'shell' && choice('型號', SHELLS, shellModel(design), setShell),
        sel.kind === 'shell' && hint('外框只在電腦和平板上看得到，手機上打開是滿版。'),
        sel.kind === 'page' && choice('深淺', [{ id: false, name: '淺色' }, { id: true, name: '深色' }], design.dark, id => { design.dark = id; save(); drawPhone(); }),
        hasFill && choice('填色', isBox ? FILLS : FILLS.filter(f => ['solid', 'gradient', 'image'].includes(f.id)), v.fill, setFill),
        hasFill && v.fill === 'image' && row('用哪張圖', thumbs(gallery, v.image, id => { snapshot(); patch({ image: id }); drawPanel(); }),
            btn({ className: 'mk-go', textContent: '上傳新的圖', onclick: () => uploadToGallery(id => { snapshot(); patch({ fill: 'image', image: id }); drawPanel(); }) })),
        chips.length > 0 && choice('要改哪個顏色', chips, chip, id => { chip = id; }, c => { const dot = h('i'); dot.style.background = v[c.id]; return [h('span', { className: 'mk-chip' + (c.id === chip ? ' on' : '') }, dot, c.name)]; }),
        chips.length > 0 && colorWheel(),
        angle && row('漸層方向', angle),
        isBox && choice('外型', SHAPES, v.shape, id => patch({ shape: id }), o => { const i = h('i'); i.style.borderRadius = o.id === 'circle' ? o.r : `${parseInt(o.r, 10) * 0.56}px`; return [i, o.name]; }), // 示意圖比真的圖示小，圓角跟著縮
        isBox && choice('邊框', BORDERS, v.border, id => patch({ border: id })),
        isBox && choice('陰影', SHADOWS, v.shadow, id => patch({ shadow: id })),
        btn({ className: 'mk-reset', textContent: '這一項還原成原本的樣子', onclick: () => { snapshot(); resetSelected(); save(); drawPhone(); drawPanel(); } })
    ].filter(Boolean));
}

// ───── 風格與功能清單 ─────
function drawLooks() {
    $('looks').replaceChildren(...LOOKS.map(l => {
        const mini = h('div', { className: 'mk-mini' }, paint(h('i'), boxCss(l.icon)), paint(h('i'), boxCss(l.icon)), paint(h('b'), boxCss(l.button, { pill: true })));
        mini.style.background = fillCss(l.wall);
        return btn({ className: 'mk-look' + (design.look === l.id ? ' on' : ''), onclick: () => { snapshot(); design = applyLook(design, l.id); sel = null; save(); drawAll(); } }, mini, h('span', { textContent: l.name }));
    }));
}

function drawApps() {
    $('apps').replaceChildren(...APPS.map(a => {
        const on = design.apps.includes(a.path);
        return btn({
            className: 'mk-pick' + (on ? ' on' : ''), disabled: BASE_APPS.includes(a.path),
            onclick: () => { snapshot(); design.apps = on ? design.apps.filter(p => p !== a.path) : [...design.apps, a.path]; save(); drawPhone(); drawApps(); }
        }, glyph(a.icon), h('span', { textContent: a.name }));
    }));
}

function drawAll() { drawNav(); drawPhone(); drawLooks(); drawGallery(); drawStickers(); drawFont(); drawBoot(); drawLayout(); drawApps(); drawPanel(); }

$('shell').addEventListener('click', e => {
    const t = e.target.closest('[data-kind]');
    const kind = screen === 'frame' ? 'shell' : t?.dataset.kind;
    if (!screenParts(design, screen).includes(kind)) return; // 只改這個畫面上的零件
    select(kind, t?.dataset.path, kind === 'icon' && !!design.overrides[t.dataset.path]);
    drawPanel(e.clientY);
});
$('undo').onclick = () => { const last = past.pop(); if (!last) return; design = normalizeDesign(JSON.parse(last)); sel = null; save(); drawAll(); };
$('download').onclick = openDownload;
$('restart').onclick = () => { snapshot(); design = normalizeDesign(null); sel = null; save(); drawAll(); };

drawAll();
