import React from "react";
import * as f from "../../services/firebase";
import { portrait, scenery } from "../../game/characters";

export default function HomePage({ go, button, action, progress }) {
  return (
    <section className="hero" style={{ backgroundImage: `url(${scenery(1)})` }}>
      <img
        className="menu-student"
        src={portrait(progress.character ?? 0)}
        alt="Estudante"
      />
      <div className="herotext">
        <h1 className="game-logo">
          CAMPUS<span>RUN!</span>
        </h1>
        <p>Não perca a próxima aula!</p>
        <button className="primary" onClick={() => go("levels")}>
          ▶ Jogar agora
        </button>
        <nav>
          {button("História", "story")}
          {button("Pontuações", "ranking")}
          {button("Personagens", "characters")}
          {button("Configurações", "settings")}
          {button("Perfil", "profile")}
          {button("Controles", "help")}
          {button("Sobre", "about")}
          {f.enabled && <button onClick={() => action(f.logout)}>Sair</button>}
        </nav>
      </div>
    </section>
  );
}
