
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDVAI5M3hxQUZxKHUyfQBbv8Fhnm0i7YW4",
  authDomain: "orbit-9c77e.firebaseapp.com",
  databaseURL: "https://orbit-9c77e-default-rtdb.firebaseio.com",
  projectId: "orbit-9c77e",
  storageBucket: "orbit-9c77e.firebasestorage.app",
  messagingSenderId: "316541113593",
  appId: "1:316541113593:web:411c0cbfd953605175fe28"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);
export const storage = getStorage(app);

export default app;
