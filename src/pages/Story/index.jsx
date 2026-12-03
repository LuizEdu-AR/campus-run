import React from "react";
import PagePanel from "../../components/layout/PagePanel";
export default function StoryPage({ button }) {
  return (
    <PagePanel title="História" button={button}>
      <p>
        Você acordou atrasado! Atravesse a entrada do campus, a biblioteca e o
        bloco de salas. Colete materiais e chegue à aula antes que o tempo
        acabe.
      </p>
    </PagePanel>
  );
}
