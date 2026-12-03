import React from "react";
import PagePanel from "../../components/layout/PagePanel";
export default function AboutPage({ button }) {
  return (
    <PagePanel title="Sobre" button={button}>
      <p>
        Projeto acadêmico de Multimídia — UFERSA. Luiz Eduardo de Almeida
        Rodrigues, Everson Alisson Queiroz Silva e Paulo Gabriel Vieira de Souza
        Paiva.
      </p>
    </PagePanel>
  );
}
