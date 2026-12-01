// =====================================================
// login.js — Ingreso con Google usando Firebase Authentication
// =====================================================
import "./carrito-comun.js";
import { auth, provider } from "./firebase-config.js";
import { onAuthStateChanged, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import { mostrarMensaje } from "./carrito-comun.js";

const usuarioElemento = document.getElementById("usuario");
const botonLogin = document.getElementById("btnLogin");
const botonLogout = document.getElementById("btnLogout");

const actualizarUsuario = (user) => {
  if (user) {
    usuarioElemento.textContent = `Hola, ${user.displayName || user.email} 👋`;
    botonLogout.style.display = "block";
    botonLogin.style.display = "none";
  } else {
    usuarioElemento.textContent = "No iniciaste sesión";
    botonLogout.style.display = "none";
    botonLogin.style.display = "block";
  }
};

botonLogin.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error("Error en el inicio de sesión:", error);
    mostrarMensaje("No se pudo iniciar sesión con Google", "error");
  }
});

botonLogout.addEventListener("click", async () => {
  await signOut(auth);
});

onAuthStateChanged(auth, actualizarUsuario);
