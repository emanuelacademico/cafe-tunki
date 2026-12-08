/**
 * Calculadora interactiva de consumo mensual de café - Café Tunki
 * - Calcula gramos al mes (12 g por taza x 30 días) y bolsas de 250 g
 * - Recomienda el tipo de molienda y plan de suscripción ideal
 */

document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('form-calculadora');
  if (!formulario) return;

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    calcularConsumoCafe();
  });
});

function calcularConsumoCafe() {
  const inputPersonas = document.getElementById('input-personas');
  const inputTazas = document.getElementById('input-tazas');
  const selectMetodo = document.getElementById('select-metodo');
  const contenedorResultado = document.getElementById('resultado-calculadora');

  const personas = parseInt(inputPersonas.value, 10);
  const tazasPorDia = parseInt(inputTazas.value, 10);
  const metodo = selectMetodo.value;

  contenedorResultado.textContent = '';

  if (isNaN(personas) || personas < 1 || isNaN(tazasPorDia) || tazasPorDia < 1) {
    const alertaError = document.createElement('div');
    alertaError.className = 'alert alert-danger mb-0';
    alertaError.textContent = 'Por favor, ingresa valores válidos mayores o iguales a 1.';
    contenedorResultado.appendChild(alertaError);
    return;
  }

  // Cálculo: 12 gramos por taza durante 30 días
  const gramosPorTaza = 12;
  const tazasMes = personas * tazasPorDia * 30;
  const gramosMes = tazasMes * gramosPorTaza;
  const bolsas250g = Math.ceil(gramosMes / 250);

  // Recomendación de molienda según método
  const consejosMolienda = {
    'Filtro': 'Molienda media (textura similar a arena fina), ideal para V60, Chemex o cafetera eléctrica.',
    'Prensa francesa': 'Molienda gruesa (similar a sal marina) para evitar sedimentos y lograr cuerpo sedoso.',
    'Espresso': 'Molienda fina para lograr una extracción equilibrada y crema dorada en máquina espresso o Moka.',
    'Grano entero': 'Grano entero recién tostado para moler justo antes de preparar y conservar el 100 % del aroma.'
  };

  // Recomendación de suscripción según cantidad de bolsas
  let planSugerido = 'Plan Mensual (1 bolsa de 250 g)';
  if (bolsas250g >= 4) {
    planSugerido = 'Plan Oficina (1 kg mensual — equivale a 4 bolsas de 250 g)';
  } else if (bolsas250g >= 2) {
    planSugerido = 'Plan Quincenal (2 bolsas de 250 g al mes)';
  }

  // Construcción segura del panel de resultados
  const tarjeta = document.createElement('div');
  tarjeta.className = 'p-4 rounded-3 border bg-light';

  const titulo = document.createElement('h3');
  titulo.className = 'h5 fw-bold mb-3';
  titulo.textContent = 'Tu consumo mensual estimado';

  const lista = document.createElement('ul');
  lista.className = 'list-unstyled mb-3';

  const items = [
    { etiqueta: 'Consumo total:', valor: `${gramosMes.toLocaleString('es-PE')} g al mes (${tazasMes} tazas de 12 g).` },
    { etiqueta: 'Bolsas recomendadas:', valor: `${bolsas250g} ${bolsas250g === 1 ? 'bolsa' : 'bolsas'} de 250 g al mes.` },
    { etiqueta: 'Molienda sugerida:', valor: consejosMolienda[metodo] || metodo },
    { etiqueta: 'Plan ideal:', valor: planSugerido }
  ];

  items.forEach((dato) => {
    const li = document.createElement('li');
    li.className = 'mb-2';

    const strong = document.createElement('strong');
    strong.textContent = `${dato.etiqueta} `;

    const span = document.createElement('span');
    span.textContent = dato.valor;

    li.appendChild(strong);
    li.appendChild(span);
    lista.appendChild(li);
  });

  const enlaceCatalogo = document.createElement('a');
  enlaceCatalogo.href = 'catalogo.html';
  enlaceCatalogo.className = 'btn btn-tunki btn-sm px-3';
  enlaceCatalogo.textContent = 'Elegir mi café en el catálogo →';

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(lista);
  tarjeta.appendChild(enlaceCatalogo);

  contenedorResultado.appendChild(tarjeta);
}