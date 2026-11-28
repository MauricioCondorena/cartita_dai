
/* =========================
   DECORACIONES FLOTANTES
========================= */

const fondoRomantico = document.getElementById("fondoRomantico");

function crearDecoracion() {

    const decoracion = document.createElement("span");

    const elementos = ["♡", "☆", "✧"];

    decoracion.textContent =
        elementos[Math.floor(Math.random() * elementos.length)];

    decoracion.classList.add("particula");

    decoracion.style.left = Math.random() * 100 + "%";
    decoracion.style.animationDuration = (5 + Math.random() * 5) + "s";
    decoracion.style.fontSize = (15 + Math.random() * 25) + "px";

    fondoRomantico.appendChild(decoracion);

    setTimeout(() => {
        decoracion.remove();
    }, 10000);
}

setInterval(crearDecoracion, 700);
