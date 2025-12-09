/**
 * Firebase Configuration Module
 * - Initializes Firebase app with environment variables
 * - Exports Firebase Authentication instance
 * - Exports Firestore Database instance
 * - Centralizes Firebase service configuration for the application
 * - Uses Vite environment variables for secure credential management
 * @module firebase-config
 * @author Christopher Thomson
 * @version 1.0.0
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// import { getStorage } from 'firebase/storage';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// initialize FireBase
const app = initializeApp(firebaseConfig);

// initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
// not yet used (pricing issues)
// export const storage = getStorage(app);

