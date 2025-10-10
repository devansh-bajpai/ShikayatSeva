import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAHsjyFA1iuFmB-xYr1u7X1BJCP3v03Dj8",
  authDomain: "shikayatseva.firebaseapp.com",
  projectId: "shikayatseva",
  storageBucket: "shikayatseva.firebasestorage.app",
  messagingSenderId: "492616731593",
  appId: "1:492616731593:web:e5af3be1694974046ef618",
  measurementId: "G-8GBP9BJ200"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)
const analytics = getAnalytics(app);
export {auth, db, analytics};


