// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASEKEY,
  authDomain: "inha-6bb00.firebaseapp.com",
  projectId: "inha-6bb00",
  storageBucket: "inha-6bb00.firebasestorage.app",
  messagingSenderId: "242076923710",
  appId: "1:242076923710:web:8a065034b715eabe801e6f",
  measurementId: "G-1216J4KSQ8",
  databaseURL: "https://inha-6bb00-default-rtdb.asia-southeast1.firebasedatabase.app"
  
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);