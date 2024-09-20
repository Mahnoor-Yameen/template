import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDmlM1jCMphQ2WK-Yl652KOymIYE8eVXzM",
  authDomain: "goldhair2-7a5ce.firebaseapp.com",
  projectId: "goldhair2-7a5ce",
  storageBucket: "goldhair2-7a5ce.appspot.com",
  messagingSenderId: "887956572087",
  appId: "1:887956572087:web:01eef6afe8b374c3828a32"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
export { app, firestore };