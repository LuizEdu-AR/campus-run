import { useEffect, useState } from "react";
import * as f from "../services/firebase";
import { read, write } from "../utils/storage";
export default function useCampusRun() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(f.enabled ? "auth" : "home");
  const [mode, setMode] = useState("login");
  const [progress, setProgress] = useState(() =>
    read("cr-progress", f.empty())
  );
  const [settings, setSettings] = useState(() =>
    read("cr-settings", { music: 0.3, volume: 0.6 })
  );
  const [level, setLevel] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [records, setRecords] = useState([]);
  useEffect(
    () =>
      f.watch((u) => {
        setUser(u);
        if (u) {
          setPage("home");
          f.load(u.uid)
            .then(setProgress)
            .catch((e) => setError(e.message));
        } else setPage("auth");
      }),
    []
  );
  useEffect(() => write("cr-settings", settings), [settings]);
  useEffect(() => {
    if (page === "ranking" && f.enabled && user)
      f.ranking()
        .then(setRecords)
        .catch((e) => setError(e.message));
  }, [page, user]);
  function go(p) {
    setError("");
    setPage(p);
  }
  async function action(fn) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  function start(n) {
    setLevel(n);
    setResult(null);
    go("game");
  }
  async function finish(r) {
    setResult(r);
    setPage("result");
    if (user) {
      try {
        setProgress(await f.save(user, r));
      } catch (e) {
        setError("Não foi possível sincronizar: " + e.message);
      }
    } else {
      setProgress((p) => {
        const n = f.apply(p, r);
        write("cr-progress", n);
        return n;
      });
    }
  }
  return {
    user,
    page,
    mode,
    setMode,
    progress,
    settings,
    setSettings,
    level,
    result,
    error,
    setError,
    busy,
    records,
    go,
    action,
    start,
    finish
  };
}
