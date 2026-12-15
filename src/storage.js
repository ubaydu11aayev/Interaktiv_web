/** localStorage ba'zi brauzerlarda (maxfiy rejim) xato beradi — try/catch bilan */
export const storage = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* e'tiborsiz */ }
  }
};
