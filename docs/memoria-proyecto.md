Nombre y eslogan	Sendero Norte – Autosuficiencia técnica y divulgación responsable en la naturaleza.


Descripción en una frase	Portal web técnico y accesible dedicado a la formación en bushcraft, protocolos de emergencia y análisis riguroso de equipamiento para actividades al aire libre.


Público objetivo	Practicantes de senderismo, acampada, bushcraft y actividades de montaña (desde nivel iniciación hasta avanzado) interesados en la autosuficiencia y la seguridad en el medio natural.


Objetivo principal	Dotar al usuario de conocimientos prácticos contrastados de campo y herramientas interactivas (catálogo filtrable y calculadora de carga) desarrollados bajo estándares web semánticos y accesibles.


Menú principal	6 elementos troncales: Inicio (index.html), Equipo (equipo.html), Fuego y Refugio (tecnicas-fuego.html), Primeros Auxilios (primeros-auxilios.html), Calculadora de Peso (calculadora-peso.html) y Contacto (contacto.html).


Las 10 páginas	index.html, equipo.html, cuchillo-mora.html, tecnicas-fuego.html, refugios.html, primeros-auxilios.html, comparativa-acero.html, calculadora-peso.html, contacto.html y aviso-legal.html.


Funcionalidades imprescindibles	Menú responsive accesible con botón hamburguesa (aria-expanded), carga y filtrado dinámico del catálogo mediante JavaScript (fetch), calculadora de peso de mochila en tiempo real y formulario de contacto validado con reporte accesible de errores.


Datos JSON / XML / RSS	:
JSON: data/equipo.json (inventario de productos con pesos, fotos y categorías).


XML: data/materiales.xml con validación DTD y consultas XPath.


RSS: feed.xml con 3 novedades iniciales sobre técnicas y guías de campo.

Paleta y tipografías	
Colores: Fondo #1F2421, Tarjetas #2D3A34, Texto #E0E6ED, Acento ámbar #D97706 (contraste > 4.5:1 / 10.8:1 en texto base).


Fuentes: Montserrat (títulos/encabezados) y Open Sans (cuerpo y lectura continua).

Estructura de carpetas	Raíz con los 10 archivos .html y feed.xml; subcarpetas: css/ (estilos.css, normalice.css), js/ (main.js, catalogo.js, calculadora.js), img/ (equipo/, esquemas/, logo.svg), data/ (equipo.json, materiales.xml, materiales.dtd) y evidencias/.

## 6. Entrega 04: Formulario principal de entrada y edición de datos

### 6.1 Adaptación del patrón KDP Manager al dominio
Se toma como referencia el patrón técnico del formulario de "Obra" de KDP Author Manager (CRUD central con validación en cliente) y se traslada al dominio de **Sendero Norte** mediante la entidad **Ficha de Equipamiento (`GearItem`)**.

### 6.2 Decisiones técnicas
- **Separación de responsabilidades**: Archivos dedicados para alta (`equipamiento-alta.html`) y edición (`equipamiento-edicion.html`), compartiendo la misma hoja de estilos (`css/estilos-formulario.css`) y el script de validación (`js/validacion.js`).
- **Inmutabilidad de clave primaria**: En el formulario de edición, el campo `item_id` se mantiene como `readonly` para garantizar la integridad referencial del inventario.
- **Validación robusta nativa + JS**: Uso combinado de atributos HTML5 (`required`, `minlength`, `maxlength`, `min`, `max`, `pattern`) junto a la API `ValidityState` de JavaScript para proporcionar mensajes contextualizados en español en vez de los textos por defecto del navegador.
- **Accesibilidad (a11y)**: Asociación explícita `label` con `id`, uso de `fieldset`/`legend`, y descripciones de error y ayuda comunicadas a lectores de pantalla mediante `aria-describedby` y `aria-live="polite"`.











































Bloque A. Identidad y propósito del sitio
1. ¿Cuál es el nombre de tu sitio web y por qué lo has elegido? Propón también un eslogan de máximo 10 palabras.

Nombre: Wilderness Craft: Breath of the Wild.

Justificación: Se inspira en la conexión con la naturaleza agreste y en la exploración libre en entornos silvestres. Evoca el respeto por el medio ambiente y la autosuficiencia en la intemperie.

Eslogan: Técnicas profesionales, equipo esencial y supervivencia en la naturaleza. (9 palabras).

2. Describe en 3–4 frases qué es tu web, como si se lo explicaras a alguien que no conoce el tema.

Wilderness Craft es una plataforma web formativa orientada a la vida en el medio natural y las técnicas de supervivencia no invasivas (bushcraft). En ella se enseñan procedimientos básicos como la obtención de agua, la creación de fuego o el montaje de refugios mediante guías paso a paso accesibles para cualquier persona. Además, cuenta con catálogos detallados de flora y herramientas que permiten consultar información rigurosa sobre el terreno, incluso de forma estructurada para su uso sin conexión.

3. ¿Qué problema, necesidad o curiosidad resuelve tu sitio? ¿Por qué merece existir?

Resuelve la dispersión y falta de fiabilidad de la información sobre supervivencia en internet, donde abundan mitos peligrosos (como técnicas de fuego inviables o confusiones con plantas tóxicas). Merece existir porque centraliza conocimientos prácticos contrastados con un enfoque de seguridad y mínimo impacto medioambiental, facilitando datos ordenados y descargables para quienes salen a la naturaleza.

4. ¿Cuál es el objetivo principal de la web (informar, enseñar, vender, inscribir, comparar, entretener…)? Indica además dos objetivos secundarios.

Objetivo principal: Enseñar técnicas prácticas de bushcraft y supervivencia responsable mediante explicaciones directas y recursos visuales estructurados.

Objetivos secundarios:

Comparar técnicamente herramientas y materiales de acampada (aceros, tipos de filo, resistencia de cordajes y lonas impermeables).

Proveer una base de datos descargable en formatos estándar para consulta en campo sin necesidad de cobertura telefónica.

5. ¿Qué quieres que haga un visitante en los primeros 30 segundos? ¿Qué acción final esperas de él (leer, contactar, descargar, reservar…)?

Primeros 30 segundos: Que identifique claramente las áreas clave mediante la cabecera (técnicas de fuego/refugio o identificación de flora) y acceda a un manual de iniciación o a la tabla comparativa de equipo esencial.

Acción final: Descargar la ficha técnica o la lista básica de equipo, o enviar una consulta específica a través del formulario de contacto para proponer una nueva técnica o planta.

6. ¿Qué te diferencia de otras webs sobre el mismo tema? Cita al menos dos webs similares y qué mejorarías.

Webs similares de referencia: Portales como Bushcraft Spain (centrado en la venta de material y artículos de blog) y foros/webs anglosajonas de supervivencia como Survive Outdoors.

Diferenciación y mejoras: Muchas webs existentes son tiendas disfrazadas o blogs caóticos con publicidad invasiva. Wilderness Craft prioriza la arquitectura de información limpia, la accesibilidad semántica, fichas técnicas normalizadas y la disponibilidad de datos en bruto (tablas accesibles y formatos abiertos) sin sobrecarga publicitaria.

7. ¿Quién es el responsable del sitio (autor, entidad ficticia o real) y cómo se presenta ante el visitante?

El responsable es un educador ambiental y divulgador de técnicas tradicionales de montaña. Se presenta en la página de inicio y en el pie mediante una breve declaración de autoría, detallando su compromiso con la seguridad, la preservación del entorno y el apego al rigor técnico.

8. ¿Qué tono de comunicación usarás (formal, cercano, técnico, divertido)? Justifícalo según el público.

Un tono cercano pero riguroso y técnico. La supervivencia y el uso de herramientas cortantes o plantas silvestres conllevan riesgos reales para la salud; por tanto, las explicaciones deben ser estrictas, claras y sin ambigüedades, manteniendo al mismo tiempo un lenguaje empático y didáctico que no intimide al principiante.














Bloque B. Público objetivo


1. Describe a tu usuario tipo (persona ficticia): edad, profesión, conocimientos previos del tema, dispositivo que usa y para qué visitaría la web.

Nombre ficticio: Carlos, 28 años, técnico de soporte informático.

Conocimientos previos: Aficionado a hacer rutas de senderismo de fin de semana, pero novato en pernocta y técnicas de vivac.

Dispositivo:  teléfono móvil 

Motivo de visita: Quiere aprender a montar un tarp (toldo) correctamente y saber qué cuchillo básico comprar para no gastar dinero en herramientas innecesarias.

2. Describe un segundo perfil de usuario distinto al primero (por ejemplo, un principiante frente a un experto).

Nombre ficticio: Elena, 42 años, guía de montaña y monitora de actividades al aire libre.

Conocimientos previos: Avanzados; conoce nudos, protocolos de emergencia y orientación con brújula.

Dispositivo: Portátil o tablet desde casa para documentarse y preparar fichas didácticas para sus grupos.

Motivo de visita: Busca comparar fichas botánicas estructuradas y descargar datos técnicos de equipo para contrastar especificaciones de materiales ligeros.

3. ¿Qué dudas o preguntas tendrá este usuario al llegar? Escribe al menos 5.

¿Qué herramienta básica de corte es obligatoria y legal llevar en la mochila?

¿Cómo encender fuego con pedernal si las ramas están húmedas por la lluvia?

¿Cuál es la diferencia entre un refugio tipo A-Frame y una configuración en cuña con lona?

¿Cómo sé con seguridad si una planta silvestre es comestible o altamente tóxica?

¿Puedo consultar o descargar estas fichas para verlas en el monte si no tengo cobertura?

4. ¿Qué necesidades de accesibilidad debes considerar (baja visión, daltonismo, navegación con teclado, lectores de pantalla, conexiones lentas)?

Contraste de color alto: El texto sobre fondos naturales debe superar la proporción 4.5:1 exigida por WCAG para que sea legible en exteriores con luz solar directa o por usuarios con baja visión.

No depender únicamente del color: Al indicar toxicidad de plantas o dificultad de técnicas, se combinarán iconos/texto además de colores para usuarios con daltonismo.

Navegación completa por teclado: Enfoque visible (:focus-visible) y enlace directo "Saltar al contenido principal".

Lectores de pantalla: Textos alternativos descriptivos en esquemas de nudos y tablas con <th> y atributos scope para que la lectura de datos sea comprensible.

Optimización de recursos: Imágenes ligeras y HTML semántico puro para usuarios con conexiones móviles rurales o lentas.

5. ¿En qué idioma(s) estará la web? ¿Qué implica para el atributo lang y el contenido?
La web estará en castellano. Implica declarar <html lang="es"> en la raíz de cada página para que los sintetizadores de voz y lectores de pantalla configuren la fonética española de forma automática, evitando pronunciaciones erróneas. Los términos técnicos en inglés (como batoning o full tang) se marcarán oportunamente con <span lang="en"> si es preciso.

6. ¿Se usará más desde móvil o desde ordenador? ¿Qué cambia en tu diseño por ello?
Se usará mayoritariamente desde dispositivos móviles, dado el contexto de consulta al aire libre o durante los preparativos de ruta. Esto exige un diseño Mobile First: menú accesible tipo hamburguesa o apilado que no entorpezca la pantalla, botones táctiles con tamaño mínimo de interacción de 44x44px, tipografía legible sin necesidad de zoom y tablas con desplazamiento horizontal o adaptación en tarjetas para pantallas estrechas.












Bloque C. Contenidos y las 10 páginas
1. Lista las 10 páginas con nombre de archivo, título visible y objetivo en una frase
index.html – Sendero Norte: Portal de Bushcraft y Autosuficiencia

Objetivo: Introducir la plataforma al practicante, fijar los principios éticos de impacto cero y canalizar el acceso a las guías esenciales y herramientas.

equipo.html – Catálogo de Equipo Esencial de Campo

Objetivo: Presentar y filtrar de forma dinámica el inventario técnico de material de acampada y corte para planificar salidas seguras.

cuchillo-mora.html – Ficha Técnica: Morakniv Garberg Carbon

Objetivo: Detallar las características mecánicas, dimensiones y pruebas de resistencia del cuchillo enterizo como herramienta de corte principal.

tecnicas-fuego.html – Guía de Métodos de Encendido y Gestión del Fuego

Objetivo: Enseñar protocolos escalonados de ignición por fricción y chispa minimizando el riesgo de incendios forestales.

refugios.html – Diseño y Montaje de Refugios con Tarp

Objetivo: Instruir en la configuración geométrica de toldos y nudos de anclaje según la dirección del viento y la lluvia.

primeros-auxilios.html – Protocolo de Emergencia y Botiquín Individual (IFAK)

Objetivo: Guiar en la estabilización primaria de traumatismos, cortes y cambios térmicos en entornos aislados sin cobertura sanitaria inmediata.

comparativa-acero.html – Tabla Comparativa de Aceros para Cuchillería

Objetivo: Comparar la composición, dureza y retención de filo entre aleaciones inoxidables y al carbono para facilitar la elección de herramientas.

calculadora-peso.html – Calculadora de Carga y Peso Base de Mochila

Objetivo: Permitir al usuario sumar el peso de su equipamiento para comprobar que no sobrepasa el límite biomecánico recomendado del 20% de su peso corporal.

contacto.html – Contacto Técnico y Reporte de Rutas

Objetivo: Proveer un canal accesible y validado para que la comunidad envíe dudas sobre material o reporte incidencias en zonas de monte.

aviso-legal.html – Aviso Legal, Política de Privacidad y Descargo de Responsabilidad

Objetivo: Informar del tratamiento conforme al RGPD de los datos de contacto y advertir legalmente de la exención de responsabilidad civil ante prácticas peligrosas.

2. Contenido concreto y recursos incluidos por página
index.html: Contiene la cabecera temática, una sección hero con llamada a la acción hacia las guías de fuego, un bloque con los 3 principios Leave No Trace y 3 tarjetas resumen. Incluye imágenes WebP optimizadas y enlaces relativos a las secciones troncales.

equipo.html: Muestra una interfaz de catálogo interactivo que renderiza tarjetas de producto. Incluye una botonera de filtros por categoría (corte, fuego, refugio), una barra de búsqueda y un contenedor DOM que se rellena asíncronamente desde data/equipo.json.

cuchillo-mora.html: Presenta el despiece anatómico del filo, tabla de especificaciones métricas, lista de pros/contras en campo y consejos de mantenimiento. Incorpora una galería de 3 fotografías macro (vaciado scandi, lomo a 90º, funda) con etiquetas <figure> y <figcaption>.

tecnicas-fuego.html: Expone el triángulo del fuego en monte, clasificación de yescas y secuencia de combustión. Integra un diagrama vectorial SVG del nudo de arco de fricción (bow drill), una tabla comparativa de maderas resinosas y una caja de advertencia legal sobre vedas de fuego.

refugios.html: Detalla 4 configuraciones con tarp (en A, diamante, cobertizo, vivac cerrado). Incluye diagramas SVG con los ángulos de tensión, esquemas de nudos paso a paso (ballestrinque, prusik) y una tabla de resistencia a ráfagas de viento.

primeros-auxilios.html: Desarrolla el algoritmo de triage MARCH para áreas remotas y el inventario del botiquín. Contiene una lista interactiva de verificación (checklist HTML), una tabla de apósitos hemostáticos y teléfonos de auxilio internacional (112 / radio canal 7-7).

comparativa-acero.html: Ofrece un texto introductorio sobre tratamientos térmicos y una tabla de datos completa. Incluye 6 columnas estructuradas (<thead>, <tbody>, cabeceras scope) con índices de dureza Rockwell HRC, resistencia al óxido y facilidad de afilado.

calculadora-peso.html: Incorpora una utilidad de cálculo de carga. Contiene un formulario con 5 campos de entrada numérica (<input type="number">), un botón de cálculo, un medidor visual de estado (<meter>) y un bloque textual donde JS imprime el diagnóstico de carga.

contacto.html: Alberga un formulario de comunicación directa. Presenta campos para nombre, correo, nivel de experiencia mediante <select>, campo amplio <textarea>, casilla obligatoria para RGPD y un contenedor accesible aria-live para mensajes de estado.

aviso-legal.html: Recoge el articulado legal exigido por la LSSI-CE y el RGPD. Contiene bloques de texto estructurados con encabezados jerárquicos, datos de contacto del titular del proyecto académico y una cláusula de descargo de responsabilidad civil sobre el uso de herramientas de corte.

3. Entidad central del proyecto (Ficha técnica)
La entidad central es la Ficha Técnica de Herramienta de Campo, implementada en cuchillo-mora.html. Contiene:

Identificador de inventario: EQ-001.

Denominación y fabricante: Morakniv Garberg Carbon (Mora, Suecia).

Tipología y construcción: Cuchillo enterizo (full tang) de hoja fija.

Dimensiones físicas: Longitud total (229 mm), longitud de hoja (109 mm), grosor (3.2 mm), peso con funda (272 g).

Materiales y metalurgia: Acero al carbono C100 con recubrimiento DLC (Diamond-Like Carbon) y dureza 58-60 HRC.

Perfil de filo: Vaciado escandinavo (scandi grind) a cero con lomo afilado a 90° apto para raspar ferrocerio.

Seguridad y uso operativo: Sistema de retención en funda de polímero, rango térmico operativo (-20 °C a 50 °C) y aptitud para desbaste y batoning.

4. Páginas de listado vs. páginas de detalle
Página de listado: equipo.html actúa como catálogo general, desplegando un grid con tarjetas sintéticas (nombre, categoría, peso y foto miniatura).

Páginas de detalle: cuchillo-mora.html (y análogas de herramientas) despliegan el análisis minucioso y la tabla de especificaciones completas.

Conexión entre sí: Cada tarjeta en equipo.html incorpora un hipervínculo contextual (<a href="cuchillo-mora.html" class="btn">Ver ficha técnica completa</a>), mientras que la página de detalle implementa migas de pan en la cabecera (Inicio > Catálogo de Equipo > Morakniv Garberg) y un botón de retorno inferior (← Volver al catálogo) para mantener la orientación del usuario sin forzar el botón de retroceso del navegador.

5. Contenido repetido (Plantilla común)
Cabecera (<header>): Se compone del enlace accesible de salto (.skip-link), el imagotipo vectorial de Sendero Norte (icono de refugio enlazado a index.html), el título del portal en <span> y el contenedor <nav> con la lista desordenada <ul> de los 6 enlaces troncales. Será idéntica en las 10 páginas para garantizar consistencia.

Pie de página (<footer>): Integra tres columnas estructuradas con enlaces secundarios (Aviso legal, Política de cookies, Accesibilidad), el enlace al archivo XML de sindicación (feed.xml), la identificación de autoría académica y la marca de actualización (Revisión técnica: Octubre 2026). Se mantiene invariable en todas las páginas.

6. Autoría de textos y fuentes externas
Textos propios: Todo el contenido instruccional de fuego, refugios, primeros auxilios, análisis de herramientas y microcopia de la interfaz está redactado de manera original con base en experiencia práctica.

Fuentes externas y licencias:

Principios Leave No Trace (Center for Outdoor Ethics): Citados bajo excepción de cita con fines educativos y enlace a la fuente matriz.

Fichas metalúrgicas de Sandvik Materials Technology: Datos objetivos de composición atómica y dureza de aceros industriales (datos de dominio público técnico sin derechos privativos).

Protocolo MARCH de medicina en áreas remotas: Adaptación pedagógica de las directrices del Wilderness Medical Society (WMS), debidamente referenciadas en el pie del artículo.

7. Banco de imágenes, procedencia y citación
Imágenes propias (60%): Fotografías reales en alta resolución de herramientas de corte, nudos de paracord y pruebas de ignición tomadas en exteriores. Se alojan en local en formato WebP.

Recursos externos CC0 (40%): Imágenes complementarias de paisajes montañosos y vegetación silvestre descargadas de Wikimedia Commons y Unsplash bajo licencias de Dominio Público / Creative Commons Zero.

Forma de citación: Todas las imágenes se insertan con la etiqueta semántica <figure> y un <figcaption> visible al pie indicando la fuente y tipo de licencia (ejemplo: <figcaption>Fotografía: Autoría propia / Licencia CC BY-SA 4.0</figcaption>).

8. Contenido estático vs. Contenido dinámico (JSON)
Contenido estático: Todos los textos doctrinales, normativas de seguridad, guías de refugios y el marco legal de index.html, tecnicas-fuego.html, refugios.html y aviso-legal.html. Se codifican en HTML puro porque su información es estable en el tiempo.

Contenido dinámico (JSON): El catálogo de productos en data/equipo.json. Los datos de precios, pesos, disponibilidad y categorías se gestionan de forma estructurada e independiente del marcado, permitiendo que JavaScript (catalogo.js) los descargue mediante fetch() y los pinte o filtre sin duplicar código HTML.

9. Información siempre visible
En la parte superior: El nombre del portal web, el logotipo corporativo (identidad visual permanente) y los accesos directos del menú principal para navegación continua.

En la parte inferior: El enlace directo a contacto.html, el enlace de obligatoriedad legal a aviso-legal.html, la autoría institucional y la fecha de última actualización del portal para certificar la vigencia del contenido.

10. Jerarquía semántica de encabezados (H1, H2, H3)
Esquema 1: cuchillo-mora.html
h1: Morakniv Garberg Carbon: Análisis de Campo y Resistencia

h2: Especificaciones Técnicas y Materiales

h3: Composición del Acero C100 y Dureza HRC

h3: Geometría del Vaciado Escandinavo a Cero

h2: Pruebas Operativas de Resistencia

h3: Trabajo Pesado: Batoning y Desbaste en Seco

h3: Raspado de Ferrocerio con Lomo a 90 Grados

h2: Protocolo de Mantenimiento Preventivo

Esquema 2: tecnicas-fuego.html
h1: Métodos de Encendido y Pirotecnia de Emergencia

h2: Fundamentos de la Combustión en Entornos Húmedos

h3: Selección y Preparación de Yescas Naturales

h3: Escala de Calibres del Combustible

h2: Técnicas de Ignición por Fricción y Chispa

h3: Uso Técnico y Seguridad con Barra de Ferrocerio

h3: Fricción con Arco y Varilla (Bow Drill)

h2: Seguridad Ambiental y Extinción Total de Residuos













Bloque D. Menú de navegación
1. Menú principal definitivo (Primer nivel: 6 elementos)
Inicio → index.html

Equipo → equipo.html

Fuego y Refugio → tecnicas-fuego.html

Primeros Auxilios → primeros-auxilios.html

Calculadora → calculadora-peso.html

Contacto → contacto.html

2. Justificación del orden y criterio seguido
El menú sigue un criterio de flujo lógico de preparación del montañero: primero descubre la plataforma (Inicio), selecciona su material técnico (Equipo), aprende las técnicas básicas de supervivencia térmica (Fuego y Refugio), asimila los protocolos de contingencia vital (Primeros Auxilios), verifica el peso de su mochila antes de partir (Calculadora) y dispone del canal para resolver dudas (Contacto).

3. Submenús y páginas que agrupan
Para evitar saturar la barra superior, se incorporan dos submenús desplegables en versión escritorio mediante CSS (:hover y :focus-within):

Bajo "Equipo": Agrupa Catálogo General (equipo.html), Ficha Técnica Cuchillo (cuchillo-mora.html) y Comparativa de Aceros (comparativa-acero.html), organizando las herramientas desde la vista general hasta el detalle técnico.

Bajo "Fuego y Refugio": Agrupa Técnicas de Fuego (tecnicas-fuego.html) y Montaje de Refugios (refugios.html), reuniendo los dos elementos troncales de la termorregulación en campamento.

4. Detección de la ubicación actual
El usuario sabrá en qué página se encuentra mediante tres refuerzos coordinados:

Clase activa en el menú: El enlace de la página cargada recibe la clase CSS .menu-activo (con fondo #2D3A34 y borde inferior de 3px en #D97706) y el atributo de accesibilidad aria-current="page".

Migas de pan (breadcrumbs): Un bloque <nav aria-label="Migas de pan"> ubicado bajo la cabecera indica la ruta jerárquica exacta.

Título H1 unívoco: El encabezado principal de la página reproduce el nombre conceptual del enlace pulsado.

5. Mecanismo de retorno al inicio
Desde cualquier punto del portal, el usuario puede retornar a la página de bienvenida haciendo clic sobre el logotipo o el nombre textual "Sendero Norte" situados en el extremo izquierdo de la cabecera (contenidos en <a href="index.html" aria-label="Volver a la página principal">). Adicionalmente, el enlace "Inicio" figura como primer elemento visible del menú de navegación.

6. Elementos del pie de página (footer)
El pie de página organiza la información de cierre en tres columnas:

Columna 1 (Identidad y ética): Resumen de la filosofía de conservación y autoría del proyecto integrador.

Columna 2 (Marco normativo): Enlaces a aviso-legal.html, mapa del sitio y declaración de accesibilidad web.

Columna 3 (Comunicación): Enlace directo a contacto.html, correo técnico simulado y botón de sindicación a feed.xml (RSS).

7. Comportamiento responsive en dispositivos móviles
En resoluciones menores a 768px, el menú horizontal se oculta con display: none y se activa un botón hamburguesa (#btn-menu) de 48x48px con el atributo aria-expanded="false".

Al pulsar el botón mediante JavaScript, la lista de enlaces se despliega verticalmente cubriendo el ancho de la pantalla con tipografía de 1.1rem y espaciados táctiles generosos.

Boceto estructural móvil:

Plaintext
+-----------------------------------+
| [Icono Refugio] SENDERO NORTE     |  
+-----------------------------------+
|  Cerrar menú                      |
|                                   |
|  • Inicio                         |
|  • Equipo (v)                     |
|      - Catálogo general           |
|      - Ficha de corte             |
|      - Comparativa de aceros      |
|  • Fuego y Refugio (v)            |
|  • Primeros Auxilios              |
|  • Calculadora de Peso            |
|  • Contacto                       |
+-----------------------------------+

8. Navegación exclusiva con teclado y salto al contenido
Se implementa un enlace de salto como primer elemento del DOM: <a href="#contenido-principal" class="skip-link">Saltar al contenido principal</a>, invisible en reposo y mostrado en pantalla al recibir el foco del teclado.

Todos los elementos interactivos del menú son enlaces nativos <a> o botones <button> accesibles mediante tabulación secuencial (Tab / Shift+Tab).

Se define en CSS la pseudo-clase :focus-visible con un contorno contrastado de 3px sólido en color ámbar (#D97706) con un desfase de 2px para certificar visualmente la posición del foco.

9. Mapa del sitio (Sitemap) en forma de árbol
Plaintext
index.html (Inicio)
│
├── equipo.html (Catálogo de Material)
│   ├── cuchillo-mora.html (Ficha Detalle: Garberg)
│   └── comparativa-acero.html (Tabla Comparativa de Aceros)
│
├── tecnicas-fuego.html (Técnicas de Fuego)
│   └── refugios.html (Construcción con Tarp)
│
├── primeros-auxilios.html (Protocolo de Trauma e IFAK)
│
├── calculadora-peso.html (Herramienta de Carga de Mochila)
│
├── contacto.html (Formulario de Soporte y Reportes)
│
└── aviso-legal.html (Marco Legal y RGPD)
10. Validación de etiquetas con usuario ajeno
Sujeto de prueba: Persona adulta sin experiencia previa en senderismo ni actividades al aire libre.

Resultados e interpretaciones observadas:

Al leer "Equipo", identificó inmediatamente herramientas y tiendas de campaña.

Al leer "Fuego y Refugio", dedujo que enseñaría a protegerse del frío y hacer fuego para cocinar.

Al leer únicamente "Calculadora", preguntó si servía para calcular distancias o calorías; a raíz de esta prueba, se modificó la etiqueta en el menú por "Calculadora de Peso" para erradicar cualquier ambigüedad semántica.

11. Conteo de clics de navegación
A 1 clic: equipo.html, tecnicas-fuego.html, primeros-auxilios.html, calculadora-peso.html, contacto.html (todas presentes en el primer nivel del menú).

A 2 clics: cuchillo-mora.html, comparativa-acero.html, refugios.html (accesibles desde los desplegables de primer nivel o desde sus páginas madre) y aviso-legal.html (desde el pie de página).

Comprobación: Ninguna página del proyecto requiere 3 o más clics para ser alcanzada desde la portada.














Bloque E. Funcionalidades1. Clasificación MoSCoW de funcionalidadesMust have (Imprescindibles):Menú responsivo con botón hamburguesa accesible y soporte para teclado.Formulario de contacto con validación sintáctica HTML5 y control de eventos JS.Carga asíncrona y renderizado dinámico de tarjetas de inventario desde data/equipo.json.Tabla semántica estructurada de comparación metalúrgica en comparativa-acero.html.Should have (Deseables):Filtro interactivo de productos por categoría en equipo.html sin recarga de página.Calculadora de peso de mochila en tiempo real con diagnóstico visual en calculadora-peso.html.Canal de sindicación XML (feed.xml) válido para agregadores de noticias.Could have (Opcionales):Conmutador de modo oscuro/claro guardado en localStorage.Visor modal de diagramas de nudos a gran tamaño (lightbox en refugios.html).2. Tabla técnica de funcionalidadesNombreQué hacePáginaDatos necesariosTecnologíaMenú MóvilAbre y repliega el panel de navegación en pantallas estrechasTodasEstado de apertura (booleano)HTML5, CSS Flexbox, JS (DOM)Carga de CatálogoLee el inventario e inyecta tarjetas en el DOMequipo.htmlArchivo equipo.jsonJS (Fetch API, Templates), CSS GridFiltro de EquipoDiscrimina tarjetas visibles según la categoría clicadaequipo.htmlAtributo data-cat del botón y del JSONJS (Array.prototype.filter), DOMCalculadora BaseSuma pesos en gramos y califica la cargacalculadora-peso.htmlNúmeros enteros de los inputsHTML5 (<input type="number">), JSValidación FormularioVerifica datos obligatorios y confirma el envíocontacto.htmlTexto de inputs y estado del checkboxHTML5 Constraints API, JS (Events)3. Ficha del formulario de contacto (contacto.html)Tipo: Formulario de consulta técnica y reporte de incidencias en campo.Detalle de campos:Nombre y apellidos: <input type="text" id="nombre" name="nombre" required minlength="3"> (Obligatorio, mínimo 3 caracteres de texto alfabético).Correo electrónico: <input type="email" id="email" name="email" required> (Obligatorio, valida formato RFC 5322 con arroba y dominio).Nivel de experiencia: <select id="experiencia" name="experiencia" required> con opciones: Iniciación, Intermedio, Avanzado (Obligatorio).Mensaje: <textarea id="mensaje" name="mensaje" rows="5" required minlength="15"></textarea> (Obligatorio, longitud mínima de 15 caracteres).Aceptación legal: <input type="checkbox" id="privacidad" name="privacidad" required> (Obligatorio; debe estar tildado).4. Mensajes de validación del formularioMensaje de campo vacío o incompleto:"Por favor, completa este campo obligatorio con información válida antes de enviar el formulario."Mensaje de formato de correo erróneo:"La dirección de correo introducida no es válida. Asegúrate de incluir una arroba y un dominio correcto (ejemplo: nombre@servidor.com)."Mensaje de omisión de casilla RGPD:"Debes leer y marcar la casilla de aceptación de la política de privacidad para que podamos tramitar tu mensaje."Mensaje de confirmación de envío con éxito:"✓ Tu consulta ha sido enviada con éxito al equipo técnico de Sendero Norte. Te responderemos en un plazo máximo de 48 horas hábiles."5. Interacción JavaScript paso a paso: Filtro dinámico de materialAcción del usuario: El usuario pulsa con el ratón o activa con la tecla Enter el botón <button data-categoria="corte">Corte</button> en equipo.html.Captura del evento: El script catalogo.js captura el evento click, extrae el valor del atributo dataset.categoria y transfiere la clase CSS .activo al botón presionado.Procesamiento de datos: El script ejecuta una función de filtrado sobre el array de objetos cargado en memoria desde equipo.json, seleccionando aquellos cuya propiedad coincida con "corte" (o todos si se pulsó "Todos").Respuesta en pantalla: Se limpian los nodos hijos del contenedor #grid-catalogo y se inyectan las tarjetas filtradas con una transición CSS de opacidad de 200 ms, actualizando en paralelo un contador numérico accesible (aria-live) que anuncia el número de productos visibles.6. Archivo data/equipo.json (Ejemplo con 2 registros)JSON[
  {
    "id": "EQ-001",
    "nombre": "Morakniv Garberg Carbon",
    "categoria": "corte",
    "peso_gramos": 272,
    "material": "Acero al carbono C100 / DLC",
    "precio_estimado": 95.00,
    "disponible": true,
    "imagen": "img/equipo/garberg.webp",
    "enlace_detalle": "cuchillo-mora.html"
  },
  {
    "id": "EQ-002",
    "nombre": "Tarp Bushcraft 3x3",
    "categoria": "refugio",
    "peso_gramos": 480,
    "material": "Poliéster Ripstop 210T resinado",
    "precio_estimado": 45.50,
    "disponible": true,
    "imagen": "img/equipo/tarp-3x3.webp",
    "enlace_detalle": "refugios.html"
  }
]
7. Definición de la tabla comparativa (comparativa-acero.html)Relación que representa: Matriz físico-química de rendimiento de aceros industriales utilizados en herramientas de corte de supervivencia.Estructura tabular semántica:Columnas (6): Acero comercial (th scope="col"), Composición dominante, Dureza Rockwell, Resistencia al óxido, Retención de filo y Dificultad de afilado en campo.Filas: 4 filas de datos encabezadas cada una por su nombre técnico como cabecera de fila (th scope="row"): Carbono 1095, Sandvik 14C28N, Acero D2 y VG-10.Elemento caption: <caption class="sr-only">Comparativa de propiedades mecánicas entre aceros al carbono e inoxidables</caption>.8. Datos en XML y consultas XPathArchivo data/materiales.xml:XML<?xml version="1.0" encoding="UTF-8"?>
<materiales>
  <herramienta id="h01" categoria="corte">
    <nombre>Morakniv Garberg</nombre>
    <acero>C100</acero>
    <peso unidad="g">272</peso>
    <precio divisa="EUR">95.00</precio>
  </herramienta>
  <herramienta id="h02" categoria="fuego">
    <nombre>Ferrocerio Army</nombre>
    <acero>Mischmetal</acero>
    <peso unidad="g">50</peso>
    <precio divisa="EUR">18.50</precio>
  </herramienta>
</materiales>
Consulta XPath 1 (Obtener nombres de herramientas de corte):/materiales/herramienta[@categoria='corte']/nombre/text()Utilidad: Genera dinámicamente listados de corte descartando el resto de útiles.Consulta XPath 2 (Extraer herramientas de menos de 100 gramos):/materiales/herramienta[peso < 100]/nombreUtilidad: Discrimina elementos ultraligeros para confeccionar kits compactos.9. Novedades del canal RSS/Atom (feed.xml)Frecuencia de actualización: Mensual o coincidente con la publicación de una nueva guía o test de material.Tres novedades iniciales publicadas:Guía técnica: Cómo prevenir la fractura de un filo de acero carbono en invierno (Publicada: 2026-10-02).Esquemas de vientos: Amarre de toldo tarp ante temporales de lluvia y viento racheado (Publicada: 2026-10-10).Lanzamiento: Calculadora interactiva de peso base para salidas de fin de semana (Publicada: 2026-10-18).10. Recursos multimedia y alternativa textualContenido multimedia: Diagramas técnicos de nudos y perfiles de bisel en formato vectorial SVG, y fotografías de productos en formato WebP.Justificación informativa: No son adornos estéticos; el esquema vectorial del bisel escandinavo ilustra el ángulo exacto de 20º que debe mantenerse sobre la piedra de afilar, imposible de transmitir solo con texto.Alternativa accesible: Cada elemento cuenta con descripciones completas en su atributo alt (ejemplo: alt="Diagrama acotado del filo scandi mostrando un ángulo constante de 20 grados sin bisel secundario").11. Funcionalidades descartadas por alcance pedagógicoTienda online transaccional con pasarela bancaria: Se descarta por requerir protocolos de cifrado PCI-DSS, pasarela con backend dinámico en servidor y tratamiento fiscal que desbordan los límites del proyecto cliente.Comunidad abierta de comentarios con carga de imágenes: Se descarta para eludir la gestión de ataques por inyección (XSS/SQLi), autenticación de usuarios y costes de almacenamiento en servidor.12. Historias de usuario (Metodología ágil)Filtro de catálogo: "Como aficionado al senderismo quiero filtrar el catálogo por categorías para encontrar de forma rápida los elementos de refugio sin tener que revisar todo el inventario."Calculadora de peso: "Como senderista de fin de semana quiero sumar el gramaje de mi mochila en la calculadora para asegurarme de que no supero los 8 kilos de carga recomendados."Formulario validado: "Como usuario novato quiero enviar una consulta técnica con aviso inmediato de errores para certificar que mi mensaje ha llegado correctamente al equipo."13. Criterios de aceptación comprobablesCriterio para el filtro de catálogo (equipo.html):Dado que el catálogo muestra la totalidad de los artículos, cuando el usuario hace clic en el botón con etiqueta "Corte", entonces el contenedor oculta todas las tarjetas que no pertenezcan a esa categoría y el contador anuncia: "Mostrando 4 artículos de corte".Criterio para la calculadora (calculadora-peso.html):Dado que los campos están en blanco, cuando el usuario introduce los valores "1200", "800" y "950" y pulsa "Calcular", entonces el sistema suma los datos, muestra el texto "Peso total: 2.95 kg" y marca el medidor en verde bajo la etiqueta "Carga segura".Criterio de validación de correo (contacto.html):Dado que el usuario introduce "pedro.gonzalez" en el campo email, cuando presiona "Enviar mensaje", entonces el formulario detiene el envío, resalta el campo con un borde rojo de 2px y muestra bajo el input el mensaje de error: "Formato de correo no válido".

























Bloque F. Diseño visual y experiencia
1. Paleta de colores cromática
Fondo Principal (#1F2421): Verde pizarra ultra oscuro; actúa como lienzo general reduciendo la fatiga ocular y situando la temática en un entorno natural nocturno.

Fondo de Tarjetas (#2D3A34): Verde bosque grisáceo; se utiliza para delimitar cajas de contenido, tarjetas y encabezados secundarios respecto al fondo.

Texto de Lectura (#E0E6ED): Gris perla claro; proporciona un contraste suave y limpio evitando los deslumbramientos propios del blanco puro sobre fondos oscuros.

Acento Primario (#D97706): Ámbar tierra / fuego; reservado para botones de llamada a la acción, enlaces activos e indicadores de foco.

Acento de Alerta (#DC2626 / #84CC16): Rojo óxido para mensajes de error en formularios y verde lima para confirmaciones exitosas de envío.

2. Tipografías y escala modular
Tipografía de encabezados: 'Montserrat', sans-serif (peso 700 para H1, peso 600 para H2 y H3; aporta rigidez geométrica e impacto visual técnico).

Tipografía de texto base: 'Open Sans', sans-serif (peso 400 y 600; excelente legibilidad en bloques de lectura prolongada).

Escala tipográfica:

h1: 2.25rem (36px) con un interlineado de 1.2.

h2: 1.75rem (28px) con un interlineado de 1.3.

h3: 1.25rem (20px) con un interlineado de 1.4.

p y texto general: 1rem (16px) con un interlineado de 1.6.

Menú de navegación: 0.95rem (15.2px) con text-transform: uppercase y letter-spacing: 0.05em.

3. Verificación de contraste cromático (WCAG 2.1 AA)
Texto primario (#E0E6ED) sobre fondo oscuro (#1F2421): Alcanza un ratio de 10.8:1, superando el requisito exigido de 4.5:1 para texto normal y cumpliendo el nivel restrictivo AAA.

Botón de acción ámbar (#D97706) con texto: Al evaluarse con texto blanco puro daba 3.4:1 (insuficiente); se corrige fijando el texto del botón en el color de fondo oscuro (#1F2421), con lo que el contraste se sitúa en 5.2:1, cumpliendo holgadamente el criterio de conformidad AA.

4. Referencias visuales de inspiración
Morakniv (suecia / morakniv.se): Se toma su minimalismo industrial nórdico y la distribución limpia de tablas de especificaciones técnicas sin adornos innecesarios.

Ray Mears Woodlore (reino unido / raymears.com): Se rescata su tratamiento pedagógico de las destrezas de monte y el empleo de paletas de color basadas en tonos orgánicos de tierra y corteza.

Ultralight Outdoor Gear (reino unido / ultralightoutdoorgear.co.uk): Se asimila su rigor metodológico para mostrar el gramaje, volumen y características métricas de cada producto mediante listas técnicas estructuradas.

5. Wireframe de la página de inicio (index.html)
Versión Escritorio (Desktop)
Plaintext
+-----------------------------------------------------------------------+
| [LOGO] SENDERO NORTE    [Inicio] [Equipo v] [Fuego v] [Calc] [Contacto]|
+-----------------------------------------------------------------------+
|  HERO: Fotografía panorámica de bosque otoñal                         |
|  Título H1: "Autosuficiencia y Técnicas de Vida en el Monte"          |
|  [ Botón: Explorar Guías Técnicas ]   [ Botón: Ver Catálogo ]         |
+-----------------------------------------------------------------------+
|  SECCIÓN 1: Los Tres Pilares del Bushcraft (3 columnas equilibradas)  |
|  [ Col 1: Corte y Talla ]  [ Col 2: Termorregulación ] [ Col 3: IFAK ]|
+-----------------------------------------------------------------------+
|  SECCIÓN 2: Últimas Fichas y Guías Actualizadas (Grid de 2 tarjetas)  |
|  [ Tarjeta: Morakniv Garberg ]       [ Tarjeta: Refugio en Diamante ] |
+-----------------------------------------------------------------------+
|  FOOTER: Aviso Legal | Política de Datos | Canal RSS | Proyecto 2026  |
+-----------------------------------------------------------------------+
Versión Móvil (Mobile)
Plaintext
+-----------------------------------+
| [LOGO] SENDERO NORTE        [ ≡ ] |
+-----------------------------------+
| HERO: Fotografía adaptada         |
| Título H1: "Autosuficiencia"      |
| [ Botón: Ver Guías ]              |
+-----------------------------------+
| SECCIÓN 1: Pilares (Apilados)     |
| [ Tarjeta 1: Corte y Talla ]      |
| [ Tarjeta 2: Termorregulación ]   |
| [ Tarjeta 3: Seguridad IFAK ]     |
+-----------------------------------+
| SECCIÓN 2: Destacados (1 col)     |
| [ Tarjeta: Morakniv Garberg ]     |
| [ Tarjeta: Refugio Diamante ]     |
+-----------------------------------+
| FOOTER: Enlaces y RSS apilados    |
+-----------------------------------+
6. Estados de botones y enlaces
Enlaces de texto ordinarios: En reposo muestran color #E0E6ED con un subrayado tenue; al pasar el ratón (:hover) adoptan color #D97706 con subrayado grueso de 2px; al recibir foco de teclado (:focus-visible) muestran un contorno ámbar continuo de 3px y fondo #2D3A34.

Botones de acción primaria (.btn-primary): En reposo exhiben fondo #D97706, texto #1F2421 y esquinas redondeadas de 4px; en :hover oscurecen su fondo a #B45309 y se elevan 2px (transform: translateY(-2px)); con el foco (:focus-visible) generan un anillo perimetral con box-shadow: 0 0 0 4px rgba(217, 119, 6, 0.45).

7. Coherencia visual mediante variables nativas CSS
La estética común de las 10 páginas se gobierna desde css/estilos.css mediante la declaración centralizada de variables personalizadas (custom properties) en :root, asegurando que cualquier modificación de color, fuente o margen se propague instantáneamente por todo el proyecto:

CSS
:root {
  --color-bg-principal: #1F2421;
  --color-bg-card: #2D3A34;
  --color-texto: #E0E6ED;
  --color-acento: #D97706;
  --color-borde: #3F4F46;
  --fuente-titulos: 'Montserrat', sans-serif;
  --fuente-base: 'Open Sans', sans-serif;
  --espacio-md: 1.5rem;
  --radio-borde: 4px;
}





























Bloque G. Organización técnica y planificación1. Estructura de carpetas y criterio de nombresPlaintextsendero-norte/
├── css/
│   ├── estilos.css
│   └── normalice.css
├── js/
│   ├── main.js
│   ├── catalogo.js
│   └── calculadora.js
├── img/
│   ├── equipo/
│   │   ├── garberg.webp
│   │   └── ferrocerio.webp
│   ├── esquemas/
│   │   ├── fuego-arco.svg
│   │   └── nudos-tarp.svg
│   └── logo.svg
├── data/
│   ├── equipo.json
│   ├── materiales.xml
│   └── materiales.dtd
├── evidencias/
│   ├── validador-w3c-html.png
│   ├── validador-w3c-css.png
│   └── informe-lighthouse.png
├── index.html
├── equipo.html
├── cuchillo-mora.html
├── tecnicas-fuego.html
├── refugios.html
├── primeros-auxilios.html
├── comparativa-acero.html
├── calculadora-peso.html
├── contacto.html
├── aviso-legal.html
└── feed.xml
Criterio de nombrado: Se emplea exclusivamente la convención kebab-case en minúsculas, sustituyendo los espacios por guiones y prescindiendo de caracteres diacríticos (tildes, eñes) para garantizar la compatibilidad universal en servidores Apache/Linux.2. Justificación de convenciones y rutas relativasSe descartan las mayúsculas para prevenir fallos de resolución 404 entre entornos de desarrollo locales (habitualmente insensibles a mayúsculas como Windows) y servidores de producción Linux (estrictamente sensibles). Se utilizan sistemáticamente rutas relativas (./css/estilos.css, img/logo.svg) para que el sitio funcione sin depender de un subdirectorio fijo o dominio absoluto.3. Calendario quincenal de desarrolloQuincena 1: Creación del repositorio, definición del árbol de directorios, maquetación del esqueleto HTML5 semántico de las 10 páginas e integración de la hoja de estilos base estilos.css.Quincena 2: Maquetación responsiva mediante Flexbox y CSS Grid, estandarización de componentes UI (tarjetas, botones) y programación del menú hamburguesa accesible con JavaScript.Quincena 3: Estructuración de datos: redacción de equipo.json, creación del esquema materiales.xml y desarrollo del script de carga dinámica y filtrado por categorías en equipo.html.Quincena 4: Programación de la lógica matemática de calculadora.js, implementación de la validación del formulario de contacto y redacción del canal RSS feed.xml.Quincena 5: Auditorías de accesibilidad y validación W3C, corrección de enlaces rotos, captura de evidencias gráficas para la memoria y ensayo de la defensa oral.4. Matriz de riesgos y medidas de mitigaciónRiesgo 1 (Bloqueo CORS en peticiones Fetch locales): Al probar fetch('data/equipo.json') mediante doble clic en local (file:///), el navegador bloquea la llamada por seguridad.Mitigación: Se configurará desde el primer día un servidor web de pruebas local mediante la extensión Live Server de Visual Studio Code o python3 -m http.server 8080.Riesgo 2 (Descuadre del diseño responsive en resoluciones intermedias): Desbordamientos horizontales de tablas o menús entre 768px y 1024px.Mitigación: Se adoptará un enfoque riguroso mobile-first, probando cada incremento de interfaz con el inspector de dispositivos de Chrome DevTools.Riesgo 3 (Sobrecarga de trabajo por exceso de contenido): Quedarse sin tiempo para redactar textos de las 10 páginas.Mitigación: Se fijará una plantilla unificada de redacción técnica concisa de 300 palabras por artículo, priorizando el acabado de las páginas funcionales evaluables.5. Control de versiones y copias de seguridadEstrategia en Git: Se mantendrá un repositorio local sincronizado con GitHub, trabajando con ramas funcionales (feature/menu, feature/catalogo) antes de fusionar en la rama principal main.Mensajes de confirmación (commits semánticos):feat(catalogo): incorporar renderizado de tarjetas desde equipo.json con fetchfix(a11y): corregir contraste y atributos aria-expanded en menu hamburguesastyle(tabla): homogeneizar padding y bordes en comparativa de aceros6. Control de calidad y lista de verificaciónValidación W3C: Validación completa de marcado HTML5 y hojas CSS mediante el validador oficial del consorcio W3C hasta registrar cero advertencias y cero errores sintácticos.Auditoría Google Lighthouse: Obtención de una puntuación superior a 90 puntos en los cuatro ejes evaluados: Rendimiento, Accesibilidad, Buenas Prácticas y SEO.Comprobación de enlaces rotos: Análisis automatizado de URLs internas relativas para asegurar que ningún botón o hipervínculo derive en error HTTP 404.Prueba de navegación con teclado: Recorrido íntegro de la web utilizando exclusivamente las teclas Tab, Shift+Tab y Enter para validar el foco en elementos interactivos y la efectividad del enlace de salto.7. Marco legal, ético y normativoProtección de Datos (RGPD): En contacto.html se recogen únicamente los datos indispensables para responder al usuario. Se exige una acción afirmativa mediante casilla de verificación desmarcada por defecto que enlaza a aviso-legal.html, donde se detalla el responsable del tratamiento y los derechos ARCO/POL.Propiedad intelectual: Las imágenes no originales se seleccionan bajo licencias CC0 de dominio público, citando su autoría en las etiquetas <figcaption>.Exención de responsabilidad técnica: En aviso-legal.html se formaliza un descargo donde se advierte que las técnicas de fuego, corte y supervivencia constituyen actividades de riesgo y que los contenidos de la web tienen carácter estrictamente divulgativo y formativo.8. Matriz de cobertura de la rúbrica del proyecto integradorCriterio de la RúbricaSolución Técnica ImplementadaEvidencia DocumentadaMarcado HTML5 SemánticoLas 10 páginas del portalEmpleo sistemático de <header>, <nav>, <main>, <article>, <section>, <footer>Diseño Responsive y CSS ModernoHoja global css/estilos.cssEmpleo de Flexbox, CSS Grid, Media Queries y variables CSS nativasConsumo de Datos ExternosCatálogo en equipo.htmlArchivo estructurado data/equipo.json consumido mediante fetch()Manipulación del DOM con JSMenú, filtro y calculadoraEscuchadores de eventos, modificación de clases y actualización en tiempo realDatos Estructurados XMLArchivo materiales.xmlDefinición de DTD y consultas XPath para extracción selectiva de nodosAccesibilidad Web (A11y)Toda la interfaz webRatio de contraste > 4.5:1, etiquetas ARIA y enlace de salto funcional



































Bloque H. Reflexión y autoevaluación
1. Punto crítico a validar con el profesorado
Consulta metodológica: "Dado que el catálogo en equipo.html consume los datos de data/equipo.json mediante peticiones fetch(), al abrir el archivo en local sin servidor (file:///) las políticas de seguridad del navegador provocan un bloqueo por CORS. Deseo confirmar si la corrección se llevará a cabo desplegando la carpeta en un servidor web local (entorno estándar en el módulo de Redes) o si requiere que incorpore una estructura alternativa en JavaScript para evaluación directa sin servidor."

2. Escalabilidad (Escenario x100 en volumen y visitas)
Arquitectura de contenidos: Se migraría la maquetación estática actual hacia un generador de sitios estáticos desacoplado (como Astro o Hugo) conectado con un gestor de contenidos (Headless CMS) para que redactores externos publiquen guías sin manipular el código base.

Gestión de datos y rendimiento: El archivo plano equipo.json se sustituiría por una API REST paginada respaldada por una base de datos relacional y un motor de indexación (Meilisearch), integrando una red de distribución de contenidos (CDN) para servir imágenes en caché en el borde (edge).

Navegación: La barra de enlaces se transformaría en un mega-menú estructurado por niveles con buscador predictivo en tiempo real integrado en la cabecera.

3. Funcionamiento de la página de inicio desde el navegador (5 líneas)
El navegador emite una petición HTTP/HTTPS solicitando index.html al servidor y su motor procesa el marcado construyendo el árbol estructural DOM.

Al identificar la etiqueta <link rel="stylesheet">, descarga css/estilos.css, analiza las reglas y construye el árbol CSSOM, combinándolo con el DOM para formar el Render Tree.

El motor de maquetación (Layout) calcula con exactitud las coordenadas geométricas y los tamaños que ocupará cada caja en el área visible de la ventana.

El navegador ejecuta la fase de pintado (Paint), transformando las capas vectoriales, fuentes y píxeles de las imágenes WebP en el mapa de bits visible en pantalla.

Se procesa el script diferido main.js, asignando en memoria los escuchadores de eventos al botón hamburguesa para gestionar la interactividad sin demorar el renderizado visual.

4. Elevator Pitch (Guion de 60 segundos para vídeo final)
"En una expedición de monte, la diferencia entre una jornada segura y un accidente grave se reduce a dos factores: conocimiento técnico y el peso que cargas a la espalda. Para responder a este reto nace Sendero Norte, un portal web técnico y accesible dedicado a la divulgación del bushcraft responsable, el cuidado del entorno y el equipamiento outdoor.

El portal ofrece guías detalladas sobre termorregulación y primeros auxilios en zonas aisladas, junto con herramientas interactivas prácticas: un catálogo dinámico alimentado por datos estructurados en JSON y una calculadora de carga para equilibrar la mochila antes de salir.

Desarrollado íntegramente bajo estándares de HTML5 semántico, CSS responsivo adaptado a móviles y JavaScript nativo sin librerías pesadas, Sendero Norte demuestra cómo el diseño web riguroso y la accesibilidad digital pueden ponerse al servicio de la seguridad en la naturaleza."