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
    <main className={`screen screen-${state.page}`}>
      {!["home", "game", "characters"].includes(state.page) && (
        <Header user={state.user} go={state.go} />
      )}
      {state.error && (
        <div role="alert" className="error">
          {state.error}
        </div>
      )}
      <AppRoutes {...state} button={button} />
    </main>
  );
}
