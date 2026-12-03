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
export async function ranking() {
  const s = await getDocs(
    query(
      collection(db, "leaderboard"),
      orderBy("score", "desc"),
      orderBy("time", "asc"),
      limit(30)
    )
  );
  return s.docs.map((d) => d.data());
}
