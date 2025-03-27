import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCg4e_gwf_UY5gofVrQydJoAXOkVtxb_6E",
  authDomain: "furniture-4ca63.firebaseapp.com",
  projectId: "furniture-4ca63",
  storageBucket: "furniture-4ca63.appspot.com",
  messagingSenderId: "789761944620",
  appId: "1:789761944620:web:05da98209e654ec27af589"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
const storage=getStorage(app)   // for ADMIN category image, product image we will be using storage
export { app, firestore, storage };