export const empty = () => ({
  unlocked: 1,
  best: {},
  matches: 0
});
export function apply(p, r) {
  const next = {
    ...p,
    best: { ...p.best },
    matches: p.matches + 1
  };
  if (r.win) {
    next.unlocked = Math.min(3, Math.max(p.unlocked, r.level + 1));
    const b = next.best[r.level];
    if (!b || r.score > b.score || (r.score === b.score && r.time < b.time))
      next.best[r.level] = { score: r.score, time: r.time };
  }
  return next;
}
