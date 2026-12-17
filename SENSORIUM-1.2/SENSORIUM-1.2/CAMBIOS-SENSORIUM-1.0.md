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
