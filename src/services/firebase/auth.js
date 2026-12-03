import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  signOut,
  onAuthStateChanged,
  EmailAuthProvider,
  linkWithCredential,
  linkWithPopup
} from "firebase/auth";
import { auth } from "./config";
export const watch = (cb) => (auth ? onAuthStateChanged(auth, cb) : () => {});
export async function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}
export async function register(name, email, password) {
  const c = auth.currentUser?.isAnonymous
    ? await linkWithCredential(
        auth.currentUser,
        EmailAuthProvider.credential(email, password)
      )
    : await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(c.user, { displayName: name });
  await sendEmailVerification(c.user);
  return c;
}
export const google = () =>
  auth.currentUser?.isAnonymous
    ? linkWithPopup(auth.currentUser, new GoogleAuthProvider())
    : signInWithPopup(auth, new GoogleAuthProvider());
export const guest = () => signInAnonymously(auth);
export const reset = (email) => sendPasswordResetEmail(auth, email);
export const logout = () => signOut(auth);
