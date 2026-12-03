import React from "react";
export default function TouchControls({ controls }) {
  return (
    <div className="touch">
      {[
        ["left", "←"],
        ["right", "→"],
        ["jump", "↑ Pular"]
      ].map(([k, t]) => (
        <button
          key={k}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            controls.current[k] = true;
          }}
          onPointerUp={() => (controls.current[k] = false)}
          onPointerCancel={() => (controls.current[k] = false)}
        >
          {t}
        </button>
      ))}
      <button onClick={() => (controls.current.pause = true)}>Pausa</button>
      <button onClick={() => (controls.current.restart = true)}>
        Reiniciar
      </button>
    </div>
  );
}
