import { drawBackground } from "../factories/drawBackground";
import { createTextures } from "../factories/createTextures";
import { gameImage } from "../factories/gameImages";
import Phaser from "phaser";
import { levels } from "../levels";
export function createCampusScene(
  level,
  controls,
  finish,
  tone,
  character = 0
) {
  const l = levels[level - 1];
  class Scene extends Phaser.Scene {
    preload() {
      this.load.on("loaderror", (file) => {
        console.error(
          "Campus Run: erro ao carregar recurso",
          file.key,
          file.src
        );
      });
      this.load.image("environment", gameImage(`level-${level}`));
      for (let frame = 0; frame < 5; frame++) {
        this.load.image(
          `student-${frame}`,
          gameImage(`hero-${character}-${frame}`)
        );
      }
    }

    create() {
      try {
        this.buildLevel();
      } catch (error) {
        console.error("Campus Run: falha ao iniciar a fase", error);
        this.add
          .text(480, 270, `Erro ao iniciar a fase:\n${error.message}`, {
            fontSize: "20px",
            color: "#ffffff",
            align: "center",
            wordWrap: { width: 850 }
          })
          .setOrigin(0.5)
          .setScrollFactor(0)
          .setDepth(100);
        this.over = true;
      }
    }

    buildLevel() {
      this.moving = null;
      this.life = 3;
      this.elapsed = 0;
      this.score = 0;
      this.left = l.time;
      this.over = false;
      this.pausedGame = false;
      this.lastHit = -2000;
      this.physics.world.setBounds(0, 0, l.length, 540);
      this.cameras.main.setBounds(0, 0, l.length, 540);
      this.cameras.main.setBackgroundColor(l.color);
      drawBackground.call(this, level, l);
      createTextures.call(this);
      this.solids = this.physics.add.staticGroup();
      const floor = this.add.rectangle(l.length / 2, 505, l.length, 70, 0, 0);
      this.physics.add.existing(floor, true);
      this.solids.add(floor);
      for (const [x, y, w] of l.platforms) {
        const p = this.add
          .rectangle(x, y, w, 18, l.ground)
          .setStrokeStyle(2, 0xffffff, 0.45);
        this.physics.add.existing(p, true);
        this.solids.add(p);
      }
      this.player = this.physics.add
        .sprite(80, 410, "student-0")
        .setScale(0.8)
        .setCollideWorldBounds(true);
      this.player.body.setSize(42, 68).setOffset(11, 7);
      this.physics.add.collider(this.player, this.solids);
      if (l.moving) {
        const p = this.add.rectangle(1510, 350, 110, 16, 0xe8b84b);
        this.physics.add.existing(p);
        p.body.setAllowGravity(false).setImmovable(true).setVelocityX(65);
        this.moving = p;
        this.physics.add.collider(this.player, p);
      }
      const items = this.physics.add.staticGroup();
      for (let x = 180, i = 0; x < l.length - 100; x += 145, i++) {
        const kind = i % 9 === 5 ? "clock" : i % 11 === 7 ? "heart" : "book";
        items.create(x, 420, kind).setData("kind", kind);
      }
      for (const [x, y] of l.platforms)
        items.create(x, y - 30, "book").setData("kind", "book");
      this.physics.add.overlap(this.player, items, (_, item) => {
        const k = item.getData("kind");
        item.destroy();
        if (k === "clock") this.left += 8;
        else if (k === "heart") this.life = Math.min(3, this.life + 1);
        else this.score += 100;
        tone(660);
      });
      const hazards = this.physics.add.staticGroup();
      l.hazards.forEach((x) =>
        hazards.create(
          x,
          453,
          level === 1 ? "cone" : level === 2 ? "stack" : "bag"
        )
      );
      this.physics.add.overlap(this.player, hazards, () => {
        if (this.time.now - this.lastHit < 1100) return;
        this.lastHit = this.time.now;
        this.life--;
        this.player.setVelocityY(-250);
        this.cameras.main.shake(120, 0.006);
        tone(130);
        if (this.life <= 0) this.end(false);
      });
      const door = this.add
        .rectangle(l.length - 55, 415, 62, 110, 0x245c49)
        .setStrokeStyle(5, 0xf5d477);
      this.add
        .text(l.length - 55, 345, "SAÍDA", {
          fontSize: "16px",
          color: "#17382c",
          fontStyle: "bold"
        })
        .setOrigin(0.5);
      this.physics.add.existing(door, true);
      this.physics.add.overlap(this.player, door, () => this.end(true));
      this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
      this.keys = this.input.keyboard.addKeys(
        "A,D,W,LEFT,RIGHT,UP,SPACE,ESC,R"
      );
      this.hud = this.add
        .text(18, 16, "", {
          fontFamily: "Arial",
          fontSize: "20px",
          color: "#ffffff",
          backgroundColor: "#17382c",
          padding: { x: 12, y: 9 }
        })
        .setScrollFactor(0)
        .setDepth(10);
      this.progressBar = this.add.graphics().setScrollFactor(0).setDepth(11);
      this.pauseLabel = this.add
        .text(480, 270, "PAUSADO\nEsc para continuar · R para reiniciar", {
          fontSize: "24px",
          align: "center",
          backgroundColor: "#17382c",
          padding: { x: 24, y: 20 }
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(20)
        .setVisible(false);
      this.help = this.add
        .text(18, 65, "A / D ou setas • Espaço para saltar", {
          fontSize: "15px",
          color: "#17382c",
          backgroundColor: "#ffffff",
          padding: { x: 8, y: 5 }
        })
        .setScrollFactor(0)
        .setDepth(10);
      this.time.delayedCall(6500, () => this.help.destroy());
      this.time.addEvent({
        delay: 1000,
        loop: true,
        callback: () => {
          if (!this.pausedGame && !this.over) {
            this.elapsed++;
            this.left--;
            if (this.left <= 0) this.end(false);
          }
        }
      });
      let n = 0;
      this.time.addEvent({
        delay: 420,
        loop: true,
        callback: () => {
          if (!this.pausedGame && !this.over)
            tone([262, 330, 392, 330, 294, 349, 440, 349][n++ % 8], 0.24, true);
        }
      });
    }
    end(win) {
      if (this.over) return;
      this.over = true;
      this.physics.pause();
      tone(win ? 880 : 110, 0.35);
      finish.current({
        win,
        level,
        score: this.score + (win ? this.left * 10 + this.life * 100 : 0),
        time: Math.max(1, this.elapsed),
        reason: this.life <= 0 ? "Sem vidas" : "Tempo esgotado"
      });
    }
    update() {
      if (this.over || !this.keys || !this.player) return;
      const k = this.keys,
        c = controls.current;
      if (Phaser.Input.Keyboard.JustDown(k.ESC) || c.pause) {
        c.pause = false;
        this.pausedGame = !this.pausedGame;
        this.pausedGame ? this.physics.pause() : this.physics.resume();
      }
      if (Phaser.Input.Keyboard.JustDown(k.R) || c.restart) {
        c.restart = false;
        this.scene.restart();
        return;
      }
      this.hud.setText(
        `${this.pausedGame ? "PAUSADO  |  " : ""}VIDAS ${"♥".repeat(Math.max(0, this.life))}   TEMPO ${this.left}s   PONTOS ${this.score}`
      );
      this.pauseLabel.setVisible(this.pausedGame);
      this.progressBar.clear();
      this.progressBar.fillStyle(0x17382c);
      this.progressBar.fillRoundedRect(690, 20, 250, 14, 7);
      this.progressBar.fillStyle(0xf5d16e);
      this.progressBar.fillRoundedRect(
        690,
        20,
        Math.max(14, (250 * this.player.x) / l.length),
        14,
        7
      );
      if (this.pausedGame) return;
      const left = k.A.isDown || k.LEFT.isDown || c.left,
        right = k.D.isDown || k.RIGHT.isDown || c.right;
      this.player.setVelocityX(left ? -245 : right ? 245 : 0);
      if (left || right) this.player.setFlipX(!!left);
      const grounded =
        this.player.body.blocked.down || this.player.body.touching.down;
      const frame = !grounded
        ? 2
        : left || right
          ? (Math.floor(this.time.now / 100) % 4) + 1
          : 0;
      this.player.setTexture(`student-${frame}`);
      if (
        (k.W.isDown || k.UP.isDown || k.SPACE.isDown || c.jump) &&
        (this.player.body.blocked.down || this.player.body.touching.down)
      ) {
        this.player.setVelocityY(-465);
        tone(330, 0.07);
      }
      this.player.setAlpha(
        this.time.now - this.lastHit < 1100 &&
          Math.floor(this.time.now / 100) % 2
          ? 0.4
          : 1
      );
      if (this.moving) {
        if (this.moving.x > 1660) this.moving.body.setVelocityX(-65);
        if (this.moving.x < 1390) this.moving.body.setVelocityX(65);
      }
    }
  }
  return Scene;
}
