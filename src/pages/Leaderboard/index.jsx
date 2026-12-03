import React from "react";
import { levels } from "../../game/levels";
import { enabled } from "../../services/firebase";
import PagePanel from "../../components/layout/PagePanel";

export default function LeaderboardPage({ records, progress, button }) {
  return (
    <PagePanel title="Pontuações" button={button}>
      <h2>Recordes pessoais</h2>
      {levels.map((level, index) => (
        <p key={level.name}>
          {`${level.name}: ${progress.best[index + 1]?.score ?? "—"}`}
        </p>
      ))}
      <h2>Ranking global</h2>
      {!enabled ? (
        <p>Configure o Firebase para habilitar o ranking.</p>
      ) : records.length ? (
        records.map((record, index) => (
          <p key={index}>
            {`${index + 1}. ${record.name} — ${record.score} pontos • ${record.time}s`}
          </p>
        ))
      ) : (
        <p>Nenhum recorde disponível.</p>
      )}
    </PagePanel>
  );
}
