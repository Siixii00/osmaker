// 訂製版手機（my.html）開機時，把訂製機裡挑的外觀和功能套上。小手機本身不會載入這個檔案。
// Android／電腦：和訂製機網頁讀得到同一份設定，自己套上。
// iPhone 加到主畫面後讀不到 Safari 存的東西，所以要匯入下載的設定檔。
import { SettingsDB, initDB } from '../js/db.js';
import { getNavItems } from '../js/apps/registry.js';
import { ICON_KEY } from '../js/core/app-icons.js';
import { loadAppearance, saveAppearance, currentAppearance } from '../js/core/appearance-dom.js';
import { saveUserFont } from '../js/core/user-font.js';
import { usedImages, shellModel, homeButton, designCss, phoneSettings, parseDesignFile, normalizeDesign, appearancePatch, pickFiles, googleFontHref, FILE_KEYS } from './design.js';
import { openStore } from './store.js';
import { normalizePack, bringIn } from './pack.js';

const phone = openStore();                                             // 訂製版手機自己的
const maker = openStore((...args) => window.SIIOS_RAW_OPEN(...args));  // 訂製機網頁的

async function readMaker() {
    const saved = await maker.get('design');
    if (!saved) return null;
    const design = normalizeDesign(saved);
    const files = {};
    for (const key of [...FILE_KEYS, ...usedImages(design).map(id => 'img:' + id)]) files[key] = await maker.get(key);
    return { design, files: pickFiles(files), data: await maker.get('pack') };
}

async function apply({ design, files, data }) {
    for (const id of usedImages(design)) await phone.set('img:' + id, files['img:' + id]);
    // 世界書、角色、貼圖：只補手機裡沒有的
    const stickers = design.stickers.filter(s => files['img:' + s.id]).map(s => ({ ...s, src: files['img:' + s.id] }));
    await phone.set('added', await bringIn(normalizePack(data), stickers, await phone.get('added'), await initDB()));
    const { layout, icons } = phoneSettings(design, getNavItems().map(a => a.path));
    await SettingsDB.set('home_layout', layout);
    await SettingsDB.set(ICON_KEY, icons);
    if (design.font.source === 'file' && files['font-file']) {
        const blob = await (await fetch(files['font-file'])).blob();
        await saveUserFont({ name: design.font.family, size: blob.size, arrayBuffer: () => blob.arrayBuffer() })
            .catch(e => console.warn('[訂製機] 字型套不上：', e));
    }
    await phone.set('boot-file', files['boot-file']);
    await saveAppearance({ ...await loadAppearance(), ...appearancePatch(design) });
    await phone.set('design', design);
}

function ask(skipText) {
    return new Promise(resolve => {
        const el = (tag, props) => Object.assign(document.createElement(tag), props);
        const box = el('div', { id: 'maker-import' });
        box.style.cssText = 'position:fixed;inset:0;z-index:99998;background:#141413;color:#f5f5f7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;text-align:center';
        const button = 'min-height:44px;padding:10px 24px;border-radius:999px;border:1px solid #f5f5f7;cursor:pointer;font-size:15px;';
        const file = el('input', { type: 'file', hidden: true });
        const pick = el('button', { type: 'button', textContent: '選設定檔' });
        pick.style.cssText = button + 'background:#f5f5f7;color:#141413';
        const skip = el('button', { type: 'button', textContent: skipText });
        skip.style.cssText = button + 'background:transparent;color:#f5f5f7';
        const note = el('p', { textContent: '選你在訂製機下載的「訂製機設定.json」。' });
        const done = value => { box.remove(); resolve(value); };
        pick.onclick = () => file.click();
        skip.onclick = () => done(null);
        file.onchange = async () => {
            const got = parseDesignFile(await file.files[0].text());
            if (got) done(got);
            else note.textContent = '這個檔案不是訂製機的設定檔，換一個試試。';
        };
        box.append(el('h2', { textContent: '匯入你的訂製機' }), note, pick, skip, file);
        document.body.appendChild(box);
    });
}

async function paint(design) {
    const images = {};
    for (const id of usedImages(design)) images[id] = await phone.get('img:' + id);
    if (design.font.source === 'google') {
        document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: googleFontHref(design.font.family) }));
        // 在小手機的「外觀」另外挑了字型，就讓那個算數
        const sync = () => document.documentElement.toggleAttribute('data-maker-font', (currentAppearance()?.font ?? 'system') === 'system');
        window.addEventListener('resize', sync); // applyAppearance 改完會送 resize
        sync();
    }
    document.head.appendChild(Object.assign(document.createElement('style'), { id: 'maker-css', textContent: designCss(design, images) }));
    window.SIIOS_UNLOCK = design.unlock;
    const home = document.querySelector('.phone-home-indicator'); // 電腦／平板才有
    if (home && shellModel(design) === 'button') homeButton(home, () => { if (!window.App?.isLocked) location.hash = '#/home'; });
}

export async function applyMakerDesign() {
    let design = await phone.get('design');
    const made = await readMaker().catch(() => null);
    // 訂製機網頁那邊改過才重新套（檔案很大，只比長度）
    const source = made && JSON.stringify([made.design, Object.values(made.files).map(v => v.length), made.data?.at]);
    if (made && source !== await phone.get('source')) {
        await apply(made);
        design = made.design;
        await phone.set('source', source);
    } else if (!design) {
        // 「先用預設的」也記下來，下次開就不再問
        const chosen = await ask('先用預設的') ?? { design: normalizeDesign(null), files: {} };
        await apply(chosen);
        design = chosen.design;
    }
    await paint(normalizeDesign(design));
}

// 設定 → 訂製機外觀：改過設計之後重新匯入
export async function reimport() {
    const got = await ask('取消');
    if (!got) return;
    await apply(got);
    location.reload();
}
