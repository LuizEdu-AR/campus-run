export function createTextures() {
  const tex = (key, w, h, draw) => {
    if (this.textures.exists(key)) return;
    const a = this.make.graphics({ add: false });
    draw(a);
    a.generateTexture(key, w, h);
    a.destroy();
  };
  tex("hero", 32, 48, (a) => {
    a.fillStyle(0x233b34);
    a.fillRect(7, 30, 8, 17);
    a.fillRect(18, 30, 8, 17);
    a.fillStyle(0x39a779);
    a.fillRoundedRect(5, 16, 23, 19, 4);
    a.fillStyle(0xf2bc88);
    a.fillRoundedRect(7, 3, 20, 17, 5);
    a.fillStyle(0x352b27);
    a.fillRect(6, 1, 22, 7);
    a.fillStyle(0x172f29);
    a.fillRect(23, 10, 3, 3);
    a.fillStyle(0xe8b84b);
    a.fillRect(1, 19, 7, 16);
  });
  tex("book", 24, 24, (a) => {
    a.fillStyle(0xf9ce61);
    a.fillRoundedRect(2, 2, 20, 20, 3);
    a.fillStyle(0x744c2d);
    a.fillRect(5, 4, 3, 16);
    a.fillStyle(0xffffff);
    a.fillRect(10, 7, 9, 3);
  });
  tex("clock", 24, 24, (a) => {
    a.fillStyle(0xffffff);
    a.fillCircle(12, 12, 11);
    a.lineStyle(3, 0x246a59);
    a.strokeCircle(12, 12, 10);
    a.lineBetween(12, 5, 12, 12);
    a.lineBetween(12, 12, 18, 12);
  });
  tex("heart", 24, 24, (a) => {
    a.fillStyle(0xe84e62);
    a.fillCircle(7, 8, 6);
    a.fillCircle(17, 8, 6);
    a.fillTriangle(1, 10, 23, 10, 12, 23);
  });
  tex("cone", 32, 34, (a) => {
    a.fillStyle(0xe87537);
    a.fillTriangle(16, 0, 2, 30, 30, 30);
    a.fillStyle(0xffe5ad);
    a.fillRect(9, 17, 14, 5);
    a.fillStyle(0x663e32);
    a.fillRect(0, 30, 32, 4);
  });
  tex("stack", 36, 34, (a) => {
    for (let i = 0; i < 3; i++) {
      a.fillStyle([0xc95b51, 0x4b86aa, 0xe5ac45][i]);
      a.fillRoundedRect(2 + i * 2, 23 - i * 10, 32 - i * 3, 10, 2);
      a.fillStyle(0xffebca);
      a.fillRect(7 + i * 2, 26 - i * 10, 21 - i * 3, 4);
    }
  });
  tex("bag", 36, 34, (a) => {
    a.fillStyle(0x344f73);
    a.fillRoundedRect(4, 5, 28, 28, 8);
    a.fillStyle(0xe9a64c);
    a.fillRoundedRect(9, 18, 18, 11, 4);
    a.lineStyle(3, 0x344f73);
    a.strokeRoundedRect(13, 1, 10, 9, 3);
  });
}
