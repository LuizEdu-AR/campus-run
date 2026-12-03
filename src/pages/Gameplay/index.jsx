import React from "react";

import Game from "../../components/game/Game";
import { levels } from "../../game/levels";

export default function GameplayPage({
  level,
  go,
  finish,
  settings
}) {
  return (
    <section>
      <div className="bar">
        <h2>
          {levels[level - 1].name}
        </h2>

        <button onClick={() => go("levels")}>
          Sair da fase
        </button>
      </div>

      <Game
        level={level}
        onFinish={finish}
        {...settings}
      />
    </section>
  );
}
