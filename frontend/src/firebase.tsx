import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
const firebaseConfig = {
  apiKey: "AIzaSyApAz3tV9dNDHKFdoVR2_ksRH71EhaOog4",
  authDomain: "shikayat-seva.firebaseapp.com",
  projectId: "shikayat-seva",
  storageBucket: "shikayat-seva.firebasestorage.app",
  messagingSenderId: "454333586859",
  appId: "1:454333586859:web:2429805a4ebaa07ec7c6ee"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)
export {auth, db};

