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
