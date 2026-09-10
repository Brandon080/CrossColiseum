const listaPersonajes = []

function agregarPersonaje (nombre,imagen,descripcion){
    const personaje={
        nombre: nombre,
        imagen: imagen,
        descripcion: descripcion
    };
    listaPersonajes.push(personaje);
}

agregarPersonaje(
    "Turuluk",
    /resources/Turuluk.jpeg,
    "Descripción"
);