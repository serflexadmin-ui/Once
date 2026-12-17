# SENSORIUM · Operación Bio-Hábitat · 1.1

Versión de cierre audiovisual basada en 1.0. Consultar `CONTEXTO-SENSORIUM.md` y `CAMBIOS-SENSORIUM-1.1.md`.

Subir la carpeta `SENSORIUM-1.1` completa a la rama `Sensorium-deployment`, junto a las carpetas existentes de los bloques 5 y 6 (dependencias de programación, no eliminar). Los recursos de audio y demás imágenes se cargan desde `Simulador-Sensorium`; el reconocimiento F04 se incluye localmente. No se requiere modificar la configuración de Pages.

URL prevista: https://serflexadmin-ui.github.io/Once/SENSORIUM-1.1/index.html

Progreso local: `serflex.sensorium.v1`. Configuración de audio: `serflex.sensorium.audio.v1`. El audio arranca silenciado y se activa desde el botón Audio. Para probar, recargar con Ctrl+F5 y continuar la investigación o iniciar una nueva misión si se desea borrar el progreso.

Pendiente: comprobación del despliegue y reproducción real de WAV, descarga del reconocimiento, funcionamiento en Noobe y registro de créditos/licencias de audio.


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
