import React from "react";
import PagePanel from "../../components/layout/PagePanel";
export default function HelpPage({ button }) {
  return (
    <PagePanel title="Controles" button={button}>
      <p>
        A / D ou setas: andar. W, seta para cima ou espaço: saltar. Esc: pausar.
        R: reiniciar. Use os botões abaixo do jogo em telas de toque.
      </p>
    </PagePanel>
  );
}
