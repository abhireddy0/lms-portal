// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginlms-bac6d.firebaseapp.com",
  projectId: "loginlms-bac6d",
  storageBucket: "loginlms-bac6d.firebasestorage.app",
  messagingSenderId: "1023401434632",
  appId: "1:1023401434632:web:13a2e8013ab785e2893bbd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}