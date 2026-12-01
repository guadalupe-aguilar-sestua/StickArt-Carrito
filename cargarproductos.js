// =====================================================
// cargarproductos.js
// 1) Trae los productos desde Firebase (colección "productos").
// 2) Los dibuja en pantalla (manejo del DOM).
// 3) "Ver detalle" guarda el producto en localStorage y abre detalle.html.
// =====================================================
import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { vercarrito, formatoPrecio } from "./carrito-comun.js";

let productos = [];

const cargar = async () => {
  const contenedor = document.getElementById("boxproductos");
  if (!contenedor) return;

  // En el inicio mostramos solo algunos (data-limite="4")
  const limite = Number(contenedor.dataset.limite || 0);
  contenedor.innerHTML = "<p class='mensaje-carga'>Cargando stickers desde Firebase...</p>";

  try {
    const snapshot = await getDocs(collection(db, "productos"));
    productos = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    // Ordenamos por id (1, 2, 3...)
    productos.sort((a, b) => String(a.id).localeCompare(String(b.id), "es", { numeric: true }));

    contenedor.innerHTML = "";
    if (productos.length === 0) {
      contenedor.innerHTML = "<p class='mensaje-carga'>Todavía no hay stickers cargados en Firebase.</p>";
      return;
    }

    const lista = limite > 0 ? productos.slice(0, limite) : productos;

    for (let producto of lista) {
      const stock = Number(producto.stock || 0);
      let tarjeta = document.createElement("article");
      tarjeta.className = "boxproducto";
      tarjeta.innerHTML = `
        <div class="foto">
          <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
        </div>
        <h2 class="nombre">${producto.nombre}</h2>
        <p class="detalle">${producto.descripcion}</p>
        <div class="fila-precio">
          <h3 class="precio">$ ${formatoPrecio(producto.precio)}</h3>
          <p class="stock">${stock > 0 ? `Stock: ${stock}` : "Sin stock"}</p>
        </div>
        <button class="btndetalle" type="button">Ver detalle</button>
      `;
      // Si la imagen no existe, mostramos un sticker de relleno
      tarjeta.querySelector("img").addEventListener("error", (e) => {
        e.target.parentNode.classList.add("sin-foto");
        e.target.remove();
      });
      tarjeta.querySelector(".btndetalle").addEventListener("click", () => {
        verdetalle(producto.id);
      });
      contenedor.appendChild(tarjeta);
    }
  } catch (error) {
    console.error("Error al cargar los productos desde Firebase:", error);
    contenedor.innerHTML = "<p class='mensaje-carga'>No se pudieron cargar los productos. Revisá la conexión con Firebase.</p>";
  }
};

// Guarda el producto elegido y abre la página de detalle
const verdetalle = (idproducto) => {
  const buscarProducto = productos.find(producto => producto.id === idproducto);
  if (!buscarProducto) return;
  let productojson = JSON.stringify(buscarProducto);
  localStorage.setItem("producto", productojson);
  window.location.href = "detalle.html";
};

cargar();
vercarrito();
