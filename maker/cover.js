// 訂製機的封面：一支手機輪流換成訂製機的每一種風格，換的時候一道鐳射箔光掃過去；
// 手指或滑鼠移到哪，手機就往哪邊斜。按「開始訂製」進編輯畫面。
import { LOOKS, fillCss, boxCss } from './design.js';

const cover = document.getElementById('cover');
const tilt = cover.querySelector('.cv-tilt');
const phone = cover.querySelector('.cv-phone');
const foil = cover.querySelector('.cv-foil');
const label = cover.querySelector('.cv-name');
const still = matchMedia('(prefers-reduced-motion: reduce)'); // 系統設定「減少動態效果」：不自己換、不傾斜
const ICONS = ['chat_bubble', 'favorite', 'music_note', 'photo_library', 'cloud', 'timer', 'menu_book', 'settings'];
const SWEEP = 900, EVERY = 3100;

const el = (tag, className, css = '', text = '') => Object.assign(document.createElement(tag), { className, textContent: text }, css && { style: css });

function screen(look) {
    const icon = name => {
        const box = el('span', 'cv-icon', boxCss(look.icon));
        box.append(el('span', 'material-symbols-outlined', '', name));
        return box;
    };
    const root = el('div', 'cv-screen', `background: ${fillCss(look.wall)}`);
    const clock = el('b', 'cv-clock', `color: ${look.label}`, new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false }));
    const grid = el('div', 'cv-grid');
    grid.append(...ICONS.map(icon));
    const dock = el('div', 'cv-dock', boxCss(look.dock, { pill: true }));
    dock.append(...ICONS.slice(0, 3).map(icon));
    root.append(clock, grid, dock);
    return root;
}

let index = LOOKS.findIndex(l => l.id === 'girl'), busy = false, timer = 0;

function next() {
    if (busy) return;
    index = (index + 1) % LOOKS.length;
    const old = phone.querySelector('.cv-screen'), fresh = screen(LOOKS[index]);
    old.after(fresh);
    label.textContent = LOOKS[index].name;
    if (still.matches) { old.remove(); return; }
    busy = true;
    const timing = { duration: SWEEP, easing: 'cubic-bezier(.65, 0, .35, 1)' };
    // 新畫面沿著一條斜線蓋上來，箔光跟著那條線走
    foil.animate([{ transform: 'translateX(-100%) skewX(-11deg)', opacity: 1 }, { transform: 'translateX(250%) skewX(-11deg)', opacity: 1 }], timing);
    fresh.animate([{ clipPath: 'polygon(0 0, 0 0, -40% 100%, -40% 100%)' }, { clipPath: 'polygon(0 0, 140% 0, 100% 100%, -40% 100%)' }], timing)
        .finished.catch(() => {}).then(() => { old.remove(); busy = false; });
}

const play = () => { clearInterval(timer); timer = still.matches ? 0 : setInterval(next, EVERY); };

cover.addEventListener('pointermove', e => {
    if (still.matches) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    tilt.style.setProperty('--ry', `${(x * 26).toFixed(1)}deg`);
    tilt.style.setProperty('--rx', `${(y * -18).toFixed(1)}deg`);
    tilt.style.setProperty('--mx', `${Math.round(50 - x * 100)}%`);
    tilt.style.setProperty('--my', `${Math.round(50 - y * 100)}%`);
});
tilt.onclick = () => { next(); play(); };

function enter() {
    clearInterval(timer);
    cover.classList.add('out');
    setTimeout(() => { cover.close(); cover.remove(); }, still.matches ? 0 : 260);
}
cover.querySelector('.cv-go').onclick = enter;
cover.addEventListener('cancel', e => { e.preventDefault(); enter(); }); // 鍵盤 Esc

phone.prepend(screen(LOOKS[index]));
label.textContent = LOOKS[index].name;
cover.showModal();
document.activeElement?.blur(); // 一打開不要就框著某顆按鈕；鍵盤按 Tab 照樣走得到
play();
// 圖示字型載完才顯示圖示，不然會先看到一串英文名字
document.fonts.load('24px "Material Symbols Outlined"').then(() => cover.classList.add('icons'));
