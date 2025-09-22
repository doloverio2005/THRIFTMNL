
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBa2oTKtqWRHtXmorfncAPSNy3y1Z-pXU4",
  authDomain: "thriftmnl-b23b8.firebaseapp.com",
  projectId: "thriftmnl-b23b8",
  storageBucket: "thriftmnl-b23b8.firebasestorage.app",
  messagingSenderId: "1040706133837",
  appId: "1:1040706133837:web:86f1fccf639a5dabcda104"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
