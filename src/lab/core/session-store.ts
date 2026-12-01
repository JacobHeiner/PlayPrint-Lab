const values = new Map<string, string>();
export const volatileStore = {
  read(key: string) { return values.get(key) ?? null; },
  write(key: string, value: string) { values.set(key, value); },
  reset() { values.clear(); },
};
export function preventPersistentStorage() {
  const p = Storage.prototype;
  const get = p.getItem, set = p.setItem, remove = p.removeItem, clear = p.clear;
  Object.defineProperties(p, {
    getItem: { configurable: true, value(this: Storage, key: string) { return this === window.localStorage ? null : get.call(this,key); } },
    setItem: { configurable: true, value(this: Storage, key: string, value: string) { if (this !== window.localStorage) set.call(this,key,value); } },
    removeItem: { configurable: true, value(this: Storage, key: string) { if (this !== window.localStorage) remove.call(this,key); } },
    clear: { configurable: true, value(this: Storage) { if (this !== window.localStorage) clear.call(this); } },
  });
}
