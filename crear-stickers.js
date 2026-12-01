import "./carrito-comun.js";

const canvas = document.getElementById("canvasSticker");
const ctx = canvas.getContext("2d");

const tipoSticker = document.getElementById("tipoSticker");
const textoSticker = document.getElementById("textoSticker");
const colorTexto = document.getElementById("colorTexto");
const estiloSticker = document.getElementById("estiloSticker");
const botonesColor = document.querySelectorAll(".color-option");

let colorFondo = "#fff0f3";

const dibujarSticker = () => {
  const emoji = tipoSticker.value;
  const texto = textoSticker.value.trim();
  const estilo = estiloSticker.value;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Fondo transparente alrededor del sticker.
  ctx.save();
  ctx.shadowColor = "rgba(37, 34, 56, 0.18)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = colorFondo;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 18;

  if (estilo === "circular") {
    ctx.beginPath();
    ctx.arc(300, 300, 225, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (estilo === "cuadrado") {
    ctx.beginPath();
    ctx.roundRect(75, 75, 450, 450, 28);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(65, 95, 470, 410, 100);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "190px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
  ctx.fillText(emoji, 300, texto ? 255 : 300);

  if (texto) {
    ctx.fillStyle = colorTexto.value;
    ctx.font = "bold 42px Arial, sans-serif";
    ctx.fillText(texto, 300, 430, 420);
  }

  // Borde decorativo fino.
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 5;
  if (estilo === "circular") {
    ctx.beginPath();
    ctx.arc(300, 300, 205, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(88, 108, 424, 384, estilo === "cuadrado" ? 20 : 82);
    ctx.stroke();
  }
};

botonesColor.forEach((boton) => {
  boton.addEventListener("click", () => {
    colorFondo = boton.dataset.color;
    botonesColor.forEach((item) => item.classList.remove("selected"));
    boton.classList.add("selected");
    dibujarSticker();
  });
});

document.getElementById("actualizarSticker").addEventListener("click", dibujarSticker);

[tipoSticker, textoSticker, colorTexto, estiloSticker].forEach((control) => {
  control.addEventListener("input", dibujarSticker);
  control.addEventListener("change", dibujarSticker);
});

document.getElementById("descargarSticker").addEventListener("click", () => {
  dibujarSticker();
  const enlace = document.createElement("a");
  enlace.download = "mi-sticker-descarrilando.png";
  enlace.href = canvas.toDataURL("image/png");
  enlace.click();
});

dibujarSticker();
