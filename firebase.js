import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  doc,
  getDoc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAECS7wziPdrOgVp-2oLa7uppdCt4mHbLg",
  authDomain: "gezondheid-9f4e1.firebaseapp.com",
  projectId: "gezondheid-9f4e1",
  storageBucket: "gezondheid-9f4e1.firebasestorage.app",
  messagingSenderId: "260959217798",
  appId: "1:260959217798:web:7b7df38794b8adee078907",
  measurementId: "G-PDB2MGFD0K",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function getAllDays() {
  const querySnapshot = await getDocs(collection(db, "days"));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function addDay(data) {
  const defaultData = {
    date: data.date,
    exercise: false,
    walk1: false,
    walk2: false,
    drinkcount: 0,
    mealcount: 0,
    snackcount: 0,
    sleep: "",
    awake: 0,
  };
  const docRef = await addDoc(collection(db, "days"), defaultData);
  return docRef;
}

export async function updateDay(dayId, data) {
  const ref = doc(db, "days", dayId);
  await updateDoc(ref, data);
}

export async function getCurrentDay(dayId) {
  const dayRef = await getDoc(doc(db, "days", dayId));
  return dayRef.exists() ? { id: dayId, ...dayRef.data() } : null;
}

export async function getDayIdByDate(dateString) {
  const allDays = await getAllDays();
  const found = allDays.find((day) => day.date === dateString);
  return found ? found.id : null;
}
