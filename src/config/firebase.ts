// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-gThbRXi9uAptonYSSgqXb8oFK-Bd1XQ",
  authDomain: "usermanageapp-8487d.firebaseapp.com",
  projectId: "usermanageapp-8487d",
  storageBucket: "usermanageapp-8487d.firebasestorage.app",
  messagingSenderId: "288870928049",
  appId: "1:288870928049:web:85f12fa7dc3fd760a7dc90",
  measurementId: "G-MNQ2B9RMCS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);