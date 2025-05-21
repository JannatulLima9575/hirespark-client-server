import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import { auth } from '..';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdYgbeZXQwi6kEstn2i00tcrM_pWAVmu4",
  authDomain: "hirespark-server-app.firebaseapp.com",
  projectId: "hirespark-server-app",
  storageBucket: "hirespark-server-app.firebasestorage.app",
  messagingSenderId: "384537421864",
  appId: "1:384537421864:web:d17f599f4d8a5f39cd6d1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);