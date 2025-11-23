
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// !!! IMPORTANT: REPLACE THESE WITH YOUR FIREBASE PROJECT CONFIGURATION !!!
// You get these from https://console.firebase.google.com/
const firebaseConfig = {
  apiKey: (import.meta as any).env?.VITE_FIREBASE_API_KEY || "REPLACE_WITH_YOUR_API_KEY",
  authDomain: (import.meta as any).env?.VITE_FIREBASE_AUTH_DOMAIN || "REPLACE_WITH_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: (import.meta as any).env?.VITE_FIREBASE_PROJECT_ID || "REPLACE_WITH_YOUR_PROJECT_ID",
  storageBucket: (import.meta as any).env?.VITE_FIREBASE_STORAGE_BUCKET || "REPLACE_WITH_YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: (import.meta as any).env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "REPLACE_WITH_YOUR_SENDER_ID",
  appId: (import.meta as any).env?.VITE_FIREBASE_APP_ID || "REPLACE_WITH_YOUR_APP_ID"
};

// Simple check to see if the user has replaced the placeholders
export const isFirebaseConfigured = !firebaseConfig.projectId.includes("REPLACE_WITH_YOUR_PROJECT_ID");

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
