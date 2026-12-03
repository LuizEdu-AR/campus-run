const images = import.meta.glob("../../assets/*.png", {
  eager: true,
  query: "?url",
  import: "default"
});

export function gameImage(name) {
  const url = images[`../../assets/${name}.png`];

  if (!url) {
    throw new Error(`Imagem não encontrada: ${name}`);
  }

  return url;
}
