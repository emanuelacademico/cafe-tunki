/**
 * Animaciones interactivas globales al hacer clic - Café Tunki
 * - Onda expansiva y partículas sutiles en cada clic del usuario
 * - Respeto automático a preferencias de movimiento reducido (accesibilidad)
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefiereMovimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefiereMovimientoReducido) return;

  document.addEventListener('click', (evento) => {
    // Evitar coordenadas (0,0) cuando el clic se dispara con teclado (Enter/Espacio)
    if (evento.clientX === 0 && evento.clientY === 0) return;

    crearOndaClic(evento.clientX, evento.clientY);
    crearParticulasCafe(evento.clientX, evento.clientY);
  });
});

/**
 * Genera una onda circular dorada en las coordenadas exactas del clic.
 */
function crearOndaClic(x, y) {
  const onda = document.createElement('span');
  onda.className = 'tunki-click-ripple';
  onda.setAttribute('aria-hidden', 'true');
  onda.style.left = `${x}px`;
  onda.style.top = `${y}px`;

  document.body.appendChild(onda);

  onda.addEventListener('animationend', () => {
    onda.remove();
  });
}

/**
 * Genera 4 pequeños destellos que flotan suavemente hacia arriba tras el clic.
 */
function crearParticulasCafe(x, y) {
  const totalParticulas = 4;

  for (let i = 0; i < totalParticulas; i++) {
    const particula = document.createElement('span');
    particula.className = 'tunki-click-spark';
    particula.setAttribute('aria-hidden', 'true');

    // Desplazamiento aleatorio suave alrededor del cursor
    const dx = (Math.random() - 0.5) * 64;
    const dy = -20 - Math.random() * 45;

    particula.style.left = `${x}px`;
    particula.style.top = `${y}px`;
    particula.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    particula.style.setProperty('--dy', `${dy.toFixed(1)}px`);

    document.body.appendChild(particula);

    particula.addEventListener('animationend', () => {
      particula.remove();
    });
  }
}