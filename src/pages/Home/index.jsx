import React from "react";
import * as f from "../../services/firebase";
export default function HomePage({ go, button, action }) {
  return (
    <section className="hero">
      <div className="heroart">
        <div className="sun" />
        <div className="building">
          ▥ ▥ ▥
          <br />▥ ▥ ▥
          <br />▥ ▥ ▥
        </div>
        <div className="road" />
      </div>
      <div className="herotext">
        <small>UMA AVENTURA UNIVERSITÁRIA</small>
        <h1>
          Não perca
          <br />a próxima aula.
        </h1>
        <p>Corra pelo campus, salte obstáculos e chegue a tempo.</p>
        <button className="primary" onClick={() => go("levels")}>
          ▶ Jogar agora
        </button>
        <nav>
          {button("História", "story")}
          {button("Pontuações", "ranking")}
          {button("Configurações", "settings")}
          {button("Perfil", "profile")}
          {button("Sobre", "about")}
          {button("Controles", "help")}
          {f.enabled && (
            <button onClick={() => action(() => f.logout())}>Sair</button>
          )}
        </nav>
      </div>
    </section>
  );
}
