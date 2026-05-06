import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAKJn0Ps1CRuoL0H6-Jt7limdYiemgr74I",
  authDomain: "lab6-559a4.firebaseapp.com",
  projectId: "lab6-559a4",
  storageBucket: "lab6-559a4.firebasestorage.app",
  messagingSenderId: "831668803403",
  appId: "1:831668803403:web:e7c1383d943e2783c5face",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
