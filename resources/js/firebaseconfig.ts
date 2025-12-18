// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

  apiKey: "AIzaSyDJV1TY56jX5IU2WsU4YqWwYjLpvIOkCzE",

  authDomain: "pinventoryapp-34904.firebaseapp.com",

  projectId: "pinventoryapp-34904",

  storageBucket: "pinventoryapp-34904.firebasestorage.app",

  messagingSenderId: "383570378460",

  appId: "1:383570378460:web:f81d2937dc735e27833e19",

  measurementId: "G-0K2HRN1QL7"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);
export default app;
export const db = getFirestore(app)
export const storage = getStorage(app)