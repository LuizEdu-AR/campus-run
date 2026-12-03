export const characters = ["Alex", "Luna", "Davi", "Nina", "Theo", "Bia"].map(
  (name, id) => ({ id, name })
);

export function portrait(id, frame = 0) {
  return new URL(`../assets/hero-${id}-${frame}.svg`, import.meta.url).href;
}

export function scenery(level) {
  return new URL(`../assets/level-${level}.svg`, import.meta.url).href;
}
