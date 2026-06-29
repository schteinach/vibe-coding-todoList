import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCc1iznSgP05y5jPcfrz54MF-6xWIoHxHE",
  authDomain: "schteinach-todo-backend.firebaseapp.com",
  projectId: "schteinach-todo-backend",
  storageBucket: "schteinach-todo-backend.firebasestorage.app",
  messagingSenderId: "642437466815",
  appId: "1:642437466815:web:d5d8ea2dda9a09e67a540a",
  databaseURL: "https://schteinach-todo-backend-default-rtdb.firebaseio.com/",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
