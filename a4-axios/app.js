const estado = document.getElementById("estado");
const tarjetas = document.getElementById("tarjetas");

// Cambia esta URL a "https://jsonplaceholder.typicode.com/users-error" para forzar el error
const url = "https://jsonplaceholder.typicode.com/users";

async function obtenerUsuarios() {
  try {
    estado.style.display = "block";
    estado.className = "mensaje";
    estado.textContent = "Cargando...";
    tarjetas.innerHTML = "";

    const respuesta = await axios.get(url);
    const usuarios = respuesta.data;

    estado.style.display = "none";
    mostrarUsuarios(usuarios);
  } catch (error) {
    console.error("Error al consultar la API:", error);
    estado.style.display = "block";
    estado.className = "mensaje error";
    estado.textContent = "Error al cargar los datos de la API. Intenta nuevamente.";
    tarjetas.innerHTML = "";
  }
}

function mostrarUsuarios(usuarios) {
  tarjetas.innerHTML = usuarios
    .map(
      (usuario) => `
        <article class="tarjeta">
          <h2>${usuario.name}</h2>
          <p><strong>Email:</strong> ${usuario.email}</p>
          <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
        </article>
      `
    )
    .join("");
}

obtenerUsuarios();