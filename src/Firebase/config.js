// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPGGvPpO2fb-xDSUPBP5iv4iczB_r6cVY",
  authDomain: "test2026-ll-g2.firebaseapp.com",
  projectId: "test2026-ll-g2",
  storageBucket: "test2026-ll-g2.firebasestorage.app",
  messagingSenderId: "200068013119",
  appId: "1:200068013119:web:a2da8e5660de238f3dec8a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);