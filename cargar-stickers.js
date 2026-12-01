// =====================================================
// cargar-stickers.js
// Página de ayuda (se usa UNA sola vez): reemplaza los
// productos de Firebase por el catálogo de stickers.
// Necesita haber iniciado sesión con Google y las reglas
// de Firestore que están en el archivo firestore.rules
// =====================================================
import { db, auth, provider } from "./firebase-config.js";
import { collection, getDocs, writeBatch, doc } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { onAuthStateChanged, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import "./carrito-comun.js";

const stickers = [
  { id: "1", nombre: "Sticker gatito", precio: 1500, stock: 40, imagen: "img/sticker-gatito.jpg",
    descripcion: "Un michi naranja re tierno para tu notebook, termo o celular. Vinilo resistente al agua, 7 cm." },
  { id: "2", nombre: "Sticker perrito", precio: 1500, stock: 35, imagen: "img/sticker-perrito.jpg",
    descripcion: "El perrito más simpático de la tienda. Vinilo mate con borde blanco troquelado, 7 cm." },
  { id: "3", nombre: "Sticker nube", precio: 1200, stock: 50, imagen: "img/sticker-nube.jpg",
    descripcion: "Una nube sonriente para días tranquilos. Ideal para agendas y cuadernos, 6 cm." },
  { id: "4", nombre: "Vinilo transparente", precio: 2200, stock: 25, imagen: "img/vinilo-transparente.jpg",
    descripcion: "Arcoíris con margaritas sobre vinilo transparente: se ve el color de la superficie. 9 cm." },
  { id: "5", nombre: "Vinilo común", precio: 1800, stock: 30, imagen: "img/vinilo-comun.jpg",
    descripcion: "Frutilla feliz en vinilo común mate, colores intensos y apto lavavajillas. 7 cm." },
  { id: "6", nombre: "Sticker tornasolado", precio: 2500, stock: 20, imagen: "img/sticker-tornasolado.jpg",
    descripcion: "Estrella holográfica que cambia de color con la luz. Brilla en cualquier superficie. 7 cm." },
  { id: "7", nombre: "Sticker transparente", precio: 1900, stock: 30, imagen: "img/sticker-transparente.jpg",
    descripcion: "Mariposa lila sobre film transparente, delicada y elegante. Perfecta para vidrios. 8 cm." }
];

const estado = document.getElementById("estado");
const botonIngresar = document.getElementById("btningresar");
const botonCargar = document.getElementById("btncargar");

// Muestra la lista que se va a cargar
document.getElementById("vistaprevia").innerHTML = stickers
  .map(s => `<li><img src="${s.imagen}" alt="" width="40"> ${s.id}. ${s.nombre} — $ ${s.precio} (stock ${s.stock})</li>`)
  .join("");

onAuthStateChanged(auth, (user) => {
  botonIngresar.style.display = user ? "none" : "block";
  botonCargar.disabled = !user;
  estado.textContent = user ? `Sesión iniciada como ${user.email}` : "Primero ingresá con Google.";
});

botonIngresar.addEventListener("click", () => signInWithPopup(auth, provider).catch(e => {
  estado.textContent = "No se pudo iniciar sesión: " + e.message;
}));

botonCargar.addEventListener("click", async () => {
  if (!confirm("Se van a BORRAR los productos actuales de Firebase y se cargarán los 7 stickers. ¿Seguir?")) return;
  botonCargar.disabled = true;
  estado.textContent = "Cargando...";
  try {
    const lote = writeBatch(db);
    const actuales = await getDocs(collection(db, "productos"));
    actuales.forEach(d => lote.delete(d.ref));
    stickers.forEach(({ id, ...datos }) => lote.set(doc(db, "productos", id), datos));
    await lote.commit();
    estado.textContent = "¡Listo! Los 7 stickers ya están en Firebase. Abrí la página Productos para verlos.";
  } catch (error) {
    console.error(error);
    estado.textContent = error.code === "permission-denied"
      ? "Firebase no dio permiso para escribir. Pegá las reglas de firestore.rules en Firebase → Firestore → Reglas y volvé a intentar."
      : "Error: " + error.message;
    botonCargar.disabled = false;
  }
});
