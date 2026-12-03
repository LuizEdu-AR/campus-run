export const levels = [
  {
    name: "Entrada do campus",
    tag: "01 / AO AR LIVRE",
    color: 0x9bd5d0,
    ground: 0x416d56,
    length: 2450,
    time: 85,
    platforms: [
      [420, 390, 150],
      [780, 320, 140],
      [1190, 385, 160],
      [1650, 330, 160],
      [2050, 390, 160]
    ],
    hazards: [620, 1030, 1450, 1910, 2200]
  },
  {
    name: "Biblioteca",
    tag: "02 / ENTRE ESTANTES",
    color: 0xdac6a1,
    ground: 0x796047,
    length: 2800,
    time: 80,
    platforms: [
      [350, 380, 130],
      [650, 300, 150],
      [1000, 380, 140],
      [1350, 300, 140],
      [1750, 370, 160],
      [2130, 300, 140],
      [2480, 380, 140]
    ],
    hazards: [530, 850, 1210, 1560, 1950, 2320, 2600],
    moving: true
  },
  {
    name: "Bloco de salas",
    tag: "03 / RETA FINAL",
    color: 0xb6c8e9,
    ground: 0x536987,
    length: 3200,
    time: 75,
    platforms: [
      [320, 390, 120],
      [610, 310, 140],
      [920, 380, 130],
      [1250, 290, 150],
      [1610, 380, 140],
      [1950, 310, 150],
      [2300, 380, 130],
      [2670, 300, 150],
      [2950, 380, 120]
    ],
    hazards: [490, 790, 1100, 1450, 1800, 2150, 2490, 2820, 3050],
    moving: true
  }
];
