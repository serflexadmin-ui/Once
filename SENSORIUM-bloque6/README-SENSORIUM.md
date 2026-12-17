# SENSORIUM · Bloque 6 / versión 0.6

## Publicación (directa, con el Bloque 5 ya publicado)
1. Extraer este ZIP en una carpeta llamada `SENSORIUM-bloque6` (sin carpeta interna adicional).
2. Confirmar que `index.html`, `css/`, `js/` y este README queden directamente dentro de ella.
3. Subir la carpeta a la raíz de la rama `Sensorium-deployment` de `serflexadmin-ui/Once`, junto a `SENSORIUM-bloque5`. No sustituir ni borrar la versión anterior.
4. URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-bloque6/index.html
5. Tras el despliegue, usar Ctrl+F5. Para conservar el progreso anterior, mantener el mismo origen y el almacenamiento del navegador; el recurso usa la clave `serflex.sensorium.v1`.

## Arquitectura de esta entrega
Esta es una actualización acumulativa funcional para la estructura publicada. Contiene el nuevo index, app, integración, mejoras neuronales y estación 04. El index referencia los 13 archivos no modificados de `../SENSORIUM-bloque5/` (6 CSS y 7 JS). Las rutas se verificaron en GitHub; las imágenes mantienen las rutas absolutas existentes. No es un ZIP autónomo sin la carpeta del Bloque 5: la descarga directa del repositorio no estaba disponible en el entorno de empaquetado. No se modificó el repositorio remoto. Si se desea una distribución autónoma, copiar a esta carpeta los 13 archivos referenciados (manteniendo sus subcarpetas y sin sobrescribir los nuevos), y eliminar el prefijo `../SENSORIUM-bloque5/` de las referencias en index.html. El script opcional de consolidación automatiza ese paso.

## Cambios de la versión 0.6
- Estación 03: instrucciones explícitas, variable constante y manipulada, resumen tabular de los registros, retorno al simulador, retroalimentación específica para las comparaciones A, B y C. Conserva la validación y gráficas originales del Bloque 5.
- Estación 04: cinco hotspots sobre B01 y accesos equivalentes por botón; observaciones y testimonios diferenciados; tres dimensiones de análisis; seis registros clasificables; ocho acciones con presupuesto de 8 créditos, decisiones reversibles y consulta a Mateo; reto SMUR con retroalimentación; ficha científica 04; registro en expediente, persistencia y progreso 4/5.
- Los ajustes aparecen mediante marcadores y un resumen de estado sobre la imagen base; no constituyen una simulación física del ruido, iluminación ni ventilación. Los créditos no representan estrés, salud ni costos reales.
- Se admite más de una combinación válida. Se exige atender interrupciones y reflejos, conservar ventilador y luz de trabajo, respetar presupuesto y consultar a Mateo con la configuración vigente. La estación 05 queda habilitada como vista previa, sin completar aún.

## Alineación curricular
Insumo del experto temático de grado 11, eje Conciencia Global y Alteridad, Pensamiento e Ingenio, 24 de noviembre de 2026, pp. 5–8 (Fase 1 · Empatizar · Activación). Se sigue el guion instruccional recuperado de SENSORIUM, apartado VII, 4.1–4.6. No se anticipa el desarrollo de control PD ni se sustituye el entregable de Activación. Se conserva el enfoque de investigación, no diagnóstico médico.

## Pruebas y límites
- Node: sintaxis de los cuatro JS nuevos; 256 subconjuntos de intervenciones; 131043 comprobaciones de reglas A/B/C sobre 209 configuraciones.
- Chromium: prueba aislada con componentes anteriores simulados y el código de progreso recuperado; cinco pasos de estación 04, casos incorrectos/correctos, presupuesto, reconsulta, ficha, expediente, avance y reanudación con almacenamiento simulado; comparación neuronal C, retroalimentación y tabla. Sin errores JavaScript en esa prueba.
- La navegación al servidor local fue bloqueada por el entorno. Pendiente verificar sobre GitHub Pages: integración real con los archivos anteriores, posición visual de hotspots, carga de imágenes, adaptación móvil con los CSS originales y persistencia real del navegador/iframe.
