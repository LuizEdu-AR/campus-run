import React from "react";
import { levels } from "../../game/levels";
import { scenery } from "../../game/characters";

export default function LevelSelectionPage({ progress, start, button }) {
  return (
    <section className="selection">
      <h1>Escolha sua aventura!</h1>
      <div className="cards">
        {levels.map((level, index) => {
          const locked = progress.unlocked < index + 1;
          return (
            <article
              key={index}
              className={`panel stage ${locked ? "locked" : ""}`}
            >
              <small>FASE {index + 1}</small>
              {locked ? (
                <div className="mystery">?</div>
              ) : (
                <img src={scenery(index + 1)} alt="" />
              )}
              <h2>{locked ? "???" : level.name}</h2>
              {!locked && progress.best[index + 1] && (
                <p>Recorde: {progress.best[index + 1].score}</p>
              )}
              <button
                className="primary"
                disabled={locked}
                onClick={() => start(index + 1)}
              >
                {locked ? "🔒 Bloqueada" : "Jogar fase"}
              </button>
            </article>
          );
        })}
      </div>
      {button("Voltar", "home")}
    </section>
  );
}
