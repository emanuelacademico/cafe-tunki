/**
 * Galería interactiva y accesible de Café Tunki
 * - Renderizado seguro sin innerHTML
 * - Visor modal dividido con ficha técnica ampliada y navegación por teclado
 */

const ITEMS_GALERIA = [
  {
    imagen: 'img/cafetal-chanchamayo.webp',
    alt: 'Plantación de café de especialidad con cerezas maduras en las montañas de Chanchamayo, Junín',
    etapa: 'Etapa 01 · Origen',
    titulo: '1. Cafetal en Chanchamayo',
    resumen: 'Cultivo bajo sombra entre 1,500 y 1,800 m s. n. m. (Ilustración de referencia).',
    descripcionAmpliada:
      'Nuestros lotes provienen de parcelas familiares ubicadas en las laderas de Chanchamayo y Villa Rica. El cultivo bajo sombra de árboles nativos regula la temperatura del microclima y permite una maduración lenta de la cereza, concentrando azúcares naturales y ácidos orgánicos complejos.',
    ficha: [
      { etiqueta: 'Altitud', valor: '1,550 – 1,850 m s. n. m.' },
      { etiqueta: 'Variedades', valor: 'Caturra, Typica y Bourbon' },
      { etiqueta: 'Sombra', valor: 'Pacae y especies forestales nativas' }
    ]
  },
  {
    imagen: 'img/cosecha-manual.webp',
    alt: 'Canasta tejida llena de cerezas maduras de café recién cosechadas a mano',
    etapa: 'Etapa 02 · Recolección',
    titulo: '2. Cosecha manual',
    resumen: 'Recolección selectiva únicamente de cerezas rojas maduras. (Ilustración de referencia).',
    descripcionAmpliada:
      'Durante la temporada de cosecha (de mayo a septiembre), los caficultores realizan varias pasadas por cada cafeto para recoger a mano solo los frutos en su punto exacto de madurez. Evitar granos verdes o sobremaduros elimina sabores astringentes en la taza final.',
    ficha: [
      { etiqueta: 'Método', valor: 'Picking manual selectivo' },
      { etiqueta: 'Grados Brix', valor: '18° – 21° (dulzor óptimo)' },
      { etiqueta: 'Temporada', valor: 'Mayo a septiembre' }
    ]
  },
  {
    imagen: 'img/secado-grano.webp',
    alt: 'Granos de café pergamino secándose al sol sobre camas africanas elevadas',
    etapa: 'Etapa 03 · Beneficio',
    titulo: '3. Secado del grano',
    resumen: 'Secado lento en camas elevadas para preservar los azúcares naturales. (Ilustración de referencia).',
    descripcionAmpliada:
      'Tras el despulpado y fermentación controlada, el café pergamino se extiende en capas delgadas sobre camas africanas ventiladas. Se remueve cada dos horas para lograr un secado uniforme hasta alcanzar la humedad ideal de almacenamiento sin dañar el embrión del grano.',
    ficha: [
      { etiqueta: 'Tiempo', valor: '12 a 18 días bajo cobertura solar' },
      { etiqueta: 'Humedad final', valor: '10.5 % – 11.5 % estabilizada' },
      { etiqueta: 'Procesos', valor: 'Lavado, Honey y Natural' }
    ]
  },
  {
    imagen: 'img/tostado-lima.webp',
    alt: 'Granos de café recién tostados enfriándose en la bandeja de una tostadora artesanal',
    etapa: 'Etapa 04 · Tueste',
    titulo: '4. Tostado en Lima',
    resumen: 'Curvas de tueste medio desarrolladas en nuestro taller de Miraflores. (Ilustración de referencia).',
    descripcionAmpliada:
      'Tostamos semanalmente en lotes pequeños en nuestra tostaduría de Miraflores. Monitoreamos la temperatura grano a grano para desarrollar perfiles de tueste medio que respetan el carácter floral y achocolatado de cada origen sin notas quemadas.',
    ficha: [
      { etiqueta: 'Perfil', valor: 'Tueste medio (Agtron 58–62)' },
      { etiqueta: 'Frecuencia', valor: 'Lotes frescos cada martes y viernes' },
      { etiqueta: 'Enfriado', valor: 'Aire rápido en menos de 4 minutos' }
    ]
  },
  {
    imagen: 'img/taza-espresso.webp',
    alt: 'Taza de cerámica con espresso recién extraído y crema dorada',
    etapa: 'Etapa 05 · Barra',
    titulo: '5. Taza de espresso',
    resumen: 'Extracción equilibrada con notas a cacao y panela. (Ilustración de referencia).',
    descripcionAmpliada:
      'En nuestra barra calibramos diariamente la molienda, la dosis y el tiempo de extracción para obtener un espresso con crema avellanada persistente, cuerpo sedoso y un retrogusto dulce que recuerda a cacao peruano y panela orgánica.',
    ficha: [
      { etiqueta: 'Receta base', valor: '18 g in / 36 g out (ratio 1:2)' },
      { etiqueta: 'Temperatura', valor: '93 °C · 9 bares de presión' },
      { etiqueta: 'Tiempo', valor: '27 – 30 segundos de extracción' }
    ]
  },
  {
    imagen: 'img/local-miraflores.webp',
    alt: 'Interior acogedor de la barra de café y tienda Café Tunki en Miraflores',
    etapa: 'Etapa 06 · Tienda',
    titulo: '6. Local de Miraflores',
    resumen: 'Nuestra barra de degustación y venta de granos en Lima. (Ilustración de referencia).',
    descripcionAmpliada:
      'Un espacio cálido diseñado para catar nuestros microlotes del mes, recibir asesoría personalizada sobre moliendas según tu cafetera en casa y llevarte tus bolsas recién selladas o suscripciones activas.',
    ficha: [
      { etiqueta: 'Ubicación', valor: 'Calle Esperanza 245, Miraflores (ficticia)' },
      { etiqueta: 'Servicio', valor: 'Molienda al momento sin costo adicional' },
      { etiqueta: 'Horario', valor: 'Lunes a sábado · 8:00 a. m. a 7:00 p. m.' }
    ]
  },
  {
    imagen: 'img/prensa-francesa.webp',
    alt: 'Preparación de café filtrado en prensa francesa de vidrio sobre mesa de madera',
    etapa: 'Etapa 07 · Preparación',
    titulo: '7. Prensa francesa',
    resumen: 'Método de inmersión ideal para resaltar el cuerpo del café. (Ilustración de referencia).',
    descripcionAmpliada:
      'La prensa francesa permite que los aceites naturales del café permanezcan en la bebida, logrando una taza con gran cuerpo y textura envolvente. Recomendamos usar molienda gruesa uniforme y agua recién retirada del hervor.',
    ficha: [
      { etiqueta: 'Proporción', valor: '1:15 (20 g de café por 300 ml de agua)' },
      { etiqueta: 'Molienda', valor: 'Gruesa (similar a sal marina)' },
      { etiqueta: 'Infusión', valor: '4 minutos antes de presionar el émbolo' }
    ]
  },
  {
    imagen: 'img/empaque-marca.webp',
    alt: 'Bolsas de café de 250 gramos con válvula desgasificadora sobre mostrador',
    etapa: 'Etapa 08 · Empaque',
    titulo: '8. Empaque de la marca',
    resumen: 'Bolsas trilaminadas con válvula para conservar la frescura. (Ilustración de referencia).',
    descripcionAmpliada:
      'Cada presentación de 250 g y 1 kg se sella en bolsas de alta barrera con cierre hermético y válvula desgasificadora unidireccional, permitiendo liberar el CO₂ natural del tueste reciente sin que ingrese oxígeno ni humedad.',
    ficha: [
      { etiqueta: 'Presentaciones', valor: '250 g y 1 kg (grano o molido)' },
      { etiqueta: 'Protección', valor: 'Válvula unidireccional + cierre zip' },
      { etiqueta: 'Trazabilidad', valor: 'Etiqueta con origen, altura y fecha de tueste' }
    ]
  }
];

let indiceActual = 0;
let elementoPrevioFoco = null;

function renderizarCuadriculaGaleria() {
  const contenedor = document.getElementById('contenedor-galeria');
  if (!contenedor) return;

  contenedor.textContent = '';
  const fragmento = document.createDocumentFragment();

  ITEMS_GALERIA.forEach((item, index) => {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-lg-3';

    const card = document.createElement('article');
    card.className = 'card-categoria galeria-card h-100 d-flex flex-column overflow-hidden';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Ampliar ficha de ${item.titulo}`);

    const imgWrap = document.createElement('div');
    imgWrap.className = 'overflow-hidden';

    const img = document.createElement('img');
    img.src = item.imagen;
    img.alt = item.alt;
    img.loading = 'lazy';
    img.width = 400;
    img.height = 300;
    imgWrap.appendChild(img);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'p-3 d-flex flex-column flex-grow-1';

    const titulo = document.createElement('h2');
    titulo.className = 'h6 fw-bold mb-1';
    titulo.textContent = item.titulo;

    const resumen = document.createElement('p');
    resumen.className = 'small text-muted mb-2 flex-grow-1';
    resumen.textContent = item.resumen;

    const accion = document.createElement('span');
    accion.className = 'small fw-semibold text-dark';
    accion.textContent = 'Ver ficha completa →';

    cuerpo.appendChild(titulo);
    cuerpo.appendChild(resumen);
    cuerpo.appendChild(accion);

    card.appendChild(imgWrap);
    card.appendChild(cuerpo);

    card.addEventListener('click', () => abrirLightbox(index));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirLightbox(index);
      }
    });

    col.appendChild(card);
    fragmento.appendChild(col);
  });

  contenedor.appendChild(fragmento);
}

function actualizarContenidoLightbox(index) {
  const item = ITEMS_GALERIA[index];
  if (!item) return;

  const img = document.getElementById('lightbox-img');
  const contador = document.getElementById('lightbox-contador');
  const titulo = document.getElementById('lightbox-titulo');
  const descripcion = document.getElementById('lightbox-descripcion');
  const detalles = document.getElementById('lightbox-detalles');

  img.src = item.imagen;
  img.alt = item.alt;
  contador.textContent = `${item.etapa} (${index + 1} de ${ITEMS_GALERIA.length})`;
  titulo.textContent = item.titulo;
  descripcion.textContent = item.descripcionAmpliada;

  detalles.textContent = '';
  item.ficha.forEach((dato, idx) => {
    const fila = document.createElement('div');
    fila.className = idx < item.ficha.length - 1 ? 'mb-2 pb-2 border-bottom' : 'mb-0';

    const strong = document.createElement('strong');
    strong.className = 'text-dark';
    strong.textContent = `${dato.etiqueta}: `;

    const span = document.createElement('span');
    span.className = 'text-muted';
    span.textContent = dato.valor;

    fila.appendChild(strong);
    fila.appendChild(span);
    detalles.appendChild(fila);
  });
}

function abrirLightbox(index) {
  const modal = document.getElementById('lightbox-galeria');
  const btnCerrar = document.getElementById('btn-cerrar-lightbox');
  if (!modal) return;

  elementoPrevioFoco = document.activeElement;
  indiceActual = index;
  actualizarContenidoLightbox(indiceActual);

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (btnCerrar) btnCerrar.focus();
}

function cerrarLightbox() {
  const modal = document.getElementById('lightbox-galeria');
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = '';
  if (elementoPrevioFoco && typeof elementoPrevioFoco.focus === 'function') {
    elementoPrevioFoco.focus();
  }
}

function mostrarSiguiente() {
  indiceActual = (indiceActual + 1) % ITEMS_GALERIA.length;
  actualizarContenidoLightbox(indiceActual);
}

function mostrarAnterior() {
  indiceActual = (indiceActual - 1 + ITEMS_GALERIA.length) % ITEMS_GALERIA.length;
  actualizarContenidoLightbox(indiceActual);
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarCuadriculaGaleria();

  const modal = document.getElementById('lightbox-galeria');
  const btnCerrar = document.getElementById('btn-cerrar-lightbox');
  const btnSiguiente = document.getElementById('btn-siguiente-lightbox');
  const btnAnterior = document.getElementById('btn-anterior-lightbox');

  if (btnCerrar) btnCerrar.addEventListener('click', cerrarLightbox);
  if (btnSiguiente) btnSiguiente.addEventListener('click', mostrarSiguiente);
  if (btnAnterior) btnAnterior.addEventListener('click', mostrarAnterior);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') cerrarLightbox();
    if (e.key === 'ArrowRight') mostrarSiguiente();
    if (e.key === 'ArrowLeft') mostrarAnterior();
  });
});