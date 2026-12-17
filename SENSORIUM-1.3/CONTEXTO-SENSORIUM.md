# SENSORIUM · Operación Bio-Hábitat
## Documento de continuidad técnica e instruccional — 17 de diciembre de 2026

**Uso:** adjuntar este archivo al iniciar otro chat. Es una fuente de contexto consolidada, no un reemplazo del código fuente real ni del insumo curricular original. No volver a diseñar el simulador ni generar nuevamente las imágenes. Continuar desde la última versión validada.

## 1. Contexto curricular y del proyecto

SerFlex es el proyecto de flexibilización curricular para estudiantes colombianos. Este recurso corresponde a **grado 11.º, eje 2 (Conciencia global y alteridad), núcleo 2 (Pensamiento e ingenio), fase 1 (Empatizar), momento Activación**. La estética general de once se denomina Horizontes y la específica del núcleo, Sistemas vivos + Ingeniería adaptativa. El marco didáctico es Design Thinking, con las cinco fases Empatizar, Definir, Idear, Prototipar y Testear, cada una con Activación, Construcción y Consolidación.

SENSORIUM es el laboratorio virtual; Operación Bio-Hábitat es la misión concreta. Expediente BH-001. Duración orientativa 35–40 minutos, flexible. Recurso central de aprendizaje, no juego de repaso exclusivamente. Estudiantes de 16–17 años; aprendizaje basado en escenarios, simulación, gamificación narrativa, exploración científica y retroalimentación formativa. Se relaciona con Aula Zen y Paso Seguro sin adelantar su construcción ni el controlador PD. La autoobservación formal del momento se realiza fuera de SENSORIUM; la auditoría interna no la duplica ni constituye un entregable adicional.

Orden de montaje en Noobe ya establecido:
1. HTML introductorio «Cuando el entorno cambia, el cuerpo responde» (desarrollado).
2. Homeostasis Challenge, recuperación de saberes previos del eje anterior (desarrollado).
3. HTML de transición «Recordar es solo el punto de partida» (desarrollado).
4. SENSORIUM, laboratorio de percepción y equilibrio humano (este proyecto).
5. Continuación con los recursos de Activación, incluidos ejercicios bilingües y entregable según el insumo; no inventar enlaces de Noobe.

El insumo original se identificó en el chat anterior como `3. Insumo_Experto_temático_Fase 2_Gr 11(2).docx`; pese al nombre del archivo, el segmento que se utilizó es fase 1, Activación, pp. 5–8, fechado 24 de noviembre de 2026. La entrega anterior reportó que lo contrastó con ese documento. No se volvió a abrir el DOCX original en el chat de 0.7; si se requiere una nueva auditoría curricular, recuperarlo o adjuntarlo.

## 2. Narrativa y principios no negociables

Mateo, 17 años, estudiante de once en Medellín, prepara las pruebas Saber 11 y ha aumentado las horas de estudio. Refiere dificultades para conciliar el sueño, mantener concentración y comodidad durante jornadas prolongadas. Autoriza explorar una representación ficticia de su habitación. Milo es el acompañante científico que orienta la investigación; Mateo es el usuario del caso con preferencias y necesidades propias, no un paciente pasivo. El estudiante asume el papel de integrante del equipo de bio-diseño.

Objetivo: comprender las relaciones entre procesos biológicos, condiciones ambientales y experiencias humanas, manipular variables, interpretar evidencias y plantear ajustes fundamentados. No diagnosticar, curar ni atribuir todas las molestias a una condición ambiental. No calcular porcentajes de homeostasis, daño nervioso, estrés clínico o bienestar. El porcentaje de avance sí es legítimo porque mide estaciones completadas. El perfil ambiental representa condiciones investigadas, no indicadores médicos. Modelos y datos ficticios o cualitativos claramente señalados. No inventar una neurona que se sobrecalienta ni afirmar que la melatonina depende exclusivamente de luz azul. Evitar una postura de 90° universal y rígida.

Cada estación sigue la lógica **Observar/Escanear → Comprender → Experimentar → Decidir → Registrar** con mecánicas diversas. Se desbloquean secuencialmente; las completadas pueden consultarse. No hay temporizadores punitivos, vidas ni pérdida de puntos por errores. No basta pasar una pantalla para completar una estación: deben cumplirse las actividades y el reto. Preguntas SMUR estilo Saber 11 con cuatro opciones, una correcta, extensión semejante, distractores plausibles, retroalimentación específica, sin pistas visuales anticipadas. Fichas de consulta con definición, ejemplo y relación con el caso.

## 3. Arquitectura y estado de los bloques

| Bloque | Contenido | Estado al cerrar la entrega 0.7 |
|---|---|---|
| 01 | Infraestructura e identidad visual | Validado por la usuaria |
| 02 | Introducción narrativa y Bio-Hábitat | Validado |
| 03 | Estación 01: El reloj invisible | Validado |
| 04 | Estación 02: El mensajero de la noche | Validado |
| 05 | Estación 03: La autopista eléctrica | Validado, mejoras incluidas en 0.6 |
| 06 | Estación 04: Silencia el caos | Usuaria confirmó que todo funciona muy bien el 17/12/2026 |
| 07 (fusiona 07 y 08 originales) | Estación 05, expediente final, transferencia y recompensa | ZIP generado; prueba aislada aprobada; publicación y revisión real pendientes |
| 08 final (antes bloque 09) | Estabilización y versión 1.0 | Pendiente |

No volver a crear un bloque separado para la estación 05 y otro para el expediente: se acordó completar el contenido en 0.7 y dedicar solo una implementación posterior a la estabilización 1.0. El último despliegue comprobado por la usuaria es 0.6. No declarar 0.7 publicada o aprobada hasta confirmación.

## 4. Recorrido y aprendizajes implementados en 0.6

### Introducción y habitación
Portada F02 con logotipo F01, inicio y reanudación; perfil del caso, diálogo de Milo y Mateo, decisión metodológica (clave B: registrar las condiciones y contrastar experiencias), habitación interactiva B01 con cinco focos: reloj/ventana; lámpara/pantalla; computador; teléfono/ventana/ventilador; silla/escritorio. La habitación es centro de operaciones, no una presentación lineal. Menú permanente Hábitat, Expediente, Fichas, Ayuda, Sonido y Pantalla completa. Progreso 0–5. Expediente: testimonios, hallazgos, experimentos, fichas. No recopilar datos personales.

### Estación 01 · El reloj invisible
Ritmo circadiano: ciclo biológico interno de aproximadamente 24 horas que organiza sueño-vigilia, temperatura, secreciones hormonales y alerta, sincronizado por señales ambientales especialmente luz/oscuridad. Reloj virtual, escenas de habitación según hora, reconstrucción y comparación de rutinas. Entender que el horario importa, no solo el total de horas de estudio. Las curvas y horarios son representaciones didácticas. Reto de comparación temporal, ficha 01. Clave del guion: D.

### Estación 02 · El mensajero de la noche
Melatonina, hormona producida principalmente por glándula pineal, patrón circadiano y modulación por luz. Ruta retina → núcleo supraquiasmático del hipotálamo → vías nerviosas → pineal. Comparaciones de condiciones de exposición (hora, intensidad, espectro/apariencia cromática, duración, fuentes de luz). No calcular concentraciones hormonales ni asociar automáticamente luz fría con un efecto uniforme. La luz diurna es una señal útil. Reto de control de variables, ficha 02. Clave del guion: A. Se incorporaron seis escenas B04 de escritorio frontal: madrugada, amanecer, mediodía, tarde, atardecer y noche.

### Estación 03 · La autopista eléctrica
Impulso nervioso: señal electroquímica; ruta estímulo, receptor, vía nerviosa, procesamiento y respuesta; dendritas, cuerpo celular, axón, potencial de acción, umbral, principio de todo o nada, periodo refractario, sinapsis química, neurotransmisores y unión neuromuscular. Simulador con intensidad e intervalo de estímulos, gráfica de potenciales de acción y comparaciones controladas. Fatiga multifactorial, no sobrecalentamiento neuronal. Ficha 03, reto clave C. En 0.6 se añadieron instrucciones más claras, identificación de variable constante y manipulada, tablas de registros, feedback por condición incumplida y retorno al simulador. Ejemplo de comparación C: misma intensidad de 40 u.r. o superior; intervalo menor de 30 u.t. frente a intervalo de 30 u.t. o superior. El modelo y criterios anteriores se mantienen. No sustituir módulos validados por versiones resumidas.

### Estación 04 · Silencia el caos
Contaminación sensorial: características como intensidad, duración, frecuencia o combinación de estímulos pueden interferir con actividades y experiencias. Cinco hotspots en habitación B01: teléfono, ventana, ventilador, pantalla y lámpara; observación y testimonio diferenciados. Clasificación de seis registros como observaciones, testimonios o hipótesis, con corrección y explicación. Desafío de 8 créditos; ocho ajustes reversibles:
- Modo concentración: 1 CR.
- Reubicar lámpara: 2 CR.
- Ajustar persiana: 2 CR.
- Cerrar ventana: 2 CR.
- Apagar ventilador: 1 CR.
- Ajustar brillo pantalla: 2 CR.
- Desactivar luz artificial: 1 CR.
- Organizar bloques de trabajo: 2 CR.

Mateo necesita ventilación y luz de trabajo; le molestan interrupciones y reflejos. No eliminar todos los estímulos, no gastar necesariamente todo el presupuesto. Versión 0.6 reportó 29 combinaciones válidas entre 256 subconjuntos; exige consultar a Mateo con la selección actual, y reconsultar si se modifica. Marcadores y descripciones de cambios, no simulación física. Reto SMUR ruido/calor, clave B; ficha 04 y registro S04. Progreso 4/5. La usuaria confirmó funcionamiento satisfactorio de esta versión.

## 5. Versión 0.7: alcance implementado

### Estación 05 · Diseñado para humanos
Tema: ergonomía, interacción de personas con sistemas para adaptar entornos, herramientas y tareas. Incluye anatomía funcional, exigencias físicas y cognitivas, alcance, apoyos, diferencias individuales y variación postural. Cinco puntos de exploración obligatorios: cabeza/cuello, hombros/brazos, espalda, piernas/pies, tiempo de actividad. Se usa imagen E01 con hotspots y controles alternativos de clic; las coordenadas son aproximadas y requieren inspección visual real. Se usa C07 para explicación.

Laboratorio: ocho herramientas seleccionables o arrastrables a un área de colocación: elevador D05, teclado D06, soporte lumbar D07, reposapiés D08, lámpara D01, silla D09, temporizador D12, soporte documentos D11. La escena cambia entre ilustraciones E01–E06 según selección y muestra iconos de las herramientas activas. Es representación cualitativa mediante ilustraciones existentes, no un modelo geométrico anatómico ni movimiento exacto de cada objeto. La configuración integrada exige elevador, teclado independiente, apoyo lumbar o silla regulable, reposapiés y al menos dos momentos de variación dentro del ejemplo ficticio de 60 minutos (15/30/45); las reglas son del caso, no prescripciones universales. Lámpara y soporte de documentos son complementarios. Se pueden retirar herramientas. Debe registrar al menos dos configuraciones distintas, incluida la actual, consultar a Mateo y atender cinco criterios. La consulta muestra el efecto secundario de elevar portátil sin teclado y señala necesidades pendientes; se invalida al cambiar selección. Registros comparativos antes/después con imágenes y lista de ajustes. Reto SMUR: conservar mejora visual y resolver el alcance del teclado, respuesta D (separar teclado y conservar altura). Reflexión desplegable no obligatoria sobre silla frente a experiencia de estudio. Ficha 05, registro S05, avance 5/5, apertura del expediente final.

### Expediente integrador
Accesible tras cinco estaciones, desde habitación, expediente permanente y fichas. Se usa B08 como representación de posible habitación reorganizada; las decisiones efectivas se consultan en registros, no se afirma que la imagen está personalizada según cada intervención. Diálogos finales de Mateo y Milo, sin curación ni certeza causal. Cinco asociaciones por situación, con conceptos reutilizables en cada intento (evita descarte automático); claves ordenadas: impulso nervioso, ergonomía, melatonina, ritmo circadiano, contaminación sensorial. Retroalimentación y avance condicionado a cinco asociaciones correctas.

Registros ficticios para análisis de datos:
| Sesión | Reflejos | Notificaciones | Inicio | Tiempo lectura |
|---|---|---:|---|---:|
| A | Presentes | 8 | 4 p. m. | 32 min |
| B | Reducidos | 8 | 4 p. m. | 29 min |
| C | Reducidos | 2 | 4 p. m. | 24 min |
| D | Reducidos | 2 | 10 p. m. | 27 min |

Tabla y gráfica de barras. Pregunta 1, clave C: A/B aíslan reflejos entre variables registradas. Pregunta 2, clave A: posible relación, no prueba causal ni medición de comprensión. Decisión final, clave D: registrar experiencias y condiciones ambientales y comparar ajustes según necesidades. Se requiere responder correctamente las tres preguntas con feedback. Sin calificación sumativa.

### Transferencia y reconocimiento
Cinco preguntas de autoexploración: organización temporal, iluminación, estímulos, ergonomía, actividad/recuperación. Opciones Sí / En parte / Todavía no; no hay respuestas correctas, no hay puntuación. Se muestran aspectos reconocidos y por explorar; reflexión opcional de hasta 1500 caracteres, local, sin datos personales. No duplica el entregable formal de autoobservación de 15 minutos. Tras completar auditoría se muestra F03, insignia Bio-diseño empático, cinco fichas y tres principios: Observa antes de concluir; Comprende antes de intervenir; Diseña para las personas. Botones de fichas, regreso a habitación, reinicio con confirmación, descarga opcional PNG del activo y finalizar con indicación de continuar en Noobe. Si descarga falla por restricciones del navegador, se indica captura de pantalla.

## 6. Identidad visual y activos

Montserrat, IBM Plex Mono para etiquetas técnicas. Universo científico de once, juvenil sin infantilizar. Paleta: #18232E azul nocturno, #26588A azul SerFlex, #35C7D4 cian, #167D88 petróleo, #CCEF3A lima SerFlex, #344151 grafito, #E2E8EE gris técnico, #F4F4F4 fondo claro. Exploración oscura, análisis claro. Preservar apariencia exacta de Milo y Mateo; no generar nuevos personajes. Activos ya disponibles, no sustituir por stock.

Repositorio `serflexadmin-ui/Once`: https://github.com/serflexadmin-ui/Once.git
- Rama de activos SENSORIUM: `Simulador-Sensorium` (nombre exacto, con guion), https://github.com/serflexadmin-ui/Once/tree/Simulador-Sensorium . Los nombres fueron comprobados mediante GitHub en el chat de 0.7.
- Rama Milo: `Recursos-reutilizables`, referenciada por assets.js. Poses `curioso`, `explica`, `escucha`, `idea`, `invita`, `aprueba`.
- Rama de publicación: `Sensorium-deployment`, https://github.com/serflexadmin-ui/Once/tree/Sensorium-deployment .
- `assets.js` de bloque 5 mantiene mapeo de identificadores y rutas raw absolutas. Utilizar `SensoriumAssets.bind(scope)` después de renderizar imágenes `data-asset`.

Colecciones: A00–A10 Mateo (referencia, presentación, preocupación, cansancio visual, explicación, reflexión, revelación, satisfacción, estudio, pausa activa, escucha); B01 habitación maestra, B02 diurna, B03 nocturna, B04 escritorio frontal y seis variaciones, B05 escritorio lateral, B06 Mateo estudiando de noche, B07 observación, B08 reorganizada; C01 ojo/retina, C02 cerebro/pineal, C03 sistema nervioso, C04 neurona multipolar, C05 sinapsis química, C06 unión neuromuscular, C07 anatomía funcional, C08 mecanismo rotativo; D01–D13 objetos (lámpara, teléfono, ventilador, portátil, elevador, teclado, soporte lumbar, reposapiés, silla, persiana, soporte documentos, reloj, cuaderno); E01 configuración inicial, E02 pantalla elevada, E03 teclado independiente, E04 apoyo lumbar, E05 apoyo pies, E06 configuración integrada; F01 símbolo, F02 portada, F03 insignia. En la rama de activos no apareció E06 con nombre esperado, pero `assets.js` ya define fallback `Mateo se estira en su estudio.png`. Verificar si esa imagen realmente representa configuración integrada antes de la versión 1.0. A00 tiene extensión duplicada real `.png.png` con fallback existente. No renombrar activos de forma unilateral.

## 7. Arquitectura técnica real y publicación

HTML5/CSS/JS/SVG, sin dependencias de pago. Noobe solo incrusta iframe de GitHub Pages, no ejecuta directamente JavaScript complejo. Permitir pantalla completa (`allowfullscreen`). Almacenamiento local con clave exacta `serflex.sensorium.v1`, versión de esquema 1; conserva progreso dentro del mismo origen si el navegador/iframe permite acceso. `SensoriumProgress` expone `state`, `persistent`, `update(patch)`, `record(id,value)`, `complete(id)`, `reset()`. `complete` verifica orden. `SensoriumIntro` expone `intro`, `set`, `renderIntro`, `habitat`, `dossier`, `stations`, `available`. Estaciones exponen `render(container,go)` y `recordHTML(tab)`. `SensoriumApp` expone `render`, `update`, `openModal`, `notice`. El archivo nuevo `integration-07.js` envuelve la integración de 0.6, añade la estación 05 a habitación/expediente y accesos a cierre. `app.js` de 0.7 adapta el código de 0.6 recuperado de GitHub para rutas `station05` y `final`, y añade la ficha 05. `station-05.js` guarda `s05` y registro `S05`; `final.js` guarda `final` (asociaciones, respuestas, auditoría, reflexión, paso y finalización). Los módulos 01–04 y comparaciones de 0.6 no se reescribieron.

**Limitación de esta entrega:** se intentó crear un árbol Git con una copia de los blobs existentes en una nueva carpeta, pero GitHub respondió 403 (Resource not accessible by integration). No se creó commit ni se modificó la rama. El entorno de empaquetado tampoco pudo descargar las rutas raw (fallo DNS). Por ello se entrega ZIP incremental funcional con referencias a carpetas anteriores, no autónomo. Se mantuvo el método de publicación de 0.6. Los archivos originales se pudieron leer por el conector GitHub y se usaron sus interfaces y rutas reales.

Versión publicada validada: https://serflexadmin-ui.github.io/Once/SENSORIUM-bloque6/index.html
Versión 0.7 prevista (no publicada desde el chat): https://serflexadmin-ui.github.io/Once/SENSORIUM-bloque7/index.html

Subir carpeta `SENSORIUM-bloque7` a la raíz de `Sensorium-deployment` conservando los bloques 5 y 6. `index.html` directamente dentro de la carpeta. Commit sugerido: `SENSORIUM - Bloque 7 - experiencia completa 0.7`. Tras Pages, Ctrl+F5. Continuar misión permite recuperar las cuatro estaciones ya completadas (mismo origen/almacenamiento). Para 1.0, descargar las carpetas de código y crear carpeta estable `SENSORIUM` o equivalente acordado con la usuaria, copiar todos los archivos JS/CSS requeridos, eliminar rutas a bloques históricos del index y verificar todas las referencias. No borrar versiones anteriores. La descarga de activos pesados no es necesaria para autonomía del código; sus referencias remotas deben ser estables. La entrega incluye script opcional de consolidación local para copiar dependencias desde carpetas hermanas ya descargadas.

## 8. Validaciones y limitaciones de 0.7

Se ejecutó `node --check` sobre cuatro JS locales (app, integration-07, station-05, final). Prueba aislada real en Chromium con dependencias de progreso y activos simuladas: cinco puntos, bloqueo de avance, configuración incompleta y retroalimentación de teclado, dos configuraciones, consulta a Mateo, reto incorrecto/correcto, registro y 5/5, asociación, lectura de datos, decisión, auditoría, reconocimiento, finalización. Sin errores JS en ese recorrido. No prueba integración real con 0.6, carga de imágenes, posición visual, descarga efectiva, pantalla completa, almacenamiento real ni comportamiento en Noobe. No confundir una prueba aislada con publicación validada.

Decisiones de implementación pendientes de validación visual/pedagógica: colocación mediante área general de arrastre y clic, no arrastre libre por articulaciones; visualizaciones E ilustrativas, sin líneas angulares dinámicas; B08 es una escena fija y las decisiones se presentan en expediente. Asociación usa selectores accesibles en vez de líneas conectables; conserva la lógica del guion. E06 requiere comprobar fallback. La prueba real puede indicar ajustes antes de consolidar.

## 9. Siguiente paso: revisión 0.7 y última implementación 1.0

Pruebas de aceptación sugeridas:
- [ ] 0.7 abre desde Pages, retoma progreso de 0.6 y mantiene navegación/sonido/pantalla completa.
- [ ] Estación 05 se desbloquea con 4/5; todos los activos y hotspots se ven en sus posiciones correctas.
- [ ] Selección, arrastre, retirada, pausas, comparación de dos registros y consulta actual funcionan; reconsulta requerida tras cambios.
- [ ] Reto de ergonomía y ficha 05; 5/5, persistencia al recargar, registros en las cuatro pestañas del expediente.
- [ ] Acceso a expediente final desde Hábitat, registro y fichas; asociaciones y tres preguntas con retroalimentación y bloqueos adecuados.
- [ ] Tabla y gráfica legibles; auditoría sin puntuación, reflexión opcional; insignia F03 y descarga PNG.
- [ ] Volver a fichas, habitación y cierre, reinicio con confirmación y finalizar sin enlaces falsos.
- [ ] Revisión de todas las estaciones anteriores sin regresiones, móvil/táctil, teclado, texto legible, ausencia de desbordamientos y activos rotos.

Tras revisión, agrupar todos los hallazgos en una sola versión 1.0. Consolidar programación autónoma de carpetas históricas, optimizar carga sin alterar fidelidad visual, corregir problemas de navegación/estado, verificar persistencia real, revisar rigor científico y retroalimentación; comprobar iframe de Noobe y publicar enlace definitivo. Si no se puede descargar código completo, pedir únicamente los ZIP o archivos reales imprescindibles y nunca sustituir módulos validados por reescrituras especulativas. No prometer publicación si no hay permisos.

## 10. Forma de colaboración

La usuaria monta recursos SerFlex, revisa versiones publicadas y entrega observaciones concretas. Dos chats se agotaron por el volumen de contexto; por eso ahora las entregas deben ser archivos ZIP acumulativos, cambios breves, lista de pruebas y actualización de este Markdown. No repetir guion completo en el chat, no volver a generar maquetas si ya se está implementando, no pedir información que ya figura aquí. La usuaria quiere cerrar el simulador en máximo dos bloques adicionales después de 0.6: 0.7 de contenido completo y 1.0 de estabilización. El ZIP real y código de GitHub son fuente de verdad técnica; este Markdown es fuente de continuidad. Conservar archivos originales y respaldos. Si la usuaria confirma que 0.7 funciona, actualizar el estado y pasar directamente a 1.0.


---

# SENSORIUM · Anexo de continuidad 1.0

**Fecha:** 17 de diciembre de 2026. Complementa CONTEXTO-SENSORIUM.md (0.7); en caso de contradicción, prevalece este anexo respecto a los cambios 1.0. Proyecto SerFlex, grado 11, eje 2, núcleo 2 Pensamiento e Ingenio, fase 1 Empatizar, Activación.

## Estado
La usuaria validó 0.6 y revisó 0.7. Detectó cuatro problemas: hotspots alejados del cuerpo; incoherencia entre herramientas independientes y composiciones acumulativas; dos escenas de estiramiento en la comparación temporal; descarga incorrecta del logo. Esta entrega 1.0 aborda los cuatro. Está preparada para publicar; no se afirma que esté desplegada ni validada en Noobe.

## Estación 05: rediseño acumulativo
Se conserva el guion y el recorrido Observar → Comprender → Experimentar → Decidir → Registrar. Los cuatro puntos corporales se reposicionan según la captura de E01 (aproximadamente 68/40, 73/55, 61/60, 71/89 por ciento); el quinto, tiempo, queda en un botón independiente. Comprobar visualmente sobre el recurso real, incluida la vista móvil.

| Escena | Estado acumulativo |
|---|---|
| E01 | Estado inicial |
| E02 | Pantalla elevada |
| E03 | Pantalla elevada + teclado independiente |
| E04 | Lo anterior + apoyo lumbar |
| E05 | Lo anterior + reposapiés |
| E06 | Lo anterior + Mateo estirándose |

Se registra primero E01; después se desbloquea una intervención a la vez, con explicación de su efecto. Se permite deshacer el último cambio o regresar al inicio. No se superponen PNG de herramientas ni se promete ensamblaje libre. Los ajustes de luz de trabajo, silla y documentos existentes son opcionales y reversibles: se señalan mediante chulos sobre la escena, no mediante objetos duplicados; son propuestas cualitativas, no simulación física. E06 requiere distribuir al menos dos momentos de variación en una sesión ficticia de 60 minutos (criterio didáctico del caso, no prescripción). Se conserva el registro inicial, se guarda la configuración vigente y se exige consulta a Mateo; cualquier cambio invalida la consulta. El reto de respuesta D, la ficha 05 y el expediente se conservan. En la comparación temporal se usan E05 (sentado) y E06 (pausa) con el mismo equipamiento. E06 usa el fallback existente `Mateo se estira en su estudio.png`: la lista de la rama de activos confirma ese nombre, no `E06_mateo_configuracion_integrada.png`.

## Reconocimiento
Se incluye una insignia de reconocimiento local, SVG y PNG de 1000 × 1000, diseñada con la paleta SENSORIUM, el texto Bio-diseño empático y la referencia a las cinco estaciones. La pantalla muestra exactamente el PNG que descarga el botón, con nombre SENSORIUM-Biodiseno-empatico.png. Se evita depender de F01/F03 y de fetch/CORS. El listado de GitHub confirma archivos F01 y F03 distintos, pero no permitió inspeccionar los bytes de F03 en esta sesión; por ello el diseño local es una sustitución explícita y no una copia de la insignia original. Si se desea conservar F03, sustituir `assets/reconocimiento.png` por la insignia original previamente comprobada; no es necesario modificar JavaScript.

## Persistencia y compatibilidad
Se mantiene `serflex.sensorium.v1`. Para la estación 05 se usa revisión 10: la configuración libre anterior no se interpreta como una secuencia acumulativa. Se conservan los puntos explorados y el resto del progreso; quien ya terminó la 0.7 conserva su final y puede visitar estación 05 desde Hábitat para probar la nueva secuencia. No se modifican las estaciones 01–04 ni las actividades integradoras salvo la descarga del reconocimiento. Se actualizan versión y parámetros de caché de los módulos modificados.

## Publicación y dependencias
Repositorio https://github.com/serflexadmin-ui/Once.git ; despliegue `Sensorium-deployment`; activos `Simulador-Sensorium`, Milo `Recursos-reutilizables`. Extraer el ZIP y subir `SENSORIUM-1.0` junto a `SENSORIUM-bloque5` y `SENSORIUM-bloque6`. URL prevista https://serflexadmin-ui.github.io/Once/SENSORIUM-1.0/index.html . No se ha publicado directamente. El paquete conserva referencias a los 16 archivos de programación y CSS validados de los bloques 5/6: no borrar esas carpetas. La descarga directa desde el entorno estaba bloqueada; el script consolidar.py permite copiar exactamente esos archivos desde las carpetas vecinas de un clon local y ajustar index.html. Por tanto no es aún autónomo respecto a las carpetas históricas hasta ejecutar esa consolidación. Los activos gráficos siguen siendo remotos.

## Validación y pendientes
- Sintaxis de los cuatro JS locales comprobada con Node.
- Prueba aislada Chromium con estado y activos simulados: cinco exploraciones, registro inicial, bloqueo de etapas posteriores, secuencia E01–E06, indicador opcional, pausas, registro final, consulta, reto, contraste E05/E06 y 5/5. Sin errores JS en ese recorrido.
- El PNG local se genera y comprueba como imagen de 1000 × 1000. La navegación de Chromium a archivos/servidor está bloqueada por el entorno; no se pudo verificar el clic de descarga en el despliegue real ni las coordenadas de todos los activos.
- Verificar en Pages los cuatro cambios, retroceso, recarga, descarga de la insignia, navegación a fichas y expediente, y luego iframe/pantalla completa en Noobe. Mantener el enlace 0.7 como respaldo.
- No hace falta reconstruir el simulador ni abrir otro bloque de contenido. Solo corregir incidencias concretas si aparecen y consolidar dependencias si se requiere una carpeta independiente.


---

# SENSORIUM · Versión 1.1 — Cierre audiovisual

Anexo de continuidad a `CONTEXTO-SENSORIUM.md` y `CAMBIOS-SENSORIUM-1.0.md`.

## Base y alcance
Se conserva la versión 1.0 de la experiencia: cinco estaciones, progresión ergonómica E01–E06, expediente, auditoría y cierre. No se modificaron las reglas científicas ni la clave de progreso `serflex.sensorium.v1`. Esta versión integra exclusivamente audio y reconocimiento gráfico, más la actualización de documentación.

## Recursos verificados en GitHub
Repositorio `serflexadmin-ui/Once`, rama `Simulador-Sensorium`. Los sonidos se publicaron como WAV (no MP3). Los nombres y tamaños se comprobaron mediante el listado del repositorio; no se escucharon los archivos ni se validó su licencia.

| Archivo | Uso |
|---|---|
| M01_ambiente_sensorium.wav | Música de investigación en bucle |
| M02_mision_completada.wav | Música final, una reproducción |
| S01_interaccion.wav | Interacción discreta de interfaz |
| S02_escaneo.wav | Exploración de puntos y zonas |
| S03_correcto.wav | Retroalimentación correcta |
| S04_revisar.wav | Retroalimentación para revisar |
| S05_impulso_nervioso.wav | Ejecución de experimentos neuronales |
| S06_ajuste_entorno.wav | Intervenciones y ajustes de controles |
| S07_ficha_recuperada.wav | Progreso al completar una estación |
| S08_reconocimiento.wav | Entrada al reconocimiento final |
| F04_reconocimiento_final.png | Reconocimiento definitivo |

## Sistema sonoro
- `js/audio.js` contiene el gestor; `css/audio.css` da estilo al diálogo de configuración. Se retiró el oscilador genérico de `app.js`.
- Inicio silenciado; activación explícita mediante el botón Audio. Niveles iniciales: música 15 %, efectos 35 %. Los dos niveles pueden controlarse independientemente y se guardan bajo `serflex.sensorium.audio.v1`.
- Una pista musical y un efecto como máximo simultáneamente. Los efectos de confirmación tienen prioridad; las interacciones rápidas se limitan para no saturar. No se precargan todos los WAV. El audio se pausa cuando se oculta la pestaña.
- En el reconocimiento se detiene M01, se reproduce S08 una vez por misión durante la sesión (límite de seguridad de 10 s para evitar que bloquee el cierre) y comienza M02; al abandonar esa pantalla se vuelve a M01. Sin audio activado, el cierre sigue funcionando.
- Fallos de red o restricciones de reproducción no impiden resolver actividades. El navegador puede exigir interacción explícita para reproducir.

## Reconocimiento
El PNG incluido en `assets/F04_reconocimiento_final.png` coincide con el blob GitHub `96fa4d0178f451ff2dac99316658d9d407c41be1`. Tamaño 1.998.424 bytes. `final.js` usa ese mismo PNG local para mostrar y descargar el reconocimiento; no depende del logo ni del SVG provisional. Se retiraron los archivos provisionales.

## Validaciones y límites
- Sintaxis de los cinco módulos JS locales verificada con Node.
- Prueba aislada en Chromium con objeto Audio y estado de progreso simulados: activación voluntaria, M01, pulso neuronal, retroalimentación correcta, ficha recuperada, S08, transición a M02, persistencia de silencio y ausencia de errores JS en esa prueba.
- No se pudo probar la reproducción real de los WAV ni la experiencia completa en GitHub Pages/Noobe desde este entorno. Debe verificarse el volumen percibido, la transición de cierre, la descarga PNG y la conservación de las actividades. Los créditos/licencias de audio originales deben documentarse por el responsable de los recursos; no se infieren a partir del nombre.
- La programación conserva referencias a las carpetas `SENSORIUM-bloque5` y `SENSORIUM-bloque6` de la rama de despliegue. No eliminarlas. El script opcional `consolidar.py` permite copiar esas dependencias desde un clon local. No se ha modificado el repositorio remoto.

## Publicación
Extraer `SENSORIUM-1.1.zip` y subir la carpeta `SENSORIUM-1.1` a la raíz de `Sensorium-deployment`. URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-1.1/index.html

Commit sugerido: `SENSORIUM - Version final 1.1 - audio y reconocimiento`.


---

# SENSORIUM 1.2 · Corrección de audio

Fecha: 17 de diciembre de 2026. Base: versión 1.1, validada por la usuaria salvo música ambiental inaudible y demora al iniciar música final.

- Se conservan las estaciones, expediente, reconocimiento F04 y almacenamiento local.
- El gestor conserva dos elementos de audio musical reutilizables y comienza la carga de ambas pistas al activar música. No precarga efectos.
- La reproducción se intenta dentro del gesto de usuario, además de sincronizarse al navegar.
- Se evita repetir play mientras una solicitud sigue pendiente. Se informa de errores en el diálogo de audio; incluye Reintentar música.
- Si la fuente raw de GitHub devuelve error de carga o formato, se intenta la misma ruta vía jsDelivr. No se garantiza que la fuente alternativa esté disponible.
- M02 comienza al entrar al reconocimiento sin esperar a S08. El efecto de cierre se limita a 1,5 segundos, y se conserva la música ambiental en bucle fuera de esa pantalla.
- Se conserva activación voluntaria, niveles de volumen y pausa al ocultar pestaña.

No se pudo descargar ni escuchar M01/M02 desde este entorno (sin resolución DNS externa); no se confirma la causa exacta de M01 ni la reproducción real. El diagnóstico ahora es visible. Si M01 sigue sin sonar, revisar el mensaje de audio y comprobar el WAV original o convertirlo a MP3.

Publicación: extraer ZIP y subir SENSORIUM-1.2 a Sensorium-deployment; conservar bloques 5 y 6. URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-1.2/index.html


# SENSORIUM 1.3 · Corrección localizada de música ambiental

Base: versión 1.2. Se mantienen las cinco estaciones, el expediente, la auditoría, el reconocimiento F04, M02 y los ocho efectos sonoros.

## Preparación antes de publicar
El archivo M01 original se reproduce correctamente en Chrome desde disco, pero en 1.2 aparece NotSupportedError. Se cambia la fuente principal de M01 a `assets/M01_ambiente_sensorium.wav` (mismo origen que el simulador), con la URL remota original como alternativa. No se convierte el audio. La causa exacta del fallo remoto no está demostrada.

**El WAV no está incluido en el ZIP:** la descarga binaria desde GitHub no está disponible en este entorno. Copiar el WAV ya descargado dentro de la carpeta local `SENSORIUM-1.3/assets/`, junto a F04, con el nombre exacto `M01_ambiente_sensorium.wav`. Después subir la carpeta completa, una sola vez, a la raíz de Sensorium-deployment. No crear otra carpeta envolvente con el mismo nombre.

URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-1.3/index.html

Conservar los bloques 5 y 6, que siguen proporcionando archivos de programación. Se conserva la clave de progreso y configuración de audio. Verificar en Pages la música ambiental, transición a M02 y efectos. No se ha probado reproducción real de M01 en esta entrega.
