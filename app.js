// 1. Declaraciones con const y let
const pedido = {
  cliente: "Valentina",
  bebida: "Latte de Vainilla",
  precioBase: 22
};

let propina = 3;

// 2. Destructuring de un objeto
const { cliente, bebida, precioBase } = pedido;

// 3. Al menos 2 arrow functions
const calcularTotal = (subtotal, extra) => subtotal + extra;
const crearEtiqueta = (nombreCliente, nombreBebida) =>
  `${nombreCliente} ordenó un(a) ${nombreBebida}`;

// 4. Spread para unir dos arrays
const extrasSalados = ["Croissant", "Empanada de queso"];
const extrasDulces = ["Cheesecake", "Galleta con chispas"];
const menuAcompanamientos = [...extrasSalados, ...extrasDulces];

// 5. Template literals y console.log
const totalPagar = calcularTotal(precioBase, propina);

console.log(`Detalle del pedido: ${crearEtiqueta(cliente, bebida)}.`);
console.log(`Precio base: Bs ${precioBase} | Propina: Bs ${propina} | Total: Bs ${totalPagar}`);
console.log(`Acompañamientos disponibles (${menuAcompanamientos.length}): ${menuAcompanamientos.join(", ")}`);
console.log("Array combinado:", menuAcompanamientos);