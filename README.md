# Descarrilando ✦ Tienda de stickers

Carrito de compras hecho con **HTML, CSS y JavaScript puro**. Los productos (stickers) se cargan desde **Firebase Firestore**, el carrito se guarda en **localStorage** y el sitio se publica en **Vercel**.

## Funcionalidades

- Catálogo de stickers cargado desde Firebase (colección `productos`).
- **Ver detalle** de cada producto (se guarda en localStorage y se abre `detalle.html`).
- Elegir cantidad con `+` / `−` sin pasar el stock.
- **Agregar al carrito** (si el producto ya estaba, suma la cantidad).
- **Ícono del carrito con notificación** de unidades en todas las páginas.
- Tabla del carrito: cambiar cantidades, **eliminar productos** y **calcular el total**.
- **Persistencia en localStorage** (el carrito no se pierde al recargar).
- **Finalizar compra** con mensaje de éxito y número de pedido.
- **Historial de compras** (`historial.html`).
- Ingreso con Google (Firebase Authentication).
- Extra: creador de stickers con Canvas que se descarga en PNG.

## Tecnologías

- HTML5 semántico
- CSS3 propio (Grid, Flexbox, diseño adaptable a celular)
- JavaScript (módulos ES, manejo del DOM, eventos, localStorage)
- Firebase Firestore y Firebase Authentication (SDK 10 por CDN)
- Git + GitHub y Vercel

## Estructura

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` / `productos.html` + `cargarproductos.js` | Traen los productos de Firebase y los dibujan |
| `detalle.html` + `detalle.js` | Detalle, contador y "Agregar al carrito" |
| `carrito.html` + `carrito.js` | Tabla, eliminar, total y finalizar compra |
| `historial.html` + `historial.js` | Compras finalizadas |
| `carrito-comun.js` | Funciones compartidas (leer/guardar carrito, notificación del ícono) |
| `firebase-config.js` | Conexión con Firebase |
| `ingresar.html` + `login.js` | Ingreso con Google |
| `crear-stickers.html` + `crear-stickers.js` | Creador de stickers |
| `cargar-stickers.html` + `cargar-stickers.js` | Carga (una sola vez) los 7 stickers en Firebase |
| `firestore.rules` | Reglas de seguridad sugeridas para Firestore |
| `img/` | Fotos de los productos |

## Cómo probarlo

1. Descargar o clonar el repositorio.
2. Abrir la carpeta en VS Code y usar **Live Server** (no abrir el HTML con doble clic: los módulos de JavaScript necesitan un servidor).
3. Entrar a Productos → Ver detalle → Agregar al carrito → Finalizar compra → Mis compras.

## Conectar Firebase (paso a paso)

1. En [console.firebase.google.com](https://console.firebase.google.com) abrir el proyecto `stickart-21ec3`.
2. **Authentication → Método de acceso**: activar **Google**.
3. **Authentication → Configuración → Dominios autorizados**: agregar el dominio de Vercel (ej. `descarrilando.vercel.app`).
4. **Firestore → Reglas**: pegar el contenido de `firestore.rules` y tocar **Publicar**.
5. Abrir `cargar-stickers.html` en el sitio, ingresar con Google y tocar **Cargar stickers en Firebase**. Esto reemplaza los productos viejos por los 7 stickers.

Cada documento de `productos` tiene: `nombre`, `descripcion`, `precio` (número), `stock` (número) e `imagen` (ej. `img/sticker-gatito.jpg`).

> La configuración de `firebase-config.js` **sí se sube a GitHub**: Vercel la necesita para que la página funcione. Esa clave web de Firebase es pública; la seguridad la dan las reglas de Firestore.

## Publicar en Vercel

1. Subir el proyecto a GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → elegir el repositorio.
3. Framework: **Other**. No hace falta comando de build. Tocar **Deploy**.
4. Agregar el dominio que da Vercel en los dominios autorizados de Firebase (paso 3 de arriba).

## Buenas prácticas de Git

```bash
git add .
git commit -m "feat: carga de productos desde Firebase"
git push
```

Hacer commits chicos y con mensajes claros (`feat:`, `fix:`, `style:`, `docs:`), uno por cada parte del trabajo.
