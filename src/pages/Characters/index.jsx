import React, { useState } from "react";
import { characters, portrait } from "../../game/characters";

export default function Characters({ progress, chooseCharacter, busy }) {
  const [selected, setSelected] = useState(progress.character ?? 0);

  return (
    <section className="selection">
      <h1>Quem vai correr?</h1>
      <div className="character-grid">
        {characters.map(({ id, name }) => (
          <button
            key={id}
            aria-pressed={selected === id}
            className={selected === id ? "chosen" : ""}
            onClick={() => setSelected(id)}
          >
            <img src={portrait(id)} alt="" />
            {name}
          </button>
        ))}
      </div>
      <button
        className="primary"
        disabled={busy}
        onClick={() => chooseCharacter(selected)}
      >
        Confirmar personagem
      </button>
    </section>
  );
}
