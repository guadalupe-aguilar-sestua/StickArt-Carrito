// =====================================================
// carrito.js
// Tabla del carrito: cantidades, eliminar productos,
// total a pagar y finalizar compra (guarda en el historial).
// =====================================================
import { obtenerCarrito, guardarCarrito, vercarrito, formatoPrecio, mostrarMensaje } from "./carrito-comun.js";

let totalapagar = 0;
let contadortotal = 0;

const cargar = () => {
  let productojson = obtenerCarrito();
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  totalapagar = 0;
  contadortotal = 0;

  if (productojson.length === 0) {
    lista.innerHTML = `<tr><td colspan="5" class="carrito-vacio">Tu carrito está vacío 🛒 <a href="productos.html">Ir a elegir stickers</a></td></tr>`;
  }

  for (let producto of productojson) {
    let parrafo = document.createElement("tr");
    parrafo.id = "fila-" + producto.id;
    parrafo.innerHTML = `
      <td data-titulo="Imagen"><img src="${producto.imagen}" alt="${producto.nombre}" width="64"></td>
      <td data-titulo="Producto">${producto.nombre}<br><small>$ ${formatoPrecio(producto.precioUnitario)} c/u</small></td>
      <td data-titulo="Cantidad">
        <div class="cantidad-carrito">
          <button type="button" data-accion="restar" data-id="${producto.id}" aria-label="Restar" ${producto.cantidad <= 1 ? "disabled" : ""}>−</button>
          <strong>${producto.cantidad}</strong>
          <button type="button" data-accion="sumar" data-id="${producto.id}" aria-label="Sumar" ${producto.cantidad >= producto.stock ? "disabled" : ""}>+</button>
        </div>
      </td>
      <td data-titulo="Precio">$ ${formatoPrecio(producto.precio)}</td>
      <td data-titulo="Editar"><button type="button" class="btneliminar" data-accion="eliminar" data-id="${producto.id}">Eliminar</button></td>
    `;
    contadortotal = contadortotal + producto.cantidad;
    totalapagar = totalapagar + producto.precio;
    lista.appendChild(parrafo);
  }

  document.getElementById("cantidadtotal").innerHTML = `${contadortotal} ${contadortotal === 1 ? "unidad" : "unidades"}`;
  document.getElementById("totalapagar").innerHTML = "Precio total: $ " + formatoPrecio(totalapagar);
  document.getElementById("finalizarcompra").disabled = productojson.length === 0;
  vercarrito();
};

// Suma o resta unidades desde la tabla
const cambiarCantidad = (idproducto, cambio) => {
  let carrito = obtenerCarrito();
  let producto = carrito.find(item => String(item.id) === String(idproducto));
  if (!producto) return;
  const nuevaCantidad = producto.cantidad + cambio;
  if (nuevaCantidad < 1) return;
  if (nuevaCantidad > producto.stock) {
    mostrarMensaje("No hay más unidades en stock", "error");
    return;
  }
  producto.cantidad = nuevaCantidad;
  producto.precio = producto.precioUnitario * nuevaCantidad;
  guardarCarrito(carrito);
  cargar();
};

// Elimina un producto del carrito (de la tabla Y del localStorage)
const eliminarProducto = (idproductoeliminar) => {
  const confirmar = confirm("Estás a punto de borrar un producto del carrito. ¿Continuar?");
  if (!confirmar) return;
  let carrito = obtenerCarrito().filter(producto => String(producto.id) !== String(idproductoeliminar));
  guardarCarrito(carrito);
  cargar();
  mostrarMensaje("Producto eliminado del carrito");
};

// Finaliza la compra: guarda en el historial, vacía el carrito y muestra el mensaje de éxito
const finalpago = () => {
  let carrito = obtenerCarrito();
  if (carrito.length === 0) {
    mostrarMensaje("Tu carrito está vacío", "error");
    return;
  }

  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  let compra = {
    numero: historial.length + 1,
    fecha: new Date().toLocaleString("es-AR"),
    productos: carrito,
    unidades: contadortotal,
    total: totalapagar
  };
  historial.push(compra);
  localStorage.setItem("historial", JSON.stringify(historial));

  guardarCarrito([]);
  cargar();

  // Mensaje de éxito de compra
  document.getElementById("numerocompra").innerHTML = `Pedido #${compra.numero} · ${compra.unidades} ${compra.unidades === 1 ? "sticker" : "stickers"}`;
  document.getElementById("totalcompra").innerHTML = `Total pagado: $ ${formatoPrecio(compra.total)}`;
  document.getElementById("modalexito").showModal();
};

// Un solo "escuchador" para todos los botones de la tabla
document.getElementById("lista").addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;
  const { id, accion } = boton.dataset;
  if (accion === "sumar") cambiarCantidad(id, 1);
  if (accion === "restar") cambiarCantidad(id, -1);
  if (accion === "eliminar") eliminarProducto(id);
});

let boton = document.getElementById("finalizarcompra");
boton.addEventListener("click", finalpago);

document.getElementById("cerrarmodal").addEventListener("click", () => {
  document.getElementById("modalexito").close();
});

cargar();
