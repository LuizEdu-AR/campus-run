export function drawBackground(level, layout) {
  const backdrop = this.add
    .tileSprite(0, 0, 960, 540, "environment")
    .setOrigin(0)
    .setScrollFactor(0);
  const ground = this.add.graphics();
  ground.fillStyle(layout.ground);
  ground.fillRect(0, 470, layout.length, 70);
  ground.fillStyle(0xffffff, 0.25);
  ground.fillRect(0, 470, layout.length, 8);
  const scroll = () => {
    backdrop.tilePositionX = this.cameras.main.scrollX * 0.35;
  };
  this.events.on("update", scroll);
  this.events.once("shutdown", () => this.events.off("update", scroll));
}
