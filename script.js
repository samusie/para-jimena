
/* ===================================
   SELECCIÓN DE ELEMENTOS HTML
=================================== */

const boton = document.getElementById("abrir-carta");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const mensaje = document.getElementById("mensaje");

const botonSorpresa = document.getElementById("boton-sorpresa");
const sorpresaFinal = document.getElementById("sorpresa-final");

const contenedorCorazones =
    document.getElementById("contenedor-corazones");


/* ===================================
   DEDICATORIA PARA JIMENA
=================================== */

const dedicatoria =
    "Si algo deseo de corazon, es que podamos volver a encontrarnos incluso en nuestros dias mas dificiles. " +
    "No quiero prometerte que nunca habran problemas, pero si que estoy dispuesto a aprender, escuchar y poner de mi parte para solucionarlos juntos. " +
    "No se que pase en el futuro, pero se que quiero estar contigo. " +
    "Te amo, Jimena. Hoy, incluso con nuestras dificultades, mi corazon sigue eligiendote. ❤️";


/* ===================================
   EFECTO DE ESCRITURA
=================================== */

function escribirMensaje(texto, elemento, velocidad) {

    const caracteres = Array.from(texto);
    let indice = 0;

    const intervalo = setInterval(function () {

        elemento.textContent += caracteres[indice];

        indice++;

        if (indice >= caracteres.length) {

            clearInterval(intervalo);

            // Mostrar el botón de la sorpresa
            botonSorpresa.classList.remove("oculto");

        }

    }, velocidad);

}


/* ===================================
   CREACIÓN DE CORAZONES FLOTANTES
=================================== */

function crearCorazon() {

    const corazon = document.createElement("span");

    const corazones = ["❤️", "💗", "💕", "💖"];

    const aleatorio = Math.floor(
        Math.random() * corazones.length
    );

    corazon.textContent = corazones[aleatorio];

    corazon.classList.add("corazon");

    // Posición horizontal aleatoria
    corazon.style.left = Math.random() * 100 + "%";

    // Tamaño aleatorio
    corazon.style.fontSize =
        Math.random() * 20 + 15 + "px";

    // Duración aleatoria de la animación
    corazon.style.animationDuration =
        Math.random() * 3 + 4 + "s";

    contenedorCorazones.appendChild(corazon);

    // Eliminar el corazón cuando termine su animación
    corazon.addEventListener("animationend", function () {
        corazon.remove();
    });

}


/* ===================================
   ABRIR LA CARTA
=================================== */

boton.addEventListener("click", function () {

    // Activar animación del sobre
    sobre.classList.add("abierto");

    // Desactivar el botón
    boton.disabled = true;

    // Esperar a que termine la apertura
    setTimeout(function () {

        // Mostrar la carta
        carta.classList.remove("oculto");

        // Ocultar botón de apertura
        boton.style.display = "none";

        // Comenzar efecto de escritura
        escribirMensaje(dedicatoria, mensaje, 50);

        // Comenzar animación de corazones
        setInterval(crearCorazon, 500);

    }, 1600);

});


/* ===================================
   SORPRESA FINAL
=================================== */

botonSorpresa.addEventListener("click", function () {

    // Mostrar la sorpresa final
    sorpresaFinal.classList.remove("oculto");

    // Ocultar el botón de la sorpresa
    botonSorpresa.style.display = "none";

});
