const values = new Map();
export const volatileStore = {
    read(key) { return values.get(key) ?? null; },
    write(key, value) { values.set(key, value); },
    reset() { values.clear(); },
};
export function preventPersistentStorage() {
    const p = Storage.prototype;
    const get = p.getItem, set = p.setItem, remove = p.removeItem, clear = p.clear;
    Object.defineProperties(p, {
        getItem: { configurable: true, value(key) { return this === window.localStorage ? null : get.call(this, key); } },
        setItem: { configurable: true, value(key, value) { if (this !== window.localStorage)
                set.call(this, key, value); } },
        removeItem: { configurable: true, value(key) { if (this !== window.localStorage)
                remove.call(this, key); } },
        clear: { configurable: true, value() { if (this !== window.localStorage)
                clear.call(this); } },
    });
}
