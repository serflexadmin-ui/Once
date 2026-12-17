# SENSORIUM · Bloque 7 / versión 0.7

## Publicación
Extraer el ZIP y subir la carpeta `SENSORIUM-bloque7` a la raíz de la rama `Sensorium-deployment` del repositorio `serflexadmin-ui/Once`. Mantener las carpetas `SENSORIUM-bloque5` y `SENSORIUM-bloque6`: esta entrega usa sus CSS y JS validados. El index está directamente dentro de la carpeta. No se requiere cambiar GitHub Pages.

URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-bloque7/index.html

No se publicó desde ChatGPT: el conector GitHub permitió lectura, pero rechazó escritura con 403. El entorno local no pudo descargar raw.githubusercontent.com. La entrega es incremental, no autónoma sin las carpetas anteriores. El script `consolidar.py` permite copiar las dependencias localmente cuando ambas carpetas estén disponibles. No es necesario ejecutarlo para publicar el ZIP en la estructura actual.

## Cambios
- Estación 05: cinco focos, anatomía funcional, ocho herramientas con clic/arrastre, representaciones E01–E06, momentos de variación, comparación de registros, consulta a Mateo, reto y ficha científica. Representación cualitativa, no simulación geométrica; la escena final B08 es ilustrativa y no personalizada.
- Expediente final: cinco asociaciones, datos ficticios en tabla/gráfica, tres retos con feedback, auditoría de cinco aspectos y reflexión opcional, insignia F03 descargable, cierre y reinicio confirmado.
- Menú, ficha 05 y expediente integrados; mismo localStorage `serflex.sensorium.v1`. Conserva las estaciones 01–04 y las mejoras de 0.6 a través de sus archivos publicados.

## Pruebas
Cuatro archivos JS nuevos comprobados con Node. Prueba aislada Chromium con progreso y activos simulados: flujo estación 05 y cierre, bloqueos, error/acierto, comparaciones, registro, 5/5 y auditoría, sin errores JS. Pendiente revisión real en Pages/Noobe (imágenes, hotspots, navegación, persistencia, descarga, accesibilidad y regresiones). E06 tiene fallback en assets.js; confirmar representación visual. Próxima entrega: 1.0 con correcciones y autonomía de las carpetas históricas.

Ver `CONTEXTO-SENSORIUM.md` para estado, guion resumido, activos y checklist.
