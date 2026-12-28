// 訂製機的設定資料與換算（純函式，可在 node 測試）。
// 畫面上每一塊（圖示、按鈕、Dock）都是同一種「方塊」：填色、外型、邊框、陰影；使用者用按的改，不用寫 CSS。
import { APPS, BASE_APPS, DEFAULT_APPS } from './apps.js';
import { normalizeIcons } from '../js/core/app-icons.js';
import { inverseChain } from '../js/core/appearance.js';

export const FILLS = [{ id: 'solid', name: '單色' }, { id: 'gradient', name: '漸層' }, { id: 'glass', name: '霧面' }, { id: 'none', name: '透明' }, { id: 'image', name: '圖片' }];
// 使用者圖庫裡的圖用代號記（g…），圖本身另外存（檔案大）
export const IMAGE_ID = /^g[a-z0-9]{4,20}$/;
const IMAGE_KEY = /^img:g[a-z0-9]{4,20}$/;
const IMAGE_DATA = /^data:image\/(gif|png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
export const MAX_STICKERS = 100;
export const SHAPES = [{ id: 'square', name: '直角', r: '4px' }, { id: 'round', name: '圓角', r: '14px' }, { id: 'soft', name: '大圓角', r: '22px' }, { id: 'circle', name: '圓／膠囊', r: '50%', pill: '999px' }];
export const BORDERS = [{ id: 0, name: '無' }, { id: 1, name: '細' }, { id: 3, name: '粗' }];
export const SHADOWS = [{ id: 'none', name: '無' }, { id: 'soft', name: '柔和' }, { id: 'hard', name: '硬陰影' }, { id: 'bevel', name: '立體' }, { id: 'glow', name: '發光' }];

// Google Fonts 上有的幾款（也可以自己貼別的名字）
export const GOOGLE_FONTS = [['Noto Sans TC', '黑體'], ['Noto Serif TC', '宋體'], ['LXGW WenKai TC', '文楷'], ['Iansui', '手寫'], ['Huninn', '粉圓'], ['Chiron GoRound TC', '圓體'], ['Chocolate Classical Sans', '古典黑'], ['Cactus Classical Serif', '古典明'], ['Zen Maru Gothic', '日系圓'], ['Press Start 2P', '像素英數'], ['Pacifico', '英文花體'], ['Caveat', '英文塗鴉']];
export const BOOTS = [{ id: 'none', name: '不要' }, { id: 'fade', name: '淡入' }, { id: 'slide', name: '滑入' }, { id: 'typing', name: '打字' }, { id: 'heart', name: '愛心' }, { id: 'pixel', name: '像素開機' }, { id: 'file', name: '我的圖／GIF' }];
export const UNLOCKS = [{ id: 'up', name: '上滑' }, { id: 'right', name: '往右滑' }, { id: 'tap', name: '點一下' }, { id: 'none', name: '直接進桌面' }];
export const UI_STYLES = [{ id: 'ios', name: 'iPhone 風' }, { id: 'android', name: 'Android 風' }];
export const COLUMNS = [{ id: 3, name: '3 個' }, { id: 4, name: '4 個' }, { id: 5, name: '5 個' }];
export const ICON_SIZES = [{ id: 'small', name: '小', px: 50 }, { id: 'medium', name: '中', px: 60 }, { id: 'large', name: '大', px: 70 }];
export const DOCKS = [{ id: 0, name: '不要' }, { id: 3, name: '3 個' }, { id: 4, name: '4 個' }];

// 編輯時一次只看一個畫面（像 Figma 的頁面），parts 是那個畫面上能改的零件
export const SCREENS = [
    { id: 'home', name: '桌面', parts: ['wall', 'icon', 'label', 'dock'] },
    { id: 'lock', name: '鎖定畫面', parts: ['wall', 'label'] },
    { id: 'chat', name: '聊天室', parts: ['bubbleThem', 'bubbleMe'] },
    { id: 'app', name: 'App 裡面', parts: ['page', 'button'] },
    { id: 'frame', name: '外框', parts: ['shell'] }
];
export function screenParts({ layout }, id) {
    const hidden = id === 'home' ? [layout.dock === 0 && 'dock', !layout.labels && layout.ui !== 'android' && 'label'] : [];
    return SCREENS.find(s => s.id === id).parts.filter(part => !hidden.includes(part));
}
// 電腦和平板上的手機外框（型號）。沒挑＝跟著桌面風格；手機上是滿版，沒有外框
export const SHELLS = [{ id: 'notch', name: '瀏海' }, { id: 'pill', name: '膠囊孔' }, { id: 'hole', name: '挖孔' }, { id: 'drop', name: '水滴' }, { id: 'full', name: '全螢幕' }, { id: 'button', name: '實體按鍵' }, { id: 'tablet', name: '平板' }, { id: 'none', name: '不要外框' }];
export const SHELL_COLOR = '#1c1c1e';
export const shellModel = d => d.shell.model || (d.layout.ui === 'android' ? 'hole' : 'notch');
// 「實體按鍵」型號的 Home 鍵：點一下回桌面。按住超過 0.4 秒是 App 切換器（js/core/app-switcher.js），不動作
export function homeButton(el, go, now = () => performance.now()) {
    let at = 0;
    el.addEventListener('pointerdown', () => { at = now(); });
    el.addEventListener('click', () => { if (now() - at < 400) go(); });
}
export const FILE_KEYS = ['font-file', 'boot-file']; // 匯入的字型、開機圖（檔案大，和設定分開存）

const FILE_RULES = {
    'font-file': /^data:[\w/+.-]*;base64,[A-Za-z0-9+/]+=*$/,
    'boot-file': IMAGE_DATA
};
export const pickFiles = raw => Object.fromEntries([...FILE_KEYS, ...Object.keys(raw || {}).filter(k => IMAGE_KEY.test(k))]
    .filter(k => typeof raw?.[k] === 'string' && (FILE_RULES[k] || IMAGE_DATA).test(raw[k]) && (k !== 'font-file' || !raw[k].startsWith('data:text')))
    .map(k => [k, raw[k]]));

const box = (fill, c1, ink, shape, border, line, shadow, c2 = c1, angle = 160) => ({ fill, c1, c2, angle, ink, shape, border, line, shadow });
const wall = (c1, c2 = c1, angle = 180) => ({ fill: c1 === c2 ? 'solid' : 'gradient', c1, c2, angle });
const look = (id, name, w, icon, button, dock, label) => ({ id, name, wall: w, icon, button, dock, label });

export const BUBBLE_BASE = {
    me: box('solid', '#fee500', '#3c3438', 'round', 0, '#141413', 'none'),
    them: box('solid', '#ffffff', '#141413', 'round', 0, '#141413', 'none')
};

export const LOOKS = [
    look('glass', '玻璃', wall('#1a1a2e', '#0f3460'),
        box('glass', '#ffffff', '#ffffff', 'round', 1, '#8a90a8', 'soft'), box('solid', '#f5f5f7', '#141413', 'round', 0, '#ffffff', 'none'), box('glass', '#ffffff', '#ffffff', 'soft', 0, '#ffffff', 'none'), '#ffffff'),
    look('girl', '少女', wall('#ffe0ec', '#e9d5ff', 160),
        box('gradient', '#ffffff', '#e8649b', 'soft', 3, '#ffffff', 'soft', '#ffd1e3'), box('gradient', '#ff8fb8', '#ffffff', 'circle', 3, '#ffffff', 'soft', '#c9a0ff', 90), box('solid', '#fff5fa', '#e8649b', 'soft', 0, '#ffffff', 'soft'), '#8a3b62'),
    look('minimal', '簡約', wall('#f4f2ee'),
        box('solid', '#ffffff', '#1f1f1f', 'round', 1, '#d9d5cd', 'none'), box('solid', '#1f1f1f', '#ffffff', 'round', 0, '#1f1f1f', 'none'), box('solid', '#ebe8e2', '#1f1f1f', 'soft', 0, '#d9d5cd', 'none'), '#3a3a3a'),
    look('jirai', '地雷', wall('#0d0b10', '#3a1130', 170),
        box('solid', '#17131a', '#ff8fc7', 'soft', 3, '#ff8fc7', 'glow'), box('solid', '#17131a', '#ffd6ea', 'circle', 3, '#ff8fc7', 'glow'), box('solid', '#1f1723', '#ff8fc7', 'soft', 1, '#5a2b4a', 'none'), '#ffd6ea'),
    look('frost', '霧面', wall('#3a7bd5', '#f08a5d', 150),
        box('glass', '#ffffff', '#ffffff', 'soft', 1, '#dbe6f7', 'soft'), box('solid', '#3a7bd5', '#ffffff', 'soft', 1, '#dbe6f7', 'soft'), box('glass', '#ffffff', '#ffffff', 'soft', 1, '#dbe6f7', 'none'), '#ffffff'),
    look('android', '安卓', wall('#23423a', '#4f7a6a'),
        box('solid', '#cfe9d9', '#0b3b2a', 'circle', 0, '#0b3b2a', 'none'), box('solid', '#a8e0c2', '#0b3b2a', 'circle', 0, '#0b3b2a', 'none'), box('none', '#35594e', '#ffffff', 'soft', 0, '#ffffff', 'none'), '#ffffff'),
    look('famicom', '紅白機', wall('#8f1d2c'),
        box('solid', '#f3ead6', '#8f1d2c', 'square', 3, '#2b1a14', 'hard'), box('solid', '#d9a84b', '#2b1a14', 'circle', 3, '#2b1a14', 'hard'), box('solid', '#e8dcc0', '#8f1d2c', 'square', 3, '#2b1a14', 'none'), '#fff1d6'),
    look('handheld', '掌機', wall('#b9bbb5'),
        box('solid', '#9bbc0f', '#0f380f', 'square', 3, '#306230', 'hard'), box('solid', '#8b2252', '#ffffff', 'circle', 0, '#306230', 'bevel'), box('solid', '#8b956d', '#0f380f', 'square', 3, '#306230', 'none'), '#1d2b1d'),
    look('joycon', '紅藍手把', wall('#00b4d8', '#ff4554', 90),
        box('solid', '#2d2d2d', '#ffffff', 'circle', 0, '#ffffff', 'soft'), box('solid', '#2d2d2d', '#ffffff', 'circle', 0, '#ffffff', 'soft'), box('solid', '#2d2d2d', '#ffffff', 'soft', 0, '#ffffff', 'none'), '#ffffff'),
    look('chrome', '金屬', wall('#9fbee7', '#7a8aba'),
        box('gradient', '#f0f0f0', '#21242e', 'square', 1, '#3d4f97', 'bevel', '#acace7', 180), box('solid', '#f68d1f', '#21242e', 'square', 1, '#3d4f97', 'bevel'), box('solid', '#8ba1d4', '#21242e', 'square', 1, '#3d4f97', 'bevel'), '#21242e'),
    look('outline', '外框', wall('#1a1a2e', '#0f3460'),
        box('none', '#000000', '#ffffff', 'round', 3, '#ffffff', 'none'), box('solid', '#ffffff', '#1a1a2e', 'round', 3, '#1a1a2e', 'none'), box('none', '#000000', '#ffffff', 'soft', 1, '#ffffff', 'none'), '#ffffff'),
    look('pill', '膠囊', wall('#1a1a2e', '#0f3460'),
        box('solid', '#ffffff', '#1a2a4a', 'circle', 0, '#ffffff', 'soft'), box('solid', '#ffffff', '#1a2a4a', 'circle', 0, '#ffffff', 'soft'), box('glass', '#ffffff', '#ffffff', 'circle', 0, '#ffffff', 'none'), '#ffffff'),
    look('paper', '手帳', wall('#e8e0cc'),
        box('solid', '#f6f0e2', '#222222', 'round', 3, '#222222', 'hard'), box('solid', '#f6f0e2', '#222222', 'round', 3, '#222222', 'hard'), box('solid', '#fffaf0', '#222222', 'round', 3, '#222222', 'hard'), '#222222')
];

const HEX = /^#[0-9a-f]{6}$/i;
const has = (list, id) => list.some(x => x.id === id);
const color = (v, fallback) => (typeof v === 'string' && HEX.test(v) ? v.toLowerCase() : fallback);
const angle = (v, fallback) => (Number.isFinite(v) ? Math.min(360, Math.max(0, Math.round(v))) : fallback);
const obj = v => (v && typeof v === 'object' ? v : {});
const oneOf = (list, v, fallback) => (has(list, v) ? v : fallback);

function normalizeFont(raw) {
    const { source, family } = obj(raw);
    const rule = { google: /^[A-Za-z0-9 ]{1,60}$/, file: /^[^"\\<>/]{1,100}\.(ttf|otf|woff2?)$/i }[source];
    return rule && typeof family === 'string' && rule.test(family) ? { source, family } : { source: 'default', family: '' };
}

function normalizeExtras(r) {
    const page = obj(r.page), boot = obj(r.boot), layout = obj(r.layout), shell = obj(r.shell);
    return {
        font: normalizeFont(r.font),
        shell: { model: oneOf(SHELLS, shell.model, ''), color: color(shell.color, SHELL_COLOR) },
        page: { bg: color(page.bg, ''), ink: color(page.ink, '') }, // App 裡面的背景和字色，空的＝原本
        dark: r.dark === true,
        boot: { style: oneOf(BOOTS, boot.style, 'none'), text: typeof boot.text === 'string' ? boot.text.slice(0, 30) : '' },
        unlock: oneOf(UNLOCKS, r.unlock, 'up'),
        layout: {
            ui: oneOf(UI_STYLES, layout.ui, 'ios'),
            columns: oneOf(COLUMNS, layout.columns, 4),
            icon: oneOf(ICON_SIZES, layout.icon, 'medium'),
            labels: layout.labels !== false,
            dock: oneOf(DOCKS, layout.dock, 3)
        }
    };
}

const picture = r => (r.fill === 'image' && IMAGE_ID.test(r.image) ? { image: r.image } : {});

function normalizeBox(raw, base) {
    const r = obj(raw);
    return {
        fill: has(FILLS, r.fill) && (r.fill !== 'image' || picture(r).image) ? r.fill : base.fill,
        ...picture(r),
        c1: color(r.c1, base.c1),
        c2: color(r.c2, base.c2),
        angle: angle(r.angle, base.angle),
        ink: color(r.ink, base.ink),
        shape: has(SHAPES, r.shape) ? r.shape : base.shape,
        border: has(BORDERS, r.border) ? r.border : base.border,
        line: color(r.line, base.line),
        shadow: has(SHADOWS, r.shadow) ? r.shadow : base.shadow
    };
}

function normalizeWall(raw, base) {
    const r = obj(raw);
    return { fill: r.fill === 'solid' || r.fill === 'gradient' || picture(r).image ? r.fill : base.fill, ...picture(r), c1: color(r.c1, base.c1), c2: color(r.c2, base.c2), angle: angle(r.angle, base.angle) };
}

// 讀進來的東西（瀏覽器存的、之後匯入的檔案）只收認得的值
export function normalizeDesign(raw) {
    const r = obj(raw);
    const base = LOOKS.find(l => l.id === r.look) || LOOKS[0];
    const known = new Set(APPS.map(a => a.path));
    const picked = Array.isArray(r.apps) ? r.apps.filter(p => known.has(p)) : DEFAULT_APPS;
    const icon = normalizeBox(r.icon, base.icon);
    const overrides = {};
    for (const [path, value] of Object.entries(obj(r.overrides))) if (known.has(path)) overrides[path] = normalizeBox(value, icon);
    // 換掉的圖示：Google 圖示名稱，或自己上傳的圖片（和小手機的自訂圖示用同一套檢查）
    const pictures = {};
    for (const [path, v] of Object.entries(normalizeIcons({ apps: obj(r.pictures) }).apps)) {
        if (known.has(path) && (v.icon || v.image)) pictures[path] = v.image ? { image: v.image } : { icon: v.icon };
    }
    return {
        ...normalizeExtras(r),
        pictures,
        look: base.id,
        wall: normalizeWall(r.wall, base.wall),
        icon,
        button: normalizeBox(r.button, base.button),
        dock: normalizeBox(r.dock, base.dock),
        label: color(r.label, base.label),
        overrides,
        bubbles: {
            me: r.bubbles?.me ? normalizeBox(r.bubbles.me, BUBBLE_BASE.me) : null,
            them: r.bubbles?.them ? normalizeBox(r.bubbles.them, BUBBLE_BASE.them) : null
        },
        stickers: (Array.isArray(r.stickers) ? r.stickers : []).filter(s => IMAGE_ID.test(s?.id)).slice(0, MAX_STICKERS)
            .map(s => ({ id: s.id, name: String(s.name || '貼圖').slice(0, 20) })),
        apps: [...new Set([...BASE_APPS.filter(p => !picked.includes(p)), ...picked])]
    };
}

export function applyLook(design, id) {
    const l = LOOKS.find(x => x.id === id) || LOOKS[0];
    return { ...design, look: l.id, wall: { ...l.wall }, icon: { ...l.icon }, button: { ...l.button }, dock: { ...l.dock }, label: l.label, overrides: {} };
}

export const iconStyle = (design, path) => design.overrides[path] || design.icon;

// 設計裡用到的圖（匯出、套用時只帶這些）
export function usedImages(d) {
    const boxes = [d.wall, d.icon, d.button, d.dock, ...Object.values(d.overrides), d.bubbles.me, d.bubbles.them];
    return [...new Set([...boxes.filter(b => b?.fill === 'image').map(b => b.image), ...d.stickers.map(s => s.id)])];
}

// images：{ 代號: data 網址 }。圖不在就退回底色
export function fillCss({ fill, c1, c2, angle: a, image }, images = {}) {
    if (fill === 'image') return images[image] ? `url("${images[image]}") center / cover no-repeat ${c1}` : c1;
    if (fill === 'gradient') return `linear-gradient(${a}deg, ${c1}, ${c2})`;
    if (fill === 'glass') return `rgba(${[1, 3, 5].map(i => parseInt(c1.slice(i, i + 2), 16)).join(', ')}, 0.2)`;
    if (fill === 'none') return 'transparent';
    return c1;
}

// pill：按鈕和 Dock 是長條的，「圓」在它們身上是膠囊形
export function boxCss(b, { pill = false, images } = {}) {
    return `background: ${fillCss(b, images)}; color: ${b.ink}; ${frameCss(b, pill)}`;
}

// 外型、邊框、陰影（聊天氣泡的底色另外用變數上，所以分開）
function frameCss(b, pill) {
    const shape = SHAPES.find(s => s.id === b.shape) || SHAPES[1];
    const shadow = {
        none: 'none',
        soft: '0 4px 14px rgba(0, 0, 0, 0.28)',
        hard: '4px 4px 0 rgba(0, 0, 0, 0.85)',
        bevel: 'inset 2px 2px 0 rgba(255, 255, 255, 0.65), inset -2px -2px 0 rgba(0, 0, 0, 0.35)',
        glow: `0 0 14px ${b.line}`
    }[b.shadow];
    const glass = b.fill === 'glass' ? ' backdrop-filter: blur(14px) saturate(180%); -webkit-backdrop-filter: blur(14px) saturate(180%);' : '';
    return `border-radius: ${pill && shape.pill ? shape.pill : shape.r}; border: ${b.border ? `${b.border}px solid ${b.line}` : 'none'}; box-shadow: ${shadow};${glass}`;
}

// ───── 色輪 ─────
// h：0～360，s、v：0～1
export function hsvToHex(h, s, v) {
    const f = n => {
        const k = (n + h / 60) % 6;
        return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0');
    };
    return '#' + f(5) + f(3) + f(1);
}

export function hexToHsv(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    const v = Math.max(r, g, b), d = v - Math.min(r, g, b);
    let h = 0;
    if (d) h = v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: h * 60, s: v ? d / v : 0, v };
}

// ───── 套到訂製版手機 ─────
// 聊天氣泡：顏色用小手機聊天主題的變數上。在手機裡另外挑「聊天裝扮」時照那邊的：
// 套了裝扮的聊天室（.sx-chat-room）和裝扮工作室的預覽（.sx-skin-preview）不套這裡的
function bubbleCss(d, images) {
    return [['me', 'right'], ['them', 'left']].flatMap(([who, side]) => {
        const b = d.bubbles[who];
        if (!b) return [];
        const layered = b.fill === 'gradient' || b.fill === 'image';
        const art = b.fill === 'gradient' ? fillCss(b) : b.fill === 'image' && images[b.image] ? `url("${images[b.image]}")` : '';
        const sel = `html body .kakao-bubble-${side}.kakao-bubble-${side}:not(.sx-chat-room *, .sx-skin-preview *)`;
        return [
            `html body { --kakao-bubble-${side}-bg: ${layered ? b.c1 : fillCss(b)}; --kakao-bubble-${side}-text: ${b.ink}; }`,
            `${sel} { ${art ? `background-image: ${art}; background-size: cover; background-position: center; ` : ''}${frameCss(b, true)} }`,
            (b.fill !== 'solid' || b.border) && `${sel}::after { display: none; }` // 小尖角只配得上單色、沒框的氣泡
        ].filter(Boolean);
    });
}

// 手機外框（js/app.js 畫的 .phone-frame）。只寫在寬螢幕：420px 以下 shared.css 本來就滿版。
// 選擇器寫兩次 .phone-frame，是為了蓋過 css/android.css 的外框樣式
function shellCss(d) {
    if (!d.shell.model && d.shell.color === SHELL_COLOR) return ''; // 沒改過：照小手機原本的
    const model = shellModel(d);
    const F = 'html body .phone-frame.phone-frame';
    const wide = rules => `@media (min-width: 421px) {\n${rules.join('\n')}\n}`;
    if (model === 'none') return wide([
        'html body.desktop-mode.desktop-mode { padding: 0; }',
        `${F} { width: 100%; height: 100vh; height: 100dvh; max-height: none; border-radius: 0; padding: 0; box-shadow: none; background: var(--ios-bg); }`,
        `${F} .phone-screen { border-radius: 0; }`,
        `${F} > .sx-navbar { border-radius: 0; }`,
        `${F} :is(.phone-notch, .phone-home-indicator) { display: none; }`
    ]);
    const { color } = d.shell;
    // 外框圓角、邊寬、螢幕圓角、瀏海（鏡頭）的樣子
    const [radius, padding, inner, notch] = {
        notch: [50, '12px', 36, `top: 12px; width: 150px; height: 30px; gap: 12px; border-radius: 0 0 20px 20px; background: ${color};`],
        pill: [54, '10px', 44, 'top: 20px; width: 96px; height: 28px; gap: 0; border-radius: 999px; background: #000;'],
        hole: [34, '10px', 24, 'top: 20px; width: 14px; height: 14px; gap: 0; border-radius: 50%; background: #000;'],
        drop: [40, '10px', 30, `top: 10px; width: 34px; height: 26px; gap: 0; border-radius: 0 0 18px 18px; background: ${color};`],
        full: [44, '8px', 36, ''],
        button: [48, '62px 14px 86px', 4, 'top: 22px; width: 120px; height: 20px; gap: 12px; border-radius: 0; background: transparent;'],
        tablet: [40, '22px', 18, 'top: 7px; width: 10px; height: 10px; gap: 0; border-radius: 50%; background: #000;']
    }[model];
    const size = { button: ' height: 900px;', tablet: ' width: min(700px, calc(100vw - 40px)); height: 940px;' }[model] || '';
    const speaker = model === 'notch' || model === 'button';
    const camera = { hole: 8, tablet: 6 }[model] || 10;
    return wide([
        `${F} { border-radius: ${radius}px; padding: ${padding}; background: ${color};${size} }`,
        `${F} .phone-screen { border-radius: ${inner}px; }`,
        `html body.sx-android .phone-frame.phone-frame .phone-screen { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }`,
        `${F} > .sx-navbar { border-radius: 0 0 ${inner}px ${inner}px; }`,
        `${F} .phone-notch { ${model === 'full' ? 'display: none;' : `display: flex; padding: 0; ${notch}`} }`,
        `${F} .phone-notch-speaker { display: ${speaker ? 'block' : 'none'}; }`,
        `${F} .phone-notch-camera { width: ${camera}px; height: ${camera}px; }`,
        model === 'button' && `${F} .phone-home-indicator { display: block; width: 56px; height: 56px; bottom: 15px; border: 3px solid rgba(128, 128, 128, 0.7); border-radius: 50%; background: transparent; box-shadow: none; }`
    ].filter(Boolean));
}

// 不用 !important：使用者之後在手機裡選的桌布、按鈕樣式、圖示顏色照樣優先
// 深色模式是把整個畫面反相：訂製機挑的按鈕和氣泡要照挑的顏色顯示，轉回來。套了聊天裝扮的聊天室（.sx-keep）本來就沒反相
function keepColorsCss(d) {
    const parts = ['.ios-btn-primary', d.bubbles.me && '.kakao-bubble-right', d.bubbles.them && '.kakao-bubble-left'].filter(Boolean).join(', ');
    const filtered = ':is(#app:not([data-sx-native-dark]):not([data-sx-wallpaper]):not(:has(.lock-screen)), body > :is([class*="overlay"], [class*="modal"], [class*="sheet"], [class*="dialog"]))';
    const sel = `html[data-sx-dark="1"] ${filtered} :is(${parts}):not(.sx-keep *, .sx-skin-preview *)`;
    return [`${sel} { filter: ${inverseChain({ saturation: 100 }, { dark: true }).join(' ')}; }`, `${sel} :is(img, video, canvas) { filter: none; }`];
}

export function designCss(d, images = {}) {
    const HOME = '.home-screen.home-screen';
    const { columns, icon: size, labels, dock } = d.layout;
    const px = ICON_SIZES.find(z => z.id === size).px;
    const extra = [
        // 和小手機「外觀」的字型規則同一個範圍；不加 !important，之後在手機裡另外選字型時照那邊的
        d.font.source === 'google' && `html[data-maker-font] #app :where(*:not(i):not(.material-icons):not(.material-symbols-outlined):not([class^="fa"]):not([class*=" fa-"])) { font-family: "${d.font.family}", "Noto Sans TC", sans-serif !important; }`,
        // minmax(0, …)：格子不被圖示撐寬；5 欄時圖示最多和格子一樣寬，不然手機上最右邊那顆會被切掉
        columns !== 4 && `${HOME} .home-content .home-app-grid { grid-template-columns: repeat(${columns}, minmax(0, 1fr));${columns === 5 ? ' column-gap: 4px;' : ''} }`,
        (size !== 'medium' || columns === 5) && `${HOME} .home-content .home-app-icon-bg { width: min(${px}px, 17vw, 100%); height: auto; aspect-ratio: 1; }`,
        !labels && `${HOME} .home-content .home-app-label { display: none; }`,
        dock === 0 && `${HOME} .home-content .home-dock { display: none; }`
    ].filter(Boolean);
    const tile = (scope, box) => [`${scope} { ${boxCss(box, { images })} }`, `${scope} .text-white { color: ${box.ink}; }`];
    return [
        `${HOME} .home-wallpaper, .lock-screen.lock-screen .lock-wallpaper { background: ${fillCss(d.wall, images)}; }`,
        ...tile(`${HOME} .home-content :is(.home-app-icon-bg, .home-dock-icon-bg)`, d.icon),
        ...Object.entries(d.overrides).flatMap(([path, box]) => tile(`${HOME} .home-content [data-path="${path}"] > :is(.home-app-icon-bg, .home-dock-icon-bg)`, box)),
        `.lock-screen.lock-screen :is(.lock-time, .lock-date, .lock-unlock-hint, .lock-unlock-hint span) { color: ${d.label}; text-shadow: none; }`,
        `${HOME} .home-content .home-dock { ${boxCss(d.dock, { pill: true, images })} }`,
        `${HOME} .home-content :is(.home-app-label, .home-glance-date) { color: ${d.label}; text-shadow: none; }`,
        `html body .ios-btn-primary.ios-btn-primary { ${boxCss(d.button, { pill: true, images })} }`,
        ...bubbleCss(d, images),
        ...keepColorsCss(d),
        ...extra,
        shellCss(d) // 放最後：裡面是 @media
    ].join('\n');
}

// navPaths：小手機裡所有 App 的路徑。沒選到的收起來（資料不刪）
export function phoneSettings(d, navPaths) {
    return {
        layout: { order: [...d.apps], hidden: navPaths.filter(p => !d.apps.includes(p)), dock: d.apps.slice(0, d.layout.dock) },
        icons: { all: {}, apps: d.pictures }
    };
}

export const googleFontHref = family => `https://fonts.googleapis.com/css2?family=${family.trim().replace(/ +/g, '+')}&display=swap`;

// 寫進小手機「外觀」設定的部分
export const appearancePatch = d => ({ ui: d.layout.ui, mode: d.dark ? 'dark' : 'light', bg: d.page.bg, ink: d.page.ink, font: d.font.source === 'file' ? 'user' : 'system' });

// 下載的設定檔：{ ...設定, files: { 'font-file', 'boot-file' } }
export function parseDesignFile(text) {
    try {
        const raw = JSON.parse(text);
        return raw && LOOKS.some(l => l.id === raw.look) ? { design: normalizeDesign(raw), files: pickFiles(raw.files), ...(raw.data && { data: raw.data }) } : null; // data 由 pack.js 檢查
    } catch { return null; }
}
