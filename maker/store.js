// 訂製機的存檔（IndexedDB，不用 localStorage：圖片和字型放得下）。
// open 傳 indexedDB.open 的包裝：訂製版手機裡有兩個（自己的、訂製機網頁的）。
export function openStore(open = (name, version) => indexedDB.open(name, version)) {
    let db = null;
    const connect = () => db ||= new Promise((resolve, reject) => {
        const req = open('siios-maker', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('kv');
        req.onsuccess = () => { req.result.onversionchange = () => { req.result.close(); db = null; }; resolve(req.result); };
        req.onerror = () => { db = null; reject(req.error); };
    });
    const run = async (mode, action) => {
        const tx = (await connect()).transaction('kv', mode);
        const req = action(tx.objectStore('kv'));
        return new Promise((resolve, reject) => {
            tx.oncomplete = () => resolve(req.result);
            tx.onerror = tx.onabort = () => reject(tx.error);
        });
    };
    return {
        get: key => run('readonly', s => s.get(key)),
        set: (key, value) => run('readwrite', s => (value === undefined ? s.delete(key) : s.put(value, key)))
    };
}
