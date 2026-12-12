/* =========================================================
   PERSONAJES
   Para agregar uno nuevo, al final de este bloque escribe:
   agregarPersonaje("Nombre", "resources/Nombre.jpeg", "Descripción");
   ========================================================= */
const listaPersonajes = [];

const contenedor = document.getElementById('contenedor-personajes');
const botonIzq = document.getElementById('izq');
const botonDer = document.getElementById('der');
const tieneMouse = window.matchMedia('(hover: hover)');

function agregarPersonaje(nombre, imagen, descripcion) {
    const personaje = { nombre, imagen, descripcion };
    listaPersonajes.push(personaje);
    contenedor.appendChild(crearTarjeta(personaje));
    actualizarFlechas();
}

function crearTarjeta({ nombre, imagen, descripcion }) {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-personaje';
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute('role', 'button');
    tarjeta.setAttribute('aria-pressed', 'false');
    tarjeta.setAttribute('aria-label', `${nombre}: ver descripción`);

    const interior = document.createElement('div');
    interior.className = 'tarjeta-interior';

    // Cara frontal: nombre + imagen
    const frontal = document.createElement('div');
    frontal.className = 'cara cara-frontal';
    const tituloFrontal = document.createElement('h3');
    tituloFrontal.textContent = nombre;
    const img = document.createElement('img');
    img.className = 'character';
    img.src = imagen;
    img.alt = nombre;
    frontal.append(tituloFrontal, img);

    // Cara trasera: descripción
    const trasera = document.createElement('div');
    trasera.className = 'cara cara-trasera';
    const tituloTrasero = document.createElement('h3');
    tituloTrasero.textContent = nombre;
    const texto = document.createElement('p');
    texto.textContent = descripcion;
    trasera.append(tituloTrasero, texto);

    interior.append(frontal, trasera);
    tarjeta.appendChild(interior);

    // En celular (sin mouse) la tarjeta se voltea al tocarla
    tarjeta.addEventListener('click', () => {
        if (!tieneMouse.matches) alternarTarjeta(tarjeta);
    });

    // Con teclado: Enter o espacio
    tarjeta.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alternarTarjeta(tarjeta);
        }
    });

    return tarjeta;
}

function alternarTarjeta(tarjeta) {
    const volteada = tarjeta.classList.toggle('volteada');
    tarjeta.setAttribute('aria-pressed', String(volteada));
}

function reiniciarTarjetas() {
    contenedor.querySelectorAll('.volteada').forEach((t) => {
        t.classList.remove('volteada');
        t.setAttribute('aria-pressed', 'false');
    });
}

/* ---------- Flechas del carrusel ---------- */
function pasoDeScroll() {
    const tarjeta = contenedor.querySelector('.tarjeta-personaje');
    if (!tarjeta) return 0;
    const gap = parseFloat(getComputedStyle(contenedor).columnGap) || 0;
    return tarjeta.offsetWidth + gap;
}

function actualizarFlechas() {
    const maximo = contenedor.scrollWidth - contenedor.clientWidth;
    botonIzq.disabled = contenedor.scrollLeft <= 1;
    botonDer.disabled = contenedor.scrollLeft >= maximo - 1;
}

botonIzq.addEventListener('click', () => {
    reiniciarTarjetas();
    contenedor.scrollBy({ left: -pasoDeScroll(), behavior: 'smooth' });
});

botonDer.addEventListener('click', () => {
    reiniciarTarjetas();
    contenedor.scrollBy({ left: pasoDeScroll(), behavior: 'smooth' });
});

// Al pasar a otro personaje (flechas, dedo o teclado), las tarjetas vuelven al frente
contenedor.addEventListener('scroll', () => {
    reiniciarTarjetas();
    actualizarFlechas();
}, { passive: true });

window.addEventListener('resize', actualizarFlechas);

/* ---------- Lista de personajes ---------- */
agregarPersonaje("Kaisser", "resources/Kaisser.jpeg", "Descripción");
agregarPersonaje("Fiuson", "resources/Fiuson.jpeg", "Descripción");
agregarPersonaje("Iptuac", "resources/Iptuac.jpeg", "Descripción");
agregarPersonaje("Noze", "resources/Noze.jpeg", "Descripción");
agregarPersonaje("Reinzon", "resources/Reinzon.jpeg", "Descripción");
agregarPersonaje("Alberdo", "resources/Alberdo.jpeg", "Descripción");
agregarPersonaje("Faunther", "resources/Faunther.jpeg", "Descripción");
agregarPersonaje("Gersul", "resources/Gersul.jpeg", "Descripción");
agregarPersonaje("Sukumaru", "resources/Sukumaru.jpeg", "Descripción");
agregarPersonaje("Turuluk", "resources/Turuluk.jpeg", "Descripción");

/* =========================================================
   ENCABEZADO EN CELULAR
   Al bajar, la foto se desvanece y aparece la descripción
   ========================================================= */
const encabezado = document.querySelector('header');
const esCelular = window.matchMedia('(max-width: 700px)');
let pendiente = false;

function actualizarDesvanecido() {
    pendiente = false;

    if (!esCelular.matches) {
        encabezado.style.removeProperty('--p');
        return;
    }

    const recorrido = encabezado.offsetHeight - window.innerHeight;
    const avance = recorrido > 0
        ? Math.min(Math.max(-encabezado.getBoundingClientRect().top / recorrido, 0), 1)
        : 0;

    // El cambio ocurre entre el 15 % y el 70 % del recorrido
    const progreso = Math.min(Math.max((avance - 0.15) / 0.55, 0), 1);
    encabezado.style.setProperty('--p', progreso);
}

function pedirActualizacion() {
    if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(actualizarDesvanecido);
    }
}

window.addEventListener('scroll', pedirActualizacion, { passive: true });
window.addEventListener('resize', pedirActualizacion);
actualizarDesvanecido();
