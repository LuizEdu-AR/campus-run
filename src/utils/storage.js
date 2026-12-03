export const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  }
  catch {
    return d;
  }
};
export const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
