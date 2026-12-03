import React from "react";
export default function PagePanel({ title, button, children }) {
  return (
    <section className="panel content">
      <small>CAMPUS RUN</small>
      <h1>{title}</h1>
      {children}
      {button("Voltar ao menu", "home")}
    </section>
  );
}
