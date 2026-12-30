const contenedorParticulas = document.getElementById('particulas');
if (contenedorParticulas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  function crearParticula() {
    const particula = document.createElement('span');
    particula.className = 'particula';
    particula.textContent = Math.random() > 0.5 ? '♡' : '✧';
    particula.style.left = `${Math.random() * 100}%`;
    particula.style.fontSize = `${14 + Math.random() * 18}px`;
    particula.style.animationDuration = `${6 + Math.random() * 4}s`;
    contenedorParticulas.appendChild(particula);
    setTimeout(() => particula.remove(), 10000);
  }
  setInterval(crearParticula, 900);
}
