// 開機動畫：訂製機的預覽和訂製版手機共用。蓋在 host 上，播完或點一下就拿掉。
import { fillCss, normalizeDesign, pickFiles } from './design.js';
import { openStore } from './store.js';

const CSS = `
.mk-boot { inset: 0; z-index: 100000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; overflow: hidden; cursor: pointer; font-size: 22px; font-weight: 700; text-align: center; padding: 24px; transition: opacity .3s; }
.mk-boot img { max-width: 80%; max-height: 60%; object-fit: contain; }
.mk-boot-fade > * { animation: mkb-fade 1.1s ease both; }
.mk-boot-slide > * { animation: mkb-slide .8s cubic-bezier(.2,.8,.2,1) both; }
.mk-boot-slide > i { width: 120px; height: 4px; border-radius: 2px; background: currentColor; animation-delay: .25s; }
.mk-boot-typing > span { overflow: hidden; white-space: nowrap; border-right: 3px solid currentColor; padding-right: 4px; width: 0; animation: mkb-type 1.3s steps(var(--n)) forwards; }
.mk-boot-heart > i { font-style: normal; font-size: 72px; line-height: 1; animation: mkb-beat .7s ease-in-out 3; }
.mk-boot-pixel { font-family: monospace; }
.mk-boot-pixel > i { width: 160px; height: 18px; border: 3px solid currentColor; background: linear-gradient(currentColor, currentColor) left / 0 100% no-repeat; animation: mkb-load 1.5s steps(8) forwards; }
@keyframes mkb-fade { from { opacity: 0; transform: scale(.85); } }
@keyframes mkb-slide { from { opacity: 0; transform: translateX(-60%); } }
@keyframes mkb-type { to { width: calc(var(--n) * 1em + 8px); } }
@keyframes mkb-beat { 50% { transform: scale(1.3); } }
@keyframes mkb-load { to { background-size: 100% 100%; } }
@media (prefers-reduced-motion: reduce) { .mk-boot * { animation-duration: .01s !important; animation-iteration-count: 1 !important; } }
`;

export function playBoot(design, file, host = document.body) {
    const { style, text } = design.boot;
    if (style === 'none' || (style === 'file' && !file)) return Promise.resolve();
    if (!document.getElementById('mk-boot-css')) document.head.appendChild(Object.assign(document.createElement('style'), { id: 'mk-boot-css', textContent: CSS }));
    const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
    const words = text || (style === 'file' ? '' : '歡迎回來');
    const box = el('div', { className: `mk-boot mk-boot-${style}` });
    box.style.background = fillCss(design.wall.fill === 'gradient' ? design.wall : { ...design.wall, fill: 'solid' });
    box.style.color = design.label;
    box.style.position = host === document.body ? 'fixed' : 'absolute';
    const label = words && el('span', { textContent: words });
    if (style === 'typing' && label) label.style.setProperty('--n', [...words].length);
    const parts = style === 'file' ? [el('img', { src: file, alt: '' }), label]
        : style === 'heart' ? [el('i', { textContent: '♥' }), label]
        : style === 'slide' || style === 'pixel' ? [label, el('i')] // 字下面一條線／進度條
        : [label];
    box.append(...parts.filter(Boolean));
    host.appendChild(box);
    return new Promise(resolve => {
        const done = () => {
            box.onclick = null;
            clearTimeout(timer);
            box.style.opacity = '0';
            setTimeout(() => { box.remove(); resolve(); }, 300);
        };
        const timer = setTimeout(done, style === 'file' ? 3000 : 2000);
        box.onclick = e => { e.stopPropagation(); done(); };
    });
}

// 訂製版手機一打開就播（順便蓋住還在載入的畫面）。套用過的那份優先，第一次開就讀訂製機網頁的
export async function startBoot() {
    for (const store of [openStore(), openStore((...args) => window.SIIOS_RAW_OPEN(...args))]) {
        const saved = await store.get('design');
        if (saved) return playBoot(normalizeDesign(saved), pickFiles({ 'boot-file': await store.get('boot-file') })['boot-file']);
    }
}
