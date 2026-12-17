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
