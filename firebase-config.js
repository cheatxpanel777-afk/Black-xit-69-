// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDxx50T7wGoV4WIHgv5j_Edtdp3EoQN6zI",
  authDomain: "black-xit-d49a5.firebaseapp.com",
  databaseURL: "https://black-xit-d49a5-default-rtdb.firebaseio.com",
  projectId: "black-xit-d49a5",
  storageBucket: "black-xit-d49a5.firebasestorage.app",
  messagingSenderId: "486502628939",
  appId: "1:486502628939:web:53ac4e9012d460770517ce",
  measurementId: "G-LK7YSNDLZ9"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };