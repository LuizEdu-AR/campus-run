import React from "react";
import { enabled } from "../../services/firebase";
export default function Header({ user, go }) {
  return (
    <header>
      <button
        className="brand"
        onClick={() => go(user || !enabled ? "home" : "auth")}
      >
        CAMPUS
        <span>RUN</span>
      </button>
      <span className="status">
        {user
          ? user.isAnonymous
            ? "Visitante"
            : user.displayName || user.email
          : enabled
            ? "Não conectado"
            : "Modo local"}
      </span>
    </header>
  );
}
