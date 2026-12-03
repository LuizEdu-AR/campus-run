import React from "react";
import PagePanel from "../../components/layout/PagePanel";
export default function SettingsPage({ settings, setSettings, button }) {
  return (
    <PagePanel title="Configurações" button={button}>
      {["music", "volume"].map((k) => (
        <label key={k}>
          {k === "music" ? "Música" : "Efeitos sonoros"} —
          {Math.round(settings[k] * 100)}%
          <input
            type="range"
            min="0"
            max="1"
            step=".05"
            value={settings[k]}
            onChange={(e) =>
              setSettings((s) => ({ ...s, [k]: +e.target.value }))
            }
          />
        </label>
      ))}
    </PagePanel>
  );
}
