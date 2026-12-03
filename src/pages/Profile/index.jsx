import React from "react";
import * as f from "../../services/firebase";
import PagePanel from "../../components/layout/PagePanel";
export default function ProfilePage({
  user,
  progress,
  setMode,
  go,
  action,
  button
}) {
  return (
    <PagePanel title="Perfil" button={button}>
      {
        <>
          <button onClick={() => go("characters")}>Trocar personagem</button>
          <h2>{user?.displayName || "Visitante"}</h2>
          <p>
            Partidas:
            {progress.matches} • Fases concluídas:
            {Object.keys(progress.best).length}/3
          </p>
          {user?.isAnonymous && (
            <>
              <button
                onClick={() => {
                  setMode("register");
                  go("auth");
                }}
              >
                Criar conta definitiva
              </button>
              <button onClick={() => action(() => f.google())}>
                Vincular Google
              </button>
            </>
          )}
        </>
      }
    </PagePanel>
  );
}
