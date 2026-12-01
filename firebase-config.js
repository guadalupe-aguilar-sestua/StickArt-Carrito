// Conexión con Firebase (proyecto stickart-21ec3).
// Esta configuración es pública: la seguridad la dan las reglas de Firestore.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZEthZEdiflaF3vdtQ0xdWO4EX4t0kzo0",
  authDomain: "stickart-21ec3.firebaseapp.com",
  projectId: "stickart-21ec3",
  storageBucket: "stickart-21ec3.firebasestorage.app",
  messagingSenderId: "822063362558",
  appId: "1:822063362558:web:f6151bc7e86cccc53d10af",
  measurementId: "G-M5JRGDRM6G"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
