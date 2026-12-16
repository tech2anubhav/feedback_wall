import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCvyH4iXuVVhhcW13uvbqtyNTzRJvHndac",
  authDomain: "anubhavfirebase.firebaseapp.com",
  databaseURL: "https://anubhavfirebase-default-rtdb.firebaseio.com",
  projectId: "anubhavfirebase",
  storageBucket: "anubhavfirebase.firebasestorage.app",
  messagingSenderId: "448303598269",
  appId: "1:448303598269:web:ab2de07c53e026166fc5d4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export const auth = getAuth(app);

export default db;
