import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔧 Replace with your Firebase project's web config
const firebaseConfig = {
apiKey: "AIzaSyDBv9KqZjWxtQCjJ77yG6x8Glcg2HnM7Z0",
  authDomain: "study-dashboard-5419d.firebaseapp.com",
  
  projectId: "study-dashboard-5419d",
  storageBucket: "study-dashboard-5419d.firebasestorage.app",
  messagingSenderId: "34593722419",
  appId: "1:34593722419:web:9be47353044e409d571346"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
