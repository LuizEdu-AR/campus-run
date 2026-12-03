export function drawBackground(level, l) {
  const g = this.add.graphics();
  for (let x = 0; x < l.length; x += 220) {
    g.fillStyle(
      level === 1 ? 0x739b91 : level === 2 ? 0x9b7859 : 0x8199b8,
      0.55
    );
    g.fillRect(x + 20, 155 + (x % 3) * 25, 170, 320);
    g.fillStyle(0xffffff, 0.35);
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++)
        g.fillRect(x + 35 + j * 48, 195 + k * 75, 28, 45);
    if (level === 1) {
      g.fillStyle(0x426b4b);
      g.fillRect(x + 195, 350, 12, 125);
      g.fillCircle(x + 201, 340, 40);
    }
  }
  g.fillStyle(l.ground);
  g.fillRect(0, 470, l.length, 70);
  g.fillStyle(0xffffff, 0.18);
  for (let x = 0; x < l.length; x += 32) g.fillRect(x, 480, 2, 60);
}
