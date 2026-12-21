import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  update,
  onValue,
  push,
  remove
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyA0YKNIpCsHSDq8VxM0eOskad8AOFBu0Ss",
  authDomain: "virtual-flipchart-11f4c.firebaseapp.com",
  databaseURL: "https://virtual-flipchart-11f4c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "virtual-flipchart-11f4c",
  storageBucket: "virtual-flipchart-11f4c.firebasestorage.app",
  messagingSenderId: "443128475994",
  appId: "1:443128475994:web:faa1f0edfcb9f021d78363",
  measurementId: "G-0QLJ2DX6RL"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, set, update, onValue, push, remove };