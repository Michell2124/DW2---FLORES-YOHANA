# Actividad 01 · JavaScript moderno ES6+

**Estudiante:** Flores Yohana

## Checklist
- [x] Repositorio público dw2-apellido-nombre
- [x] const / let
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## Código principal
js

// 1. Declaraciones con const y let
const pedido = {
  cliente: Valentina,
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

console.log(Detalle del pedido: ${crearEtiqueta(cliente, bebida)}.);
console.log(`Precio base: Bs ${precioBase} | Propina: Bs ${propina} | Total: Bs ${totalPagar}`);
console.log(`Acompañamientos disponibles (${menuAcompanamientos.length}): ${menuAcompanamientos.join(", ")}`);
console.log("Array combinado:", menuAcompanamientos);
## Captura
![captura](./imagen.png)
<img width="1341" height="711" alt="image" src="https://github.com/user-attachments/assets/186a5ac4-5ca7-4443-a9ce-f545b9508ee3" />
