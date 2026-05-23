import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUB35O8d_hbJQRkUxMU-C-YHw8Zx48q2U",
  authDomain: "riskproject-8be5a.firebaseapp.com",
  projectId: "riskproject-8be5a",
  storageBucket: "riskproject-8be5a.firebasestorage.app",
  messagingSenderId: "1020168243637",
  appId: "1:1020168243637:web:d15d0c9a743987fa3171fc",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
