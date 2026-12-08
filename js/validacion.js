/**
 * Validación accesible del formulario de contacto de Café Tunki (R09 / C4)
 * - Celular peruano: /^9\d{8}$/ (9 dígitos empezando en 9)
 * - Correo electrónico: formato válido estándar
 * - Kilos estimados (solo cafeterías): entero positivo entre 1 y 200
 */

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REGEX_CELULAR_PE = /^9\d{8}$/;

function marcarError(input, divError, mensaje) {
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  divError.textContent = mensaje;
}

function marcarValido(input, divError) {
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  divError.textContent = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-contacto-tunki');
  if (!form) return;

  const inputNombre = document.getElementById('nombre');
  const inputCorreo = document.getElementById('correo');
  const inputCelular = document.getElementById('celular');
  const selectTipo = document.getElementById('tipo-cliente');
  const selectProducto = document.getElementById('producto-interes');
  const grupoKilos = document.getElementById('grupo-kilos');
  const inputKilos = document.getElementById('kilos-mes');
  const inputMensaje = document.getElementById('mensaje');
  const respuestaBox = document.getElementById('respuesta-formulario');

  // Preseleccionar producto si viene desde catalogo.html?producto=...
  const params = new URLSearchParams(window.location.search);
  const productoUrl = params.get('producto');
  if (productoUrl && selectProducto) {
    const existe = Array.from(selectProducto.options).some((opt) => opt.value === productoUrl);
    if (existe) {
      selectProducto.value = productoUrl;
    }
  }

  // Mostrar u ocultar campo "Kilos estimados por mes" según tipo de cliente
  function actualizarVisibilidadKilos() {
    const esCafeteria = selectTipo.value === 'cafeteria';
    grupoKilos.hidden = !esCafeteria;
    inputKilos.required = esCafeteria;
    if (!esCafeteria) {
      inputKilos.value = '';
      inputKilos.classList.remove('is-invalid', 'is-valid');
      document.getElementById('error-kilos').textContent = '';
    }
  }

  selectTipo.addEventListener('change', actualizarVisibilidadKilos);
  actualizarVisibilidadKilos();

  // Validación al enviar
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    respuestaBox.textContent = '';
    let formularioValido = true;

    // 1. Validar nombre
    const nombreVal = inputNombre.value.trim();
    if (nombreVal.length < 3) {
      marcarError(inputNombre, document.getElementById('error-nombre'), 'Ingresa tu nombre completo (mínimo 3 caracteres).');
      formularioValido = false;
    } else {
      marcarValido(inputNombre, document.getElementById('error-nombre'));
    }

    // 2. Validar correo
    const correoVal = inputCorreo.value.trim();
    if (!REGEX_CORREO.test(correoVal)) {
      marcarError(inputCorreo, document.getElementById('error-correo'), 'Ingresa un correo electrónico válido (ejemplo@dominio.com).');
      formularioValido = false;
    } else {
      marcarValido(inputCorreo, document.getElementById('error-correo'));
    }

    // 3. Validar celular de 9 dígitos que empieza con 9
    const celularVal = inputCelular.value.trim();
    if (!REGEX_CELULAR_PE.test(celularVal)) {
      marcarError(inputCelular, document.getElementById('error-celular'), 'El celular debe tener 9 dígitos y empezar con 9.');
      formularioValido = false;
    } else {
      marcarValido(inputCelular, document.getElementById('error-celular'));
    }

    // 4. Validar producto de interés
    if (!selectProducto.value) {
      marcarError(selectProducto, document.getElementById('error-producto'), 'Selecciona un producto o plan de interés.');
      formularioValido = false;
    } else {
      marcarValido(selectProducto, document.getElementById('error-producto'));
    }

    // 5. Validar kilos solo si es cafetería (entero de 1 a 200)
    if (selectTipo.value === 'cafeteria') {
      const kilosNum = Number(inputKilos.value);
      if (!Number.isInteger(kilosNum) || kilosNum < 1 || kilosNum > 200) {
        marcarError(inputKilos, document.getElementById('error-kilos'), 'Ingresa una cantidad entera entre 1 y 200 kg al mes.');
        formularioValido = false;
      } else {
        marcarValido(inputKilos, document.getElementById('error-kilos'));
      }
    }

    // 6. Validar mensaje
    const mensajeVal = inputMensaje.value.trim();
    if (mensajeVal.length < 10) {
      marcarError(inputMensaje, document.getElementById('error-mensaje'), 'Escribe un mensaje de al menos 10 caracteres.');
      formularioValido = false;
    } else {
      marcarValido(inputMensaje, document.getElementById('error-mensaje'));
    }

    if (!formularioValido) {
      const primerInvalido = form.querySelector('.is-invalid');
      if (primerInvalido) primerInvalido.focus();
      return;
    }

    // Simulación de envío exitoso (alcance estático R03 / 2.1)
    respuestaBox.className = 'alert alert-success';
    const tituloOk = document.createElement('strong');
    tituloOk.textContent = `¡Gracias, ${nombreVal}! Hemos recibido tu consulta sobre "${selectProducto.value}".`;
    const detalleOk = document.createElement('p');
    detalleOk.className = 'mb-0 mt-1 small';
    detalleOk.textContent = 'Simulación académica: nos comunicaremos al número ' + celularVal + ' dentro de nuestro horario de atención.';

    respuestaBox.appendChild(tituloOk);
    respuestaBox.appendChild(detalleOk);

    form.reset();
    actualizarVisibilidadKilos();
    form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
  });
});