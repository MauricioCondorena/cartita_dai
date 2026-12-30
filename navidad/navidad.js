const luces = document.getElementById('luces');
if (luces && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  function crearLuz() {
    const luz = document.createElement('span');
    luz.className = 'luz';
    luz.textContent = Math.random() > 0.5 ? '✦' : '❄';
    luz.style.left = `${Math.random() * 100}%`;
    luz.style.fontSize = `${12 + Math.random() * 18}px`;
    luz.style.animationDuration = `${7 + Math.random() * 5}s`;
    luces.appendChild(luz);
    setTimeout(() => luz.remove(), 13000);
  }
  setInterval(crearLuz, 1000);
}
