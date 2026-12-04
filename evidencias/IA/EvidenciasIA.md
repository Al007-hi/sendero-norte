Fecha	Herramienta	Prompt (resumen)	Qué aprendí	Cómo lo verifiqué	Qué modifiqué yo
12/10	Gemini	Explicar HTML semántico y formular 3 preguntas.	La diferencia entre la estructura para máquinas y el diseño para usuarios.	Validador W3C y documentación de MDN.	Redacté las respuestas con mis propias palabras.
14/10	Gemini	Simular un consultor web y detectar carencias del proyecto.	Que faltaban advertencias de seguridad y gestión de errores de red.	Guía de proyectos de ASIX.	Añadí el aviso de riesgo y notas sobre el servidor local.
16/10	Gemini	Evaluar la accesibilidad y usabilidad del menú.	La importancia de utilizar nombres concretos, como "Calculadora de Peso".	Prueba presencial con un usuario novato.	Modifiqué el texto del enlace en el menú y el sitemap.
17/10	Copilot	Generar una cabecera con un menú accesible.	El uso de atributos aria-expanded y enlaces de salto de navegación.	Validador HTML de W3C (validator.w3.org).	Ajusté las clases CSS y el nombre de los archivos.
18/10	Copilot	Encontrar 5 errores de accesibilidad en un código de prueba.	Cómo una cabecera desordenada o un enlace ambiguo perjudican la web.	Extensión WAVE y lector de pantalla.	Corregí los enlaces y reordené los encabezados de H1 a H3.
19/10	Gemini	Simular un lector de pantalla sobre la tabla comparativa.	Que th scope="row" es vital para relacionar datos horizontalmente.	Panel de accesibilidad de Chrome.	Añadí un contenedor con desplazamiento horizontal.
20/10	Gemini	Hacer una revisión crítica sobre la transformación de tablas en div.	Que la IA a veces prioriza lo visual y destruye la semántica.	Especificación WCAG 2.1 de W3C.	Rechacé los div y mantuve las etiquetas tabulares nativas.






# Registro de Asistencia con IA - Entrega 04

- **Herramienta utilizada**: Asistente LLM (Gemini).
- **Objetivo**: Trasladar el patrón técnico del formulario KDP Manager al dominio específico de Sendero Norte, definiendo el diccionario de datos y la implementación accesible de validaciones HTML5/JS.
- **Validación manual realizada**:
  - Comprobación de sintaxis y renderizado en navegador de `equipamiento-alta.html` y `equipamiento-edicion.html`.
  - Pruebas de disparo de restricciones: campo vacío (`valueMissing`), expresión regular SKU (`patternMismatch`), y rango de peso (`rangeOverflow`/`rangeUnderflow`).
  - Verificación del comportamiento del atributo `readonly` en la edición. 

  -**Ayuda con el CSS**: Por favor ayudame a hacer el css para el formulario.