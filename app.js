// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// array que contiene los nombres de amigos
let amigos = [];
let inputNombre = document.getElementById("amigo");
let lista = document.getElementById("listaAmigos");
let resultado = document.getElementById("resultado");

function agregarAmigo() {
  let nombre = inputNombre.value.trim();

  //si el  nombre está vacío
  if (nombre === "") {
    alert("Por favor ingrese un nombre");
    return;
  } //si el nombre está repetido
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue agregado");
    return;
  }
  //Si está todo correcto entonces lo 'pushea' en el array
  amigos.push(nombre);
  mostrarLista();

  //limpia el campo y vuelve el cursor al input
  inputNombre.value = "";
  inputNombre.focus();
}

// limpiar lista visual
function mostrarLista() {
  lista.innerHTML = "";

  //creo un forEach para el array. significa que para CADA amigo tengo que crear una li
  amigos.forEach(amigo => {
    let li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay nombres para sortear");
    return;
  }

  let indice = Math.floor(Math.random() * amigos.length);
  let elegido = amigos[indice];
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${elegido}</strong></li>`;
}




