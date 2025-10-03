import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // responsible for storing user authentication info , like when he login with google whtaerverdata from google it'll store in this getauth
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBTzuGsyDF1iW3ZoluF1-XOb5C8H9y1tzY",
  authDomain: "dev-portfolio-b681a.firebaseapp.com",
  projectId: "dev-portfolio-b681a",
  storageBucket: "dev-portfolio-b681a.appspot.com",
  messagingSenderId: "921741716565",
  appId: "1:921741716565:web:877d0c4ba5d1ec9f3838dc"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;