// Corazones flotantes de la portada.
const contenedorCorazones = document.getElementById('corazones');
if (contenedorCorazones && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  function crearCorazon() {
    const corazon = document.createElement('span');
    corazon.className = 'corazon';
    corazon.textContent = Math.random() > 0.5 ? '❤' : '♡';
    corazon.style.left = `${Math.random() * 100}%`;
    corazon.style.fontSize = `${15 + Math.random() * 20}px`;
    corazon.style.animationDuration = `${6 + Math.random() * 5}s`;
    contenedorCorazones.appendChild(corazon);
    window.setTimeout(() => corazon.remove(), 12000);
  }
  window.setInterval(crearCorazon, 850);
}

// Visor de fotos del álbum. Se comprueba cada elemento para evitar errores
// si el visor no está presente en otra página.
const fotos = Array.from(document.querySelectorAll('.foto img'));
const visor = document.getElementById('visor');
const imagenGrande = document.getElementById('imagenGrande');
const cerrarVisor = document.getElementById('cerrarVisor');
const botonAnterior = document.getElementById('anterior');
const botonSiguiente = document.getElementById('siguiente');
let indiceActual = 0;

function mostrarImagen() {
  if (!fotos.length || !imagenGrande) return;
  imagenGrande.src = fotos[indiceActual].src;
  imagenGrande.alt = fotos[indiceActual].alt || 'Fotografía ampliada';
}
function cerrarGaleria() {
  if (visor) visor.classList.remove('activo');
}

if (visor && imagenGrande && cerrarVisor && botonAnterior && botonSiguiente) {
  fotos.forEach((foto, indice) => {
    foto.addEventListener('click', () => {
      indiceActual = indice;
      mostrarImagen();
      visor.classList.add('activo');
    });
  });
  cerrarVisor.addEventListener('click', cerrarGaleria);
  botonSiguiente.addEventListener('click', () => {
    indiceActual = (indiceActual + 1) % fotos.length;
    mostrarImagen();
  });
  botonAnterior.addEventListener('click', () => {
    indiceActual = (indiceActual - 1 + fotos.length) % fotos.length;
    mostrarImagen();
  });
  visor.addEventListener('click', (evento) => {
    if (evento.target === visor) cerrarGaleria();
  });
  document.addEventListener('keydown', (evento) => {
    if (!visor.classList.contains('activo')) return;
    if (evento.key === 'Escape') cerrarGaleria();
    if (evento.key === 'ArrowRight') botonSiguiente.click();
    if (evento.key === 'ArrowLeft') botonAnterior.click();
  });
}
