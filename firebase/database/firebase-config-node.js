/**
 * Firebase Configuration for Node.js (Seeding Scripts)
 * 
 * This config file is used by server-side script seedData.js
 * It reads from the same environment variables as the frontend config.
 * 
 * @author Christopher Thomson
 */

export const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};
