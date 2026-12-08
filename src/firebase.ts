// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDpOTWuxd0MDHUcMTNOLLzWZ6A06Yc_704",
  authDomain: "money-tracker-87928.firebaseapp.com",
  projectId: "money-tracker-87928",
  storageBucket: "money-tracker-87928.firebasestorage.app",
  messagingSenderId: "376890477102",
  appId: "1:376890477102:web:482c59936ef709c6fb2dbf",
  measurementId: "G-2LHXLPP1VP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);