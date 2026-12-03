import Phaser from "phaser";
export function createGame(host, scene) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: host,
    width: 960,
    height: 540,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: {
      default: "arcade",
      arcade: { gravity: { y: 950 }, debug: false }
    },
    scene: scene
  });
}
