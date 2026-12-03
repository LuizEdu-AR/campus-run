import React from "react";
import * as f from "../../services/firebase";
export default function AuthPage({ mode, setMode, action, busy, setError }) {
  return (
    <section className="panel auth">
      <small>ACESSO AO CAMPUS</small>
      <h1>{mode === "register" ? "Crie sua conta" : "Bem-vindo de volta"}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.target);
          action(async () => {
            if (mode === "register") {
              if (d.get("password") !== d.get("confirm"))
                throw Error("As senhas não coincidem");
              await f.register(
                d.get("name"),
                d.get("email"),
                d.get("password")
              );
            } else await f.login(d.get("email"), d.get("password"));
          });
        }}
      >
        {mode === "register" && (
          <label>
            Nickname
            <input name="name" required maxLength={40} />
          </label>
        )}
        <label>
          E-mail
          <input name="email" type="email" required />
        </label>
        <label>
          Senha
          <input name="password" type="password" minLength={6} required />
        </label>
        {mode === "register" && (
          <label>
            Confirmar senha
            <input name="confirm" type="password" required />
          </label>
        )}
        <button className="primary" disabled={busy}>
          {mode === "register" ? "Cadastrar" : "Entrar"}
        </button>
      </form>
      <button onClick={() => action(() => f.google())} disabled={busy}>
        Entrar com Google
      </button>
      <button onClick={() => action(() => f.guest())} disabled={busy}>
        Jogar como visitante
      </button>
      <button
        onClick={() => {
          const email = prompt("E-mail para recuperação");
          if (email)
            action(async () => {
              await f.reset(email);
              setError("E-mail de recuperação enviado.");
            });
        }}
      >
        Esqueci minha senha
      </button>
      <button
        onClick={() => setMode(mode === "register" ? "login" : "register")}
      >
        {mode === "register" ? "Já tenho conta" : "Criar conta"}
      </button>
    </section>
  );
}
