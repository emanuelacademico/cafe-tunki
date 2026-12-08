# Café Tunki — Sitio Web Institucional y Catálogo

Proyecto final del curso **Desarrollo Web I** (IESTP «María Rosario Araoz Pinto»).  
**Empresa ficticia:** Café Tunki (tostaduría de café de especialidad en Miraflores, Lima).

## Estructura del sitio (7 páginas)
- `index.html`: Página de inicio con propuesta de valor, categorías y calculadora interactiva «¿Cuánto café necesito?».
- `nosotros.html`: Historia familiar desde 2016, mapa descriptivo de zonas de cultivo y proceso de tostado en 4 pasos.
- `catalogo.html`: Catálogo dinámico de 12 productos cargado desde `data/productos.json` con filtro doble (categoría y molienda).
- `galeria.html`: Mosaico de 8 fotografías en CSS Grid con lightbox accesible por teclado.
- `testimonios.html`: Carrusel con 4 testimonios de ejemplo rotulados como ficticios.
- `faq.html`: Acordeón con 6 preguntas frecuentes sobre molienda, envíos y suscripciones.
- `contacto.html`: Formulario con validaciones nativas y Regex en JavaScript, ubicación y enlace a WhatsApp.

## Tecnologías utilizadas
- HTML5 semántico (W3C)
- CSS3 (Variables de marca, Flexbox, CSS Grid, enfoque mobile-first)
- Bootstrap 5.3
- JavaScript ES6+ (DOM sin `innerHTML`, `fetch`, expresiones regulares)

## Declaración ética y uso de Inteligencia Artificial (R13)
En cumplimiento de las normas del curso:
1. **Imágenes:** Todas las fotografías del sitio son ilustraciones de referencia generadas con IA sin personas identificables ni marcas registradas, optimizadas a formato WebP.
2. **Textos y código:** Se utilizó asistencia de IA para redactar las descripciones de los 12 ítems del catálogo, textos `alt` y estructura base del código. Todo el contenido fue revisado y verificado por el equipo para
3. garantizar contraste WCAG AA, ausencia de promesas médicas o premios inventados, y cumplimiento estricto de los criterios de aceptación.
4. **Testimonios:** Todos los testimonios mostrados en `testimonios.html` están rotulados explícitamente como ejemplos ficticios.
