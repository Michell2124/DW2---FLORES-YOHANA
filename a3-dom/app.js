// ============================================================================
// 1. ARRAY DE 8 OBJETOS DE CAFETERIA BLUE HOUR (Actividad 02)
// ============================================================================
let productosBlueHour = [
  { id: 1, nombre: "Blue Hour Latte", categoria: "Café Especial", precio: 28, disponible: true, tamano: "Mediano" },
  { id: 2, nombre: "Espresso Doble", categoria: "Café Caliente", precio: 18, disponible: true, tamano: "Pequeño" },
  { id: 3, nombre: "Cold Brew Clásico", categoria: "Café Frío", precio: 25, disponible: true, tamano: "Grande" },
  { id: 4, nombre: "Matcha Latte", categoria: "Té e Infusiones", precio: 30, disponible: false, tamano: "Mediano" },
  { id: 5, nombre: "Croissant de Mantequilla", categoria: "Pastelería", precio: 22, disponible: true, tamano: "Personal" },
  { id: 6, nombre: "Cheesecake de Arándanos", categoria: "Postres", precio: 32, disponible: true, tamano: "Porción" },
  { id: 7, nombre: "Mocha Oscuro", categoria: "Café Caliente", precio: 29, disponible: false, tamano: "Mediano" },
  { id: 8, nombre: "Tostada de Palta y Huevo", categoria: "Brunch", precio: 35, disponible: true, tamano: "Plato" }
];

// Referencias del DOM
const contenedorMenu = document.getElementById("menu-blue-hour");
const buscadorMenu = document.getElementById("buscador-menu");
const formProducto = document.getElementById("form-producto");
const inputNombre = document.getElementById("input-nombre");
const inputCategoria = document.getElementById("input-categoria");
const inputPrecio = document.getElementById("input-precio");
const inputTamano = document.getElementById("input-tamano");
const inputDisponible = document.getElementById("input-disponible");
const mensajeError = document.getElementById("mensaje-error");

// ============================================================================
// 1. RENDERIZAR TARJETAS CON JAVASCRIPT
// ============================================================================
function renderizarTarjetas(listaProductos) {
  contenedorMenu.innerHTML = "";

  if (listaProductos.length === 0) {
    contenedorMenu.innerHTML = "<p>No se encontraron productos con ese criterio.</p>";
    return;
  }

  listaProductos.forEach((item) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card";
    tarjeta.innerHTML = `
      <span class="badge">${item.categoria}</span>
      <h3>${item.nombre}</h3>
      <p><strong>Tamaño:</strong> ${item.tamano}</p>
      <p><strong>Precio:</strong> Bs. ${item.precio}</p>
      <p><strong>Estado:</strong> ${item.disponible ? "Disponible" : "Agotado hoy"}</p>
    `;
    contenedorMenu.appendChild(tarjeta);
  });
}

// ============================================================================
// 2. BUSCADOR EN TIEMPO REAL CON EVENTO "input"
// ============================================================================
function obtenerProductosFiltrados() {
  const termino = buscadorMenu.value.trim().toLowerCase();

  if (!termino) {
    return productosBlueHour;
  }

  return productosBlueHour.filter((item) =>
    item.nombre.toLowerCase().includes(termino) ||
    item.categoria.toLowerCase().includes(termino) ||
    item.tamano.toLowerCase().includes(termino)
  );
}

buscadorMenu.addEventListener("input", () => {
  renderizarTarjetas(obtenerProductosFiltrados());
});

// ============================================================================
// 3. FORMULARIO CON VALIDACIÓN Y AGREGADO SIN RECARGAR
// ============================================================================
function mostrarError(texto) {
  mensajeError.textContent = texto;
  mensajeError.classList.add("visible");
}

function limpiarError() {
  mensajeError.textContent = "";
  mensajeError.classList.remove("visible");
}

formProducto.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = inputNombre.value.trim();
  const categoria = inputCategoria.value.trim();
  const precioTexto = inputPrecio.value.trim();
  const tamano = inputTamano.value.trim();
  const precio = Number(precioTexto);

  if (!nombre || !categoria || !precioTexto || !tamano) {
    mostrarError("Completa todos los campos obligatorios (nombre, categoría, precio y tamaño).");
    return;
  }

  if (Number.isNaN(precio) || precio <= 0) {
    mostrarError("Ingresa un precio válido mayor a 0.");
    return;
  }

  limpiarError();

  const nuevoProducto = {
    id: productosBlueHour.length > 0
      ? Math.max(...productosBlueHour.map((p) => p.id)) + 1
      : 1,
    nombre,
    categoria,
    precio,
    disponible: inputDisponible.checked,
    tamano
  };

  productosBlueHour.push(nuevoProducto);
  renderizarTarjetas(obtenerProductosFiltrados());

  formProducto.reset();
  inputDisponible.checked = true;
  inputNombre.focus();
});

// Renderizado inicial al cargar la página
renderizarTarjetas(productosBlueHour);