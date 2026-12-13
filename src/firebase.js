// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8OD5rybrDpdsTnT6Dexx57SZvYQNSQRM",
  authDomain: "kbo-diary-68d4b.firebaseapp.com",
  projectId: "kbo-diary-68d4b",
  storageBucket: "kbo-diary-68d4b.firebasestorage.app",
  messagingSenderId: "336421462155",
  appId: "1:336421462155:web:1c1dd96a772e3f956d748e"
};

// Singleton Pattern
let instance = null;

export function getFirebaseServices() {
  if (instance === null) {
    const app = getApps().some(app => app.name === '[DEFAULT]')
      ? getApp()
      : initializeApp(firebaseConfig);

    instance = Object.freeze({
      app,
      auth: getAuth(app),
      db: getFirestore(app)
    });
  }

  return instance;
}

export const { auth, db } = getFirebaseServices();