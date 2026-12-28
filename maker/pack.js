// 下載前帶世界書和角色：從小手機的資料（同一個瀏覽器直接讀，或備份檔）挑要帶走的，訂製版第一次開啟時寫進去。
// 這個檔案不自己碰資料庫（node 可測）。只帶角色、書、條目，不帶任何設定，所以 API 金鑰不會跟著走。
import { canExportCharacter } from '../js/core/card-source.js';
import { canExportBook } from '../js/core/siiosbook.js';

// 包裡的條目分類 → 小手機的資料表
export const ENTRY_TABLES = { global: 'globalSettings', forbidden: 'globalForbidden', theater: 'theaterSettings', keyword: 'keywordSettings' };
const PERSONAL = ['discord_enabled', 'discord_channel_id', 'bound_user_id', 'ziwei_cache_id']; // 換一支手機用不到的綁定

const list = v => (Array.isArray(v) ? v : []).filter(x => x && typeof x === 'object' && typeof x.id === 'string');
const entriesOf = data => Object.entries(ENTRY_TABLES).flatMap(([type, table]) => list(data[table]).map(entry => ({ type, entry })));

// data：{ characters, worldbooks, globalSettings, globalForbidden, theaterSettings, keywordSettings }
// 匯入的角色卡和書依規則不能帶出；匯入卡附帶的書（只綁匯入角色的）也不帶
export function pickable(data) {
    const all = list(data.characters), allBooks = list(data.worldbooks);
    const characters = all.filter(canExportCharacter);
    const imported = new Set(all.filter(c => !canExportCharacter(c)).map(c => c.id));
    const cardBook = b => b.character_ids?.length > 0 && b.character_ids.every(id => imported.has(id));
    const books = allBooks.filter(b => canExportBook(b) && !cardBook(b));
    const entries = entriesOf(data);
    const known = new Set(allBooks.map(b => b.id));
    return {
        characters,
        books: books.map(b => ({ ...b, count: entries.filter(x => x.entry.book_id === b.id).length })),
        loose: entries.filter(x => !known.has(x.entry.book_id)).length,
        locked: { characters: all.length - characters.length, books: allBooks.length - books.length }
    };
}

const emptyEntries = () => Object.fromEntries(Object.keys(ENTRY_TABLES).map(type => [type, []]));

// picked：{ characters: [id], books: [id], loose: 要不要帶沒歸進書的條目 }。什麼都沒有回 null
export function buildPack(data, picked, at = Date.now()) {
    const can = pickable(data);
    const characters = can.characters.filter(c => picked.characters.includes(c.id))
        .map(c => Object.fromEntries(Object.entries(c).filter(([key]) => !PERSONAL.includes(key))));
    const books = list(data.worldbooks).filter(b => picked.books.includes(b.id) && can.books.some(x => x.id === b.id));
    const chosen = new Set(books.map(b => b.id)), known = new Set(list(data.worldbooks).map(b => b.id));
    const entries = emptyEntries();
    for (const { type, entry } of entriesOf(data)) {
        if (chosen.has(entry.book_id) || (picked.loose && !known.has(entry.book_id))) entries[type].push(entry);
    }
    return characters.length || books.length || Object.values(entries).some(e => e.length) ? { at, characters, books, entries } : null;
}

export function normalizePack(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const characters = list(raw.characters).filter(c => typeof c.name === 'string'), books = list(raw.books);
    const entries = emptyEntries();
    for (const type of Object.keys(entries)) entries[type] = list(raw.entries?.[type]);
    return characters.length || books.length || Object.values(entries).some(e => e.length) ? { at: Number(raw.at) || 0, characters, books, entries } : null;
}

// 小手機「下載備份檔案」的 JSON
export function parseBackup(text) {
    try {
        const d = JSON.parse(text)?.data;
        if (!Array.isArray(d?.characters)) return null;
        return { characters: d.characters, worldbooks: d.settings?.worldbooks || [], ...Object.fromEntries(Object.values(ENTRY_TABLES).map(t => [t, d[t] || []])) };
    } catch { return null; }
}

// 寫進訂製版的資料庫。只補沒有的；帶過一次的記在 added，使用者在手機裡改過、刪掉的不會被蓋回去。
// db：{ get(資料表, id), put(資料表, 一筆) }。回傳新的 added
export async function bringIn(pack, stickers, added, db) {
    const done = new Set(added || []);
    const fresh = async (table, rows) => {
        for (const row of rows) {
            if (done.has(row.id)) continue;
            if (!await db.get(table, row.id)) await db.put(table, row);
            done.add(row.id);
        }
    };
    if (pack) {
        await fresh('characters', pack.characters);
        for (const [type, table] of Object.entries(ENTRY_TABLES)) await fresh(table, pack.entries[type]);
    }
    // 書和貼圖都是「設定」裡的一份清單
    const append = async (key, rows) => {
        const mine = (await db.get('settings', key))?.value || [];
        const more = rows.filter(r => !done.has(r.id) && !mine.some(m => m.id === r.id));
        rows.forEach(r => done.add(r.id));
        if (more.length) await db.put('settings', { key, value: [...mine, ...more] });
    };
    await append('worldbooks', pack?.books || []);
    await append('custom_stickers', stickers);
    return [...done];
}
