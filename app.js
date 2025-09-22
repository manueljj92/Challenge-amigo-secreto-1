// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

// Obtener referencias a los elementos del DOM
let inputNombre = document.getElementById('nombreAmigo');
let listaAmigos = document.getElementById('listaAmigos');
let resultadoSorteo = document.getElementById('resultado');

// Función para agregar un amigo
function adicionar() {
  let nombre = inputNombre.value.trim();

  // Validación de entrada
  if (nombre === '') {
    alert("Por favor, ingresa un nombre válido.");
    return; // Detiene la ejecución de la función
  }

  // Verificar si el amigo ya existe en la lista
  if (amigos.includes(nombre)) {
    alert("Este amigo ya ha sido agregado.");
    return;
  }

  // Agregar el nombre al array
  amigos.push(nombre);

  // Actualizar la lista visual en la página
  actualizarLista();
  
  // Limpiar el campo de texto
  inputNombre.value = '';
}

// Función para actualizar la visualización de la lista
function actualizarLista() {
  listaAmigos.innerHTML = ''; // Limpiar la lista antes de volver a renderizarla
  
  if (amigos.length > 0) {
    amigos.forEach(amigo => {
      let li = document.createElement('li');
      li.textContent = amigo;
      listaAmigos.appendChild(li);
    });
  }
}

// Función para sortear un amigo
function sortear() {
  // Validar si hay suficientes amigos para sortear
  if (amigos.length < 2) {
    alert("Necesitas al menos 2 amigos para realizar el sorteo.");
    return;
  }

  // Generar un índice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  
  // Obtener el amigo sorteado
  let amigoSorteado = amigos[indiceAleatorio];

  // Mostrar el resultado en pantalla
  resultadoSorteo.innerHTML = `El amigo secreto sorteado es: <strong>${amigoSorteado}</strong>`;
}

// Función para reiniciar la aplicación
function reiniciar() {
  amigos = []; // Vaciar el array
  actualizarLista(); // Limpiar la lista visual
  resultadoSorteo.innerHTML = ''; // Limpiar el resultado
  inputNombre.value = ''; // Limpiar el campo de texto
}

// Asignar los eventos a los botones
document.getElementById('botonAdicionar').addEventListener('click', adicionar);
document.getElementById('botonSortear').addEventListener('click', sortear);
document.getElementById('botonReiniciar').addEventListener('click', reiniciar);