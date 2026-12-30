
const FECHA_DESBLOQUEO = new Date(
    "2027-01-01T00:00:00-04:00"
).getTime();

const bloqueo = document.getElementById("bloqueo");
const desbloqueada = document.getElementById("desbloqueada");

const botonAbrir = document.getElementById("abrirCarta");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");

const contenedorCorazones = document.getElementById("corazones");
const contenedorDestellos = document.getElementById("destellos");

const estado = document.getElementById("estado");


// DESBLOQUEAR CARTA

function mostrarCartaDesbloqueada() {

    bloqueo.classList.add("oculta");

    desbloqueada.classList.remove("oculta");

}


// CUENTA REGRESIVA

function actualizarContador() {

    const restante = FECHA_DESBLOQUEO - Date.now();

    if (restante <= 0) {

        mostrarCartaDesbloqueada();

        return;

    }

    document.getElementById("dias").textContent =
        Math.floor(restante / 86400000);

    document.getElementById("horas").textContent =
        Math.floor((restante % 86400000) / 3600000)
        .toString().padStart(2, "0");

    document.getElementById("minutos").textContent =
        Math.floor((restante % 3600000) / 60000)
        .toString().padStart(2, "0");

    document.getElementById("segundos").textContent =
        Math.floor((restante % 60000) / 1000)
        .toString().padStart(2, "0");

}


// COMPROBACIÓN AUTOMÁTICA

actualizarContador();

const temporizador = setInterval(() => {

    actualizarContador();

    if (Date.now() >= FECHA_DESBLOQUEO) {

        clearInterval(temporizador);

        lanzarDestellos();

    }

}, 1000);


// DESTELLOS DE AÑO NUEVO

function lanzarDestellos() {

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const simbolos = ["✦", "♡", "✨", "❤"];

    for (let i = 0; i < 28; i++) {

        setTimeout(() => {

            const destello = document.createElement("span");

            destello.className = "destello";

            destello.textContent =
                simbolos[Math.floor(Math.random() * simbolos.length)];

            destello.style.left =
                Math.random() * 100 + "%";

            contenedorDestellos.appendChild(destello);

            setTimeout(() => {

                destello.remove();

            }, 4500);

        }, i * 75);

    }

}


// ABRIR SOBRE Y CARTA

botonAbrir.addEventListener("click", () => {

    // Verificar nuevamente la fecha antes de abrir.

    if (Date.now() < FECHA_DESBLOQUEO) {

        estado.textContent =
            "Todavía falta un poquito. La carta se abrirá a medianoche en Bolivia. ❤️";

        bloqueo.classList.remove("oculta");

        desbloqueada.classList.add("oculta");

        return;

    }

    sobre.classList.add("abierto");

    botonAbrir.classList.add("oculta");

    setTimeout(() => {

        carta.classList.remove("oculta");

        carta.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 700);

});


// CORAZONES FLOTANTES

function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.classList.add("corazon");

    corazon.textContent =
        Math.random() > 0.5 ? "♡" : "❤";

    corazon.style.left =
        Math.random() * 100 + "%";

    corazon.style.fontSize =
        (13 + Math.random() * 17) + "px";

    corazon.style.animationDuration =
        (6 + Math.random() * 4) + "s";

    contenedorCorazones.appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    }, 10000);

}


if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    crearCorazon();

    setInterval(crearCorazon, 1100);

}
