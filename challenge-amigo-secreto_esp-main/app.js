// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos=[];

function agregarAmigo(){
    let nombre = document.getElementById("amigo").value;
    if(nombre === ""){
        alert('Por favor ingrese un nombre.');
        return;
    }
    amigos.push(nombre);
    mostrarAmigos();
    document.getElementById("amigo").value = "";
}

function mostrarAmigos(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo(){
    if(amigos.length === 0){
        alert('Debe de agregar al menos un amigo para realizar el sorteo.');
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSeleccionado = amigos[indice];
    document.getElementById("resultado").innerHTML= "El amigo secreto es: " + amigoSeleccionado;

}


