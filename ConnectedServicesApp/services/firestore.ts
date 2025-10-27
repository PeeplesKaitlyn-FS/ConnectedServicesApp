import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function saveQRHistory(item: { data: string; scannedAt: number }) {
  await addDoc(collection(db, "qr_history"), {
    ...item,
    createdAt: serverTimestamp()
  });
}
