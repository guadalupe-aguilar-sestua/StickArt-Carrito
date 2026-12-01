// =====================================================
// historial.js
// Muestra las compras finalizadas guardadas en localStorage.
// =====================================================
import { vercarrito, formatoPrecio } from "./carrito-comun.js";

const cargar = () => {
  const contenedor = document.getElementById("listahistorial");
  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  contenedor.innerHTML = "";

  if (historial.length === 0) {
    contenedor.innerHTML = `<p class="mensaje-carga">Todavía no hiciste ninguna compra. <a href="productos.html">Ver stickers</a></p>`;
    document.getElementById("borrarhistorial").style.display = "none";
    return;
  }

  // La compra más nueva primero
  for (let compra of [...historial].reverse()) {
    let tarjeta = document.createElement("article");
    tarjeta.className = "compra";
    tarjeta.innerHTML = `
      <header>
        <h3>Pedido #${compra.numero}</h3>
        <span>${compra.fecha}</span>
      </header>
      <ul>
        ${compra.productos.map(p => `
          <li>
            <img src="${p.imagen}" alt="${p.nombre}" width="44">
            <span>${p.cantidad} × ${p.nombre}</span>
            <strong>$ ${formatoPrecio(p.precio)}</strong>
          </li>`).join("")}
      </ul>
      <footer>
        <span>${compra.unidades} unidades</span>
        <strong>Total: $ ${formatoPrecio(compra.total)}</strong>
      </footer>
    `;
    contenedor.appendChild(tarjeta);
  }
};

document.getElementById("borrarhistorial").addEventListener("click", () => {
  if (confirm("¿Borrar todo el historial de compras?")) {
    localStorage.removeItem("historial");
    cargar();
  }
});

cargar();
vercarrito();
