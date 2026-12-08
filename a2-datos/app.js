// ============================================================================
// 1. ARRAY DE 8 OBJETOS DE CAFETERIA BLUE HOUR (con 6 propiedades cada uno)
// ============================================================================
const productosBlueHour = [
  { id: 1, nombre: "Blue Hour Latte", categoria: "Café Especial", precio: 28, disponible: true, tamano: "Mediano" },
  { id: 2, nombre: "Espresso Doble", categoria: "Café Caliente", precio: 18, disponible: true, tamano: "Pequeño" },
  { id: 3, nombre: "Cold Brew Clásico", categoria: "Café Frío", precio: 25, disponible: true, tamano: "Grande" },
  { id: 4, nombre: "Matcha Latte", categoria: "Té e Infusiones", precio: 30, disponible: false, tamano: "Mediano" },
  { id: 5, nombre: "Croissant de Mantequilla", categoria: "Pastelería", precio: 22, disponible: true, tamano: "Personal" },
  { id: 6, nombre: "Cheesecake de Arándanos", categoria: "Postres", precio: 32, disponible: true, tamano: "Porción" },
  { id: 7, nombre: "Mocha Oscuro", categoria: "Café Caliente", precio: 29, disponible: false, tamano: "Mediano" },
  { id: 8, nombre: "Tostada de Palta y Huevo", categoria: "Brunch", precio: 35, disponible: true, tamano: "Plato" }
];

// ============================================================================
// 2. GUARDAR EN localStorage CON JSON.stringify Y LEER CON JSON.parse
// ============================================================================
const CLAVE_STORAGE = "blue_hour_menu_a2";

const menuEnJSON = JSON.stringify(productosBlueHour);
localStorage.setItem(CLAVE_STORAGE, menuEnJSON);

const menuRecuperado = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];

console.log("JSON guardado en localStorage:", menuEnJSON);
console.log("Array recuperado con JSON.parse:", menuRecuperado);

// ============================================================================
// 3. USAR filter, map Y reduce
// ============================================================================
const productosDisponibles = menuRecuperado.filter((item) => item.disponible === true);
const menuTransformado = productosDisponibles.map((item) => `${item.nombre} (Bs. ${item.precio})`);
const totalMenu = menuRecuperado.reduce((acumulador, item) => acumulador + item.precio, 0);
const promedioMenu = menuRecuperado.length > 0
  ? (totalMenu / menuRecuperado.length).toFixed(2)
  : "0.00";

console.log("filter (disponibles):", productosDisponibles);
console.log("map (formateados):", menuTransformado);
console.log("reduce (total y promedio):", { total: totalMenu, promedio: promedioMenu });

// ============================================================================
// 4. RENDERIZADO DEL MENÚ EN EL HTML
// ============================================================================
const contenedorMenu = document.getElementById("menu-blue-hour");

menuRecuperado.forEach((item) => {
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