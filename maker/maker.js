// 訂製機的畫面：手機預覽、左邊的選單（風格、字型、開機、排版、功能）、屬性面板（色輪、填色、外型、邊框、陰影）。
import {
    LOOKS, FILLS, SHAPES, BORDERS, SHADOWS, GOOGLE_FONTS, BOOTS, UNLOCKS, UI_STYLES, COLUMNS, ICON_SIZES, DOCKS, FILE_KEYS, SHELLS, SHELL_COLOR, shellModel,
    normalizeDesign, applyLook, iconStyle, boxCss, fillCss, hsvToHex, hexToHsv, pickFiles, googleFontHref
} from './design.js';
import { APPS, BASE_APPS } from './apps.js';
import { ICON_GROUPS } from './icons.js';
import { openStore } from './store.js';
import { playBoot } from './boot.js';
import { fontFileError } from '../js/core/user-font.js';

const TITLE = { wall: '桌布', icon: '圖示', button: '按鈕', dock: '下方的 Dock', label: '文字', page: 'App 裡面', shell: '外框（電腦／平板）' };
const $ = id => document.getElementById(id);

const store = openStore();
const files = {}; // 匯入的字型、開機圖（data 網址）
let design;
try {
    design = normalizeDesign(await store.get('design'));
    for (const key of FILE_KEYS) files[key] = await store.get(key);
} catch { design = normalizeDesign(null); }

let sel = null; // { kind: 'wall'|'icon'|'button'|'dock'|'label'|'page'|'shell', path, only }
let chip = 'c1'; // 色輪正在改哪一個顏色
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

function pickFile(accept, onFile) {
    const input = $('file');
    input.accept = accept;
    input.value = '';
    input.onchange = () => input.files[0] && onFile(input.files[0]);
    input.click();
}
const dataUrl = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
});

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
        row('怎麼進桌面', seg(UNLOCKS, design.unlock, id => { snapshot(); design.unlock = id; save(); drawBoot(); }))
    ].filter(Boolean));
}

// ───── 排版 ─────
function drawLayout() {
    const set = key => id => { snapshot(); design.layout = { ...design.layout, [key]: id }; save(); drawPhone(); drawLayout(); drawFrame(); };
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
    drawFrame();
}

function drawFrame() {
    $('frame').replaceChildren(
        row('型號', seg(SHELLS, shellModel(design), id => { snapshot(); setShell(id); if (sel?.kind === 'shell') drawPanel(); })),
        btn({ className: 'mk-go', textContent: '改外殼顏色', onclick: e => { sel = { kind: 'shell' }; mark(); drawPanel(e.clientY); } }),
        h('p', { className: 'mk-hint', textContent: '外框只在電腦和平板上看得到，手機上打開是滿版。' })
    );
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
    const el = paint(h('span', { className: 'mk-icon' }, !image && glyph(name || info(path).icon)), boxCss(iconStyle(design, path)), 'icon');
    if (image) el.style.background = `center / cover url("${image}")`;
    el.dataset.path = path;
    return el;
}

const pageColors = () => ({
    bg: design.page.bg || (design.dark ? '#1c1c1e' : '#ffffff'),
    ink: design.page.ink || (design.dark ? '#f5f5f7' : '#141413')
});

function drawPhone() {
    const phone = $('phone');
    const { layout } = design;
    phone.style.background = fillCss(design.wall);
    phone.style.fontFamily = previewFont();
    phone.style.setProperty('--cols', layout.columns);
    phone.style.setProperty('--icon', `${Math.round(ICON_SIZES.find(z => z.id === layout.icon).px * 0.83)}px`); // 預覽比真的手機小
    const text = `color: ${design.label}`;
    const date = new Intl.DateTimeFormat('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date());
    const { bg, ink } = pageColors();
    phone.replaceChildren(...[
        layout.ui === 'android' && paint(h('div', { className: 'mk-date', textContent: date }), text, 'label'),
        h('div', { className: 'mk-grid' }, design.apps.map(p => h('div', { className: 'mk-app' }, icon(p), layout.labels && paint(h('span', { className: 'mk-label', textContent: info(p).name }), text, 'label')))),
        paint(h('div', { className: 'mk-page' },
            h('span', { textContent: 'App 裡面的字長這樣' }),
            paint(btn({ className: 'mk-button', textContent: '按鈕' }), boxCss(design.button, { pill: true }), 'button')
        ), `background: ${bg}; color: ${ink}`, 'page'),
        layout.dock > 0 && paint(h('div', { className: 'mk-dock' }, design.apps.slice(0, layout.dock).map(icon)), boxCss(design.dock, { pill: true }), 'dock')
    ].filter(Boolean));
    drawShell();
    mark();
}

function mark() {
    const phone = $('phone');
    $('shell').classList.toggle('mk-sel', sel?.kind === 'shell');
    phone.classList.toggle('mk-sel', sel?.kind === 'wall');
    phone.querySelectorAll('[data-kind]').forEach(e => e.classList.toggle('mk-sel', !!sel && e.dataset.kind === sel.kind && (sel.kind !== 'icon' || !sel.only || e.dataset.path === sel.path)));
}

// ───── 目前選到的東西 ─────
function current() {
    if (sel.kind === 'label') return { c1: design.label };
    if (sel.kind === 'page') return pageColors();
    if (sel.kind === 'shell') return design.shell;
    if (sel.kind === 'icon' && sel.only) return iconStyle(design, sel.path);
    return design[sel.kind];
}
function patch(p) {
    if (sel.kind === 'label') design.label = p.c1;
    else if (sel.kind === 'page') design.page = { ...design.page, ...p };
    else if (sel.kind === 'shell') design.shell = { ...design.shell, ...p };
    else if (sel.kind === 'icon' && sel.only) design.overrides[sel.path] = { ...iconStyle(design, sel.path), ...p };
    else design[sel.kind] = { ...design[sel.kind], ...p };
    save();
    drawPhone();
}
function resetSelected() {
    const base = LOOKS.find(l => l.id === design.look);
    if (sel.kind === 'page') { design.page = { bg: '', ink: '' }; design.dark = false; }
    else if (sel.kind === 'shell') design.shell = { model: '', color: SHELL_COLOR };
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

const uploadPicture = path => pickFile('image/png,image/jpeg,image/webp', async file => {
    const bitmap = await createImageBitmap(file).catch(() => null);
    if (!bitmap) return alert('這個檔案讀不出圖片，換一張試試。');
    const side = Math.min(bitmap.width, bitmap.height);
    const canvas = h('canvas', { width: 192, height: 192 }); // 裁中間的正方形、縮小再存
    canvas.getContext('2d').drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 192, 192);
    setPicture(path, { image: canvas.toDataURL('image/png') });
});

function openDialog(title, ...body) {
    const dialog = $('dialog');
    dialog.replaceChildren(h('div', { className: 'mk-head' }, h('strong', { textContent: title }), btn({ className: 'mk-done', textContent: '關閉', onclick: () => dialog.close() })), ...body);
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

// ───── 下載安裝版 ─────
function downloadDesign() {
    const used = {
        ...(design.font.source === 'file' && { 'font-file': files['font-file'] }),
        ...(design.boot.style === 'file' && { 'boot-file': files['boot-file'] })
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify({ ...design, files: used })], { type: 'application/json' }));
    h('a', { href: url, download: '訂製機設定.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

const openDownload = () => openDialog('下載安裝版', h('ol', {},
    h('li', {}, 'iPhone 要先下載設定檔（Android、電腦可以跳過）', btn({ className: 'mk-go', textContent: '下載設定檔', onclick: downloadDesign })),
    h('li', {}, '打開訂製版', h('a', { className: 'mk-go', href: '../my.html', textContent: '打開訂製版' })),
    h('li', { textContent: '加到主畫面。iPhone：用 Safari 按「分享 → 加入主畫面」，從主畫面打開後，選剛剛下載的設定檔。Android：Chrome 選單按「安裝應用程式」或「加到主畫面」，外觀會自己套上。' })));

// ───── 面板 ─────
function drawPanel(clickY) {
    const panel = $('panel');
    panel.classList.toggle('open', !!sel);
    if (!sel) { panel.replaceChildren(h('p', { className: 'mk-hint', textContent: '點手機上的任何東西，這裡就會出現可以改的項目。' })); return; }
    if (clickY !== undefined) panel.classList.toggle('top', clickY > window.innerHeight / 2); // 手機上：抽屜放在另一半，不蓋住點的地方

    const v = current();
    const isBox = ['icon', 'button', 'dock'].includes(sel.kind);
    const hasFill = isBox || sel.kind === 'wall';
    const chips = [];
    if (sel.kind === 'label') chips.push({ id: 'c1', name: '文字顏色' });
    else if (sel.kind === 'page') chips.push({ id: 'bg', name: '背景' }, { id: 'ink', name: '文字' });
    else if (sel.kind === 'shell') { if (shellModel(design) !== 'none') chips.push({ id: 'color', name: '外殼顏色' }); }
    else {
        if (v.fill !== 'none') chips.push({ id: 'c1', name: v.fill === 'gradient' ? '顏色一' : '底色' });
        if (v.fill === 'gradient') chips.push({ id: 'c2', name: '顏色二' });
        if (sel.kind === 'icon' || sel.kind === 'button') chips.push({ id: 'ink', name: sel.kind === 'icon' ? '圖案' : '字' });
        if (isBox && (v.border || v.shadow === 'glow')) chips.push({ id: 'line', name: '邊框' });
    }
    if (!chips.some(c => c.id === chip)) chip = chips[0]?.id;

    const choice = (title, list, active, pick, content) => row(title, seg(list, active, id => { snapshot(); pick(id); drawPanel(); }, content));
    const angle = v.fill === 'gradient' && h('input', { type: 'range', min: 0, max: 360, step: 5, value: v.angle, onpointerdown: snapshot, oninput: e => patch({ angle: Number(e.target.value) }) });

    panel.replaceChildren(...[
        h('div', { className: 'mk-head' }, h('strong', { textContent: TITLE[sel.kind] }), btn({ className: 'mk-done', textContent: '完成', onclick: () => { sel = null; mark(); drawPanel(); } })),
        sel.kind === 'icon' && choice('改哪些', [{ id: 'all', name: '全部圖示' }, { id: 'one', name: `只有「${info(sel.path).name}」` }], sel.only ? 'one' : 'all', id => { sel.only = id === 'one'; mark(); }),
        sel.kind === 'icon' && row(`「${info(sel.path).name}」的圖案`, h('div', { className: 'mk-seg' },
            btn({ textContent: 'Google 圖示', onclick: () => openPicker(sel.path) }),
            btn({ textContent: '上傳 PNG', onclick: () => uploadPicture(sel.path) }),
            design.pictures[sel.path] && btn({ textContent: '換回原本', onclick: () => setPicture(sel.path, null) }))),
        sel.kind === 'icon' && row(`「${info(sel.path).name}」的順序`, h('div', { className: 'mk-seg' },
            btn({ textContent: '← 往前', onclick: () => move(sel.path, -1) }),
            btn({ textContent: '往後 →', onclick: () => move(sel.path, 1) }))),
        sel.kind === 'shell' && choice('型號', SHELLS, shellModel(design), setShell),
        sel.kind === 'page' && choice('深淺', [{ id: false, name: '淺色' }, { id: true, name: '深色' }], design.dark, id => { design.dark = id; save(); drawPhone(); }),
        hasFill && choice('填色', isBox ? FILLS : FILLS.slice(0, 2), v.fill, id => patch({ fill: id })),
        chips.length > 0 && choice('要改哪個顏色', chips, chip, id => { chip = id; }, c => { const dot = h('i'); dot.style.background = v[c.id]; return [h('span', { className: 'mk-chip' + (c.id === chip ? ' on' : '') }, dot, c.name)]; }),
        chips.length > 0 && colorWheel(),
        angle && row('漸層方向', angle),
        isBox && choice('外型', SHAPES, v.shape, id => patch({ shape: id }), o => { const i = h('i'); i.style.borderRadius = o.id === 'circle' ? o.r : `${parseInt(o.r, 10) * 0.56}px`; return [i, o.name]; }), // 示意圖比真的圖示小，圓角跟著縮
        isBox && choice('邊框', BORDERS, v.border, id => patch({ border: id })),
        isBox && choice('陰影', SHADOWS, v.shadow, id => patch({ shadow: id })),
        btn({ className: 'mk-reset', textContent: '這一項還原成原本的樣子', onclick: () => { snapshot(); resetSelected(); save(); drawPhone(); drawFrame(); drawPanel(); } })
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

function drawAll() { drawPhone(); drawLooks(); drawFont(); drawBoot(); drawLayout(); drawFrame(); drawApps(); drawPanel(); }

$('shell').addEventListener('click', e => {
    const t = e.target.closest('[data-kind]');
    if (!t) return;
    const kind = t.dataset.kind;
    sel = { kind, path: t.dataset.path, only: kind === 'icon' && !!design.overrides[t.dataset.path] };
    mark();
    drawPanel(e.clientY);
});
$('undo').onclick = () => { const last = past.pop(); if (!last) return; design = normalizeDesign(JSON.parse(last)); sel = null; save(); drawAll(); };
$('download').onclick = openDownload;
$('restart').onclick = () => { snapshot(); design = normalizeDesign(null); sel = null; save(); drawAll(); };

drawAll();
