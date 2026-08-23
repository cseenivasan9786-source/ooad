import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfigJson from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey || "AIzaSyAVbarYowanU0J4Psy0Vwu32uAmq2UvHrI",
  authDomain: firebaseConfigJson.authDomain || "gen-lang-client-0160145688.firebaseapp.com",
  projectId: firebaseConfigJson.projectId || "gen-lang-client-0160145688",
  storageBucket: firebaseConfigJson.storageBucket || "gen-lang-client-0160145688.firebasestorage.app",
  messagingSenderId: firebaseConfigJson.messagingSenderId || "312946277157",
  appId: firebaseConfigJson.appId || "1:312946277157:web:8d4924073b95014fe9b8cc",
  firestoreDatabaseId: firebaseConfigJson.firestoreDatabaseId || "ai-studio-d4aafd52-8c01-417c-a3bc-a77e05f1d71f"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = firebaseConfig.firestoreDatabaseId 
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);
export const storage = getStorage(app);

export default app;
