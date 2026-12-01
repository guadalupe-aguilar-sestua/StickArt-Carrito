// =====================================================
// detalle.js
// Muestra el producto guardado en localStorage,
// permite elegir la cantidad (+ / -) respetando el stock
// y lo agrega al carrito.
// =====================================================
import { obtenerCarrito, guardarCarrito, vercarrito, formatoPrecio, mostrarMensaje } from "./carrito-comun.js";

let producto = localStorage.getItem("producto");
let productojson = JSON.parse(producto);
let contar = 1;

const cargar = () => {
  const contenedor = document.getElementById("boxproductos");
  if (!productojson) {
    contenedor.innerHTML = `<p class="mensaje-carga">No elegiste ningún sticker. <a href="productos.html">Ver productos</a></p>`;
    return;
  }

  const stock = Number(productojson.stock || 0);
  let parrafo = document.createElement("article");
  parrafo.className = "boxdetalle";
  parrafo.innerHTML = `
    <div class="foto foto-grande">
      <img src="${productojson.imagen}" alt="${productojson.nombre}">
    </div>
    <div class="info-detalle">
      <a href="productos.html" class="volver">← Volver a productos</a>
      <h2 class="nombre">${productojson.nombre}</h2>
      <p class="detalle">${productojson.descripcion}</p>
      <h3 class="precio">$ ${formatoPrecio(productojson.precio)} <small>c/u</small></h3>
      <p class="stock">${stock > 0 ? `Stock disponible: ${stock}` : "Sin stock"}</p>
      <div id="boxcontador">
        <button id="btnrestar" type="button" aria-label="Restar">−</button>
        <p id="contador">${contar}</p>
        <button id="btnsumar" type="button" aria-label="Sumar">+</button>
      </div>
      <p id="subtotal">Subtotal: $ ${formatoPrecio(productojson.precio * contar)}</p>
      <button id="btnagregar" type="button" ${stock < 1 ? "disabled" : ""}>Agregar al carrito</button>
    </div>
  `;
  parrafo.querySelector("img").addEventListener("error", (e) => {
    e.target.parentNode.classList.add("sin-foto");
    e.target.remove();
  });
  contenedor.appendChild(parrafo);

  // En los módulos no funciona onclick="..." en el HTML, por eso usamos addEventListener
  document.getElementById("btnrestar").addEventListener("click", restar);
  document.getElementById("btnsumar").addEventListener("click", sumar);
  document.getElementById("btnagregar").addEventListener("click", agregar);
};

// Cuántas unidades de este producto ya hay en el carrito
const cantidadEnCarrito = () => {
  const existente = obtenerCarrito().find(item => String(item.id) === String(productojson.id));
  return existente ? Number(existente.cantidad) : 0;
};

const mostrarContador = () => {
  document.getElementById("contador").innerHTML = contar;
  document.getElementById("subtotal").innerHTML = `Subtotal: $ ${formatoPrecio(productojson.precio * contar)}`;
};

const restar = () => {
  if (contar > 1) {
    contar = contar - 1;
    mostrarContador();
  }
};

const sumar = () => {
  if (contar + cantidadEnCarrito() < Number(productojson.stock)) {
    contar = contar + 1;
    mostrarContador();
  } else {
    mostrarMensaje("Stock máximo alcanzado", "error");
  }
};

const agregar = () => {
  if (contar == 0) {
    mostrarMensaje("Ingresá la cantidad de productos", "error");
    return;
  }

  let carrito = obtenerCarrito();
  const existente = carrito.find(item => String(item.id) === String(productojson.id));
  const precioUnitario = Number(productojson.precio);

  if (existente) {
    // Si ya estaba en el carrito, sumamos la cantidad (sin pasar el stock)
    const nuevaCantidad = existente.cantidad + contar;
    if (nuevaCantidad > Number(productojson.stock)) {
      mostrarMensaje("No hay stock suficiente para esa cantidad", "error");
      return;
    }
    existente.cantidad = nuevaCantidad;
    existente.precio = precioUnitario * nuevaCantidad;
  } else {
    let productonuevo = {
      id: productojson.id,
      imagen: productojson.imagen,
      nombre: productojson.nombre,
      cantidad: contar,
      precioUnitario: precioUnitario,
      precio: precioUnitario * contar,
      stock: Number(productojson.stock)
    };
    carrito.push(productonuevo);
  }

  guardarCarrito(carrito);
  window.location.href = "carrito.html";
};

cargar();
vercarrito();
