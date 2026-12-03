import React from "react";
export default function ResultPage({ result, level, start, button }) {
  return (
    <section className="panel auth">
      <small>RESULTADO DA PARTIDA</small>
      <h1>
        {result.win
          ? level === 3
            ? "Você chegou à aula!"
            : "Fase concluída!"
          : "Tente novamente"}
      </h1>
      <p>{result.win ? "Ótimo trabalho!" : result.reason}</p>
      <h2>{result.score} pontos</h2>
      <p>
        Tempo:
        {result.time}s
      </p>
      {result.win && level < 3 && (
        <button className="primary" onClick={() => start(level + 1)}>
          Próxima fase
        </button>
      )}
      <button onClick={() => start(level)}>Jogar novamente</button>
      {button("Menu principal", "home")}
    </section>
  );
}
