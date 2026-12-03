import React from "react";
import Header from "./components/layout/Header";
import AppRoutes from "./routes/AppRoutes";
import useCampusRun from "./hooks/useCampusRun";
export default function App() {
  const state = useCampusRun();
  const button = (label, page) => (
    <button onClick={() => state.go(page)}>{label}</button>
  );
  return (
    <main>
      <Header user={state.user} go={state.go} />
      {state.error && (
        <div role="alert" className="error">
          {state.error}
        </div>
      )}
      <AppRoutes {...state} button={button} />
      <footer>UFERSA · MULTIMÍDIA · 2026</footer>
    </main>
  );
}
