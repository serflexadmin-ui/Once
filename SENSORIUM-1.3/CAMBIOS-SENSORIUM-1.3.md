# SENSORIUM 1.3 · Corrección localizada de música ambiental

Base: versión 1.2. Se mantienen las cinco estaciones, el expediente, la auditoría, el reconocimiento F04, M02 y los ocho efectos sonoros.

## Preparación antes de publicar
El archivo M01 original se reproduce correctamente en Chrome desde disco, pero en 1.2 aparece NotSupportedError. Se cambia la fuente principal de M01 a `assets/M01_ambiente_sensorium.wav` (mismo origen que el simulador), con la URL remota original como alternativa. No se convierte el audio. La causa exacta del fallo remoto no está demostrada.

**El WAV no está incluido en el ZIP:** la descarga binaria desde GitHub no está disponible en este entorno. Copiar el WAV ya descargado dentro de la carpeta local `SENSORIUM-1.3/assets/`, junto a F04, con el nombre exacto `M01_ambiente_sensorium.wav`. Después subir la carpeta completa, una sola vez, a la raíz de Sensorium-deployment. No crear otra carpeta envolvente con el mismo nombre.

URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-1.3/index.html

Conservar los bloques 5 y 6, que siguen proporcionando archivos de programación. Se conserva la clave de progreso y configuración de audio. Verificar en Pages la música ambiental, transición a M02 y efectos. No se ha probado reproducción real de M01 en esta entrega.
