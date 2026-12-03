import React from "react";
import { levels } from "../../game/levels";
export default function LevelSelectionPage({ progress, start, button }) {
  return (
    <section>
      <small>ESCOLHA SEU DESTINO</small>
      <h1>Fases</h1>
      <div className="cards">
        {levels.map((l, i) => (
          <article key={l.name} className="panel">
            <small>{l.tag}</small>
            <div className={"levelart l" + i}>▥ ▥ ▥</div>
            <h2>{l.name}</h2>
            <p>
              {
                [
                  "Aprenda a saltar e explorar.",
                  "Supere plataformas móveis.",
                  "Chegue à sala antes do sinal."
                ][i]
              }
            </p>
            <button
              className="primary"
              disabled={progress.unlocked < i + 1}
              onClick={() => start(i + 1)}
            >
              {progress.unlocked < i + 1 ? "Bloqueada" : "Jogar fase"}
            </button>
          </article>
        ))}
      </div>
      {button("Voltar", "home")}
    </section>
  );
}
