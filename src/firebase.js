import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC3WYuEcy3Laqi5WRnr01N_ZYTK1gBP1vM",
  authDomain: "socialmediaproject-3c273.firebaseapp.com",
  projectId: "socialmediaproject-3c273",
  storageBucket: "socialmediaproject-3c273.firebasestorage.app",
  messagingSenderId: "62159525110",
  appId: "1:62159525110:web:f35bde4b55dbabbe1f08d7",
  measurementId: "G-654CDYVKWL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();