import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  runTransaction
} from "firebase/firestore";
import { db } from "./config";
import { empty, apply } from "../../utils/progress";
export async function load(uid) {
  const s = await getDoc(doc(db, "users", uid));
  return s.exists() ? { ...empty(), ...s.data() } : empty();
}
export async function save(user, result) {
  const ref = doc(db, "users", user.uid);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const p = snap.exists() ? { ...empty(), ...snap.data() } : empty();
    const next = apply(p, result);
    tx.set(ref, next);
    if (!user.isAnonymous && result.win) {
      const records = Object.values(next.best);
      tx.set(doc(db, "leaderboard", user.uid), {
        name: (user.displayName || "Jogador").slice(0, 40),
        score: records.reduce((a, b) => a + b.score, 0),
        time: records.reduce((a, b) => a + b.time, 0)
      });
    }
    return next;
  });
}

export async function saveCharacter(uid, character) {
  await setDoc(doc(db, "users", uid), { character }, { merge: true });
}
