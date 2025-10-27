import { auth } from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";

export function currentUser() {
  return auth.currentUser;
}

export async function signInEmailPassword(email: string, password: string) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    if (e.code === "auth/user-not-found") {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      throw e;
    }
  }
}

export async function signOutUser() {
  await signOut(auth);
}
