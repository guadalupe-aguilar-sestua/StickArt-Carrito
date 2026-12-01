// =====================================================
// carrito-comun.js
// Funciones que usan TODAS las páginas:
// leer y guardar el carrito en localStorage y
// mostrar la notificación (cantidad) en el ícono del carrito.
// =====================================================

// Lee el carrito guardado. Si no hay nada (o está roto) devuelve [].
export const obtenerCarrito = () => {
  try {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    console.error("No se pudo leer el carrito:", error);
    return [];
  }
};

// Guarda el carrito y actualiza el ícono.
export const guardarCarrito = (carrito) => {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  vercarrito();
};

// Muestra la cantidad de unidades en el ícono del carrito (notificación).
export const vercarrito = () => {
  const carrito = obtenerCarrito();
  const contadortotal = carrito.reduce((total, producto) => total + Number(producto.cantidad || 0), 0);
  localStorage.setItem("contadorcarrito", contadortotal);

  const contador = document.getElementById("contadorcarrito");
  if (contador) {
    contador.innerHTML = contadortotal;
    contador.style.display = contadortotal > 0 ? "flex" : "none";
    // pequeña animación cada vez que cambia
    contador.classList.remove("pop");
    void contador.offsetWidth;
    contador.classList.add("pop");
  }
};

// Formato de precio argentino: 1500 -> "1.500"
export const formatoPrecio = (valor) => Number(valor || 0).toLocaleString("es-AR");

// Mensaje flotante (en lugar de alert) para avisos cortos.
export const mostrarMensaje = (texto, tipo = "info") => {
  let caja = document.getElementById("mensajes");
  if (!caja) {
    caja = document.createElement("div");
    caja.id = "mensajes";
    document.body.appendChild(caja);
  }
  const aviso = document.createElement("p");
  aviso.className = `aviso aviso-${tipo}`;
  aviso.textContent = texto;
  caja.appendChild(aviso);
  setTimeout(() => aviso.remove(), 3200);
};

// Marca en el menú la página en la que estamos.
const marcarMenu = () => {
  const pagina = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach((enlace) => {
    if (enlace.getAttribute("href") === pagina) enlace.classList.add("activo");
  });
};

// Botón hamburguesa para celulares.
const menuCelular = () => {
  const boton = document.getElementById("btnmenu");
  const menu = document.querySelector(".menu");
  if (boton && menu) boton.addEventListener("click", () => menu.classList.toggle("abierto"));
};

vercarrito();
marcarMenu();
menuCelular();
