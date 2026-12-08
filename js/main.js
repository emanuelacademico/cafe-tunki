/**
 * Lógica principal de Café Tunki
 * - Carga dinámica de data/productos.json mediante fetch (R11 / C5)
 * - Filtrado por categoría y tipo de molienda
 * - Renderizado seguro sin innerHTML
 */

let productosCache = [];

/**
 * Filtra el arreglo de productos según categoría y molienda seleccionadas.
 * Función pura y comprobable.
 */
function filtrarProductos(productos, categoria, molienda) {
  return productos.filter((item) => {
    const coincideCategoria = categoria === 'todas' || item.categoria === categoria;
    const coincideMolienda =
      molienda === 'todas' || (Array.isArray(item.molienda) && item.molienda.includes(molienda));
    return coincideCategoria && coincideMolienda;
  });
}

/**
 * Crea una tarjeta de producto usando manipulación segura del DOM (sin innerHTML).
 */
function crearTarjetaProducto(producto) {
  const article = document.createElement('article');
  article.className = 'card-categoria d-flex flex-column h-100';

  // Imagen responsiva con carga diferida (R14)
  const img = document.createElement('img');
  img.src = producto.imagen;
  img.alt = producto.alt || producto.nombre;
  img.loading = 'lazy';
  img.className = 'w-100';
  img.style.height = '210px';
  img.style.objectFit = 'cover';
  // Respaldo visual si aún no colocas todas las imágenes en la carpeta img/
  img.onerror = function () {
    this.onerror = null;
    this.style.display = 'none';
    const bannerFallback = document.createElement('div');
    bannerFallback.className = 'card-banner-superior';
    bannerFallback.setAttribute('aria-hidden', 'true');
    article.insertBefore(bannerFallback, article.firstChild);
  };

  const cuerpo = document.createElement('div');
  cuerpo.className = 'p-3 d-flex flex-column flex-grow-1';

  // Etiqueta de categoría y origen
  const metaTop = document.createElement('div');
  metaTop.className = 'd-flex justify-content-between align-items-center gap-2 mb-2';

  const badgeCat = document.createElement('span');
  badgeCat.className = 'badge text-white';
  badgeCat.style.backgroundColor = 'var(--color-secundario)';
  badgeCat.textContent = producto.categoria;

  const origenSpan = document.createElement('small');
  origenSpan.className = 'text-muted';
  origenSpan.textContent = producto.origen;

  metaTop.appendChild(badgeCat);
  metaTop.appendChild(origenSpan);

  // Título del producto
  const titulo = document.createElement('h2');
  titulo.className = 'h5 mb-2';
  titulo.textContent = producto.nombre;

  // Descripción / notas de cata
  const notas = document.createElement('p');
  notas.className = 'small text-muted mb-3 flex-grow-1';
  notas.textContent = producto.notas;

  // Lista de moliendas disponibles
  const moliendasTexto = document.createElement('p');
  moliendasTexto.className = 'small mb-3';
  const moliendaLabel = document.createElement('strong');
  moliendaLabel.textContent = 'Molienda: ';
  moliendasTexto.appendChild(moliendaLabel);
  moliendasTexto.appendChild(document.createTextNode(producto.molienda.join(', ')));

  // Pie de tarjeta con precio y enlace a pedido
  const pie = document.createElement('div');
  pie.className = 'd-flex justify-content-between align-items-center pt-2 border-top mt-auto';

  const precio = document.createElement('span');
  precio.className = 'fw-bold fs-5';
  precio.style.color = 'var(--color-primario)';
  precio.textContent = `S/ ${producto.precio.toFixed(2)}`;

  const btnPedir = document.createElement('a');
  btnPedir.href = `contacto.html?producto=${encodeURIComponent(producto.nombre)}`;
  btnPedir.className = 'btn btn-tunki btn-sm px-3';
  btnPedir.textContent = 'Consultar';

  pie.appendChild(precio);
  pie.appendChild(btnPedir);

  cuerpo.appendChild(metaTop);
  cuerpo.appendChild(titulo);
  cuerpo.appendChild(notas);
  cuerpo.appendChild(moliendasTexto);
  cuerpo.appendChild(pie);

  article.appendChild(img);
  article.appendChild(cuerpo);

  return article;
}

/**
 * Renderiza la lista filtrada en el contenedor del catálogo.
 */
function renderizarCatalogo(lista) {
  const contenedor = document.getElementById('contenedor-productos');
  const estado = document.getElementById('estado-catalogo');
  if (!contenedor || !estado) return;

  contenedor.textContent = '';

  if (lista.length === 0) {
    estado.textContent = 'No se encontraron productos con esa combinación de filtros.';
    const aviso = document.createElement('div');
    aviso.className = 'alert alert-warning col-12';
    aviso.textContent = 'Prueba seleccionando "Todas las categorías" o "Todas las moliendas".';
    contenedor.appendChild(aviso);
    return;
  }

  estado.textContent = `Mostrando ${lista.length} de ${productosCache.length} productos disponibles.`;

  const fragmento = document.createDocumentFragment();
  lista.forEach((producto) => {
    fragmento.appendChild(crearTarjetaProducto(producto));
  });
  contenedor.appendChild(fragmento);
}

/**
 * Inicializa la carga del JSON y los eventos de los filtros en catalogo.html.
 */
async function inicializarCatalogo() {
  const contenedor = document.getElementById('contenedor-productos');
  const estado = document.getElementById('estado-catalogo');
  const selectCategoria = document.getElementById('filtro-categoria');
  const selectMolienda = document.getElementById('filtro-molienda');
  const btnLimpiar = document.getElementById('btn-limpiar-filtros');

  if (!contenedor) return;

  try {
    const respuesta = await fetch('data/productos.json');
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status} al cargar el catálogo.`);
    }

    productosCache = await respuesta.json();

    // Leer parámetro ?categoria=... si el usuario viene desde index.html
    const params = new URLSearchParams(window.location.search);
    const categoriaUrl = params.get('categoria');
    if (categoriaUrl && selectCategoria) {
      const existeOpcion = Array.from(selectCategoria.options).some(
        (opt) => opt.value === categoriaUrl
      );
      if (existeOpcion) {
        selectCategoria.value = categoriaUrl;
      }
    }

    const aplicarFiltros = () => {
      const cat = selectCategoria ? selectCategoria.value : 'todas';
      const mol = selectMolienda ? selectMolienda.value : 'todas';
      const filtrados = filtrarProductos(productosCache, cat, mol);
      renderizarCatalogo(filtrados);
    };

    if (selectCategoria) selectCategoria.addEventListener('change', aplicarFiltros);
    if (selectMolienda) selectMolienda.addEventListener('change', aplicarFiltros);

    if (btnLimpiar) {
      btnLimpiar.addEventListener('click', () => {
        if (selectCategoria) selectCategoria.value = 'todas';
        if (selectMolienda) selectMolienda.value = 'todas';
        aplicarFiltros();
      });
    }

    aplicarFiltros();
  } catch (error) {
    console.error('Error al cargar productos.json:', error);
    if (estado) {
      estado.textContent = 'No se pudo cargar el catálogo.';
    }
    contenedor.textContent = '';
    const alertaError = document.createElement('div');
    alertaError.className = 'alert alert-danger';
    alertaError.textContent =
      'Ocurrió un problema al cargar los productos. Asegúrate de abrir el sitio desde un servidor local (Live Server) o HTTPS.';
    contenedor.appendChild(alertaError);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  inicializarCatalogo();
});