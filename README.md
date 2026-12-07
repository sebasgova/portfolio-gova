# GOVA — Detrás del corte (recorrido inmersivo)
Sitio estático: HTML + CSS + JS + Three.js r128 (CDN). Sin build.

- Probar: doble clic en `index.html` o `python3 -m http.server` y abrir http://localhost:8000 (necesita internet para cargar Three.js y las fuentes).
- Publicar: arrastrar la carpeta a Netlify/Vercel.
- Recorrido (todo ligado al scroll, ~11 pantallas de alto): PC retro con escritorio estilo Windows XP -> videos salen de la pantalla (carrusel) -> la cámara entra por el CENTRO de la pantalla -> cassette VHS -> cinta con cuadros de video -> logo GOVA en cristal (contorno real del logo).
- Efecto VHS/CRT (aberración cromática, tracking, scanlines, ruido, curvatura): shader "post" en `js/main.js`. Intensidad fija en "suave": variable `VK` en `js/main.js` (0 = apagado, .45 = suave, 1 = intenso).
- Textos del recorrido: `.ov` en `index.html` (atributos data-a / data-b = tramo del scroll, 0 a 1).
- Contenido de casos y fichas de autoría: objeto `CASES` al inicio de `js/main.js` (vacío = "Por completar").
- Largo del recorrido: `#journey{height:1100vh}` en `css/site.css`.

## Cambios de la versión 2
- Monitor: la línea de tiempo se quitó; ahora la pantalla es un escritorio XP con los iconos de Premiere, After Effects, DaVinci y Figma (función `drawScr`). Los iconos flotantes de fuera del monitor se pueden reactivar con `FLOAT_ICONS=true` al inicio de `js/main.js`.
- Se quitaron las letras en círculo alrededor del carrusel.
- Cámara: la entrada al monitor ahora va por el eje exacto centro-de-pantalla + normal (`buildKeys` / `camAt`), ya no usa una spline que se desviaba.
- Al entrar (scroll > 0.5): se ocultan el HUD (timecode), el "PLAY ▶ SP" y el botón VHS flotante; aparece la barra de tareas XP con el botón VHS y el timecode en la bandeja. Menú "inicio" con los enlaces del sitio.
- Estilo por época: Windows XP (Luna) en el home y el carrusel -> a partir de scroll 0.74 pasa a Windows 11 (barra de tareas centrada, Mica, esquinas pequeñas). Umbrales en `hud()` (`PR>.5` entra, `PR>.74` Windows 11). Las secciones Proceso/Contacto ya están en estilo Windows 11. Al final el efecto VHS baja a la mitad para que el logo se lea limpio.
- Logo final: ahora se extruye el contorno real de `assets/img/logo-gova.png` (datos en `js/logo-data.js`); las 4 piezas se ensamblan exactas y de frente. La cinta y los cuadros se desvanecen antes para no tapar el logo. El texto final quedó abajo.

## Cambios de la versión 3
- Se quitaron el contador (timecode) y el botón "VHS · suave", tanto los flotantes como los de la barra de tareas. En la bandeja ahora hay un reloj normal (hora real). El efecto VHS queda fijo en "suave".
- Iconos del monitor: Premiere, After Effects, **DaVinci Resolve** (icono nuevo), Figma y **Blender** + GOVA, en dos columnas (función `drawScr`, dibujo de iconos en `drawDv` / `drawBl`).
- **Videos negros en el carrusel**: al abrir `index.html` con doble clic (`file://`) Chrome bloquea subir videos de archivos locales a WebGL ("video element contains cross-origin data") y la pantalla salía negra. Ahora, solo en `file://`, se cargan copias ligeras desde `js/videos-file.js` (base64). En un servidor (Netlify, Vercel, localhost) ese archivo no se carga y se usan los `.mp4` originales de `assets/video`. Si cambias los videos, regenera también `js/videos-file.js`.
- Progresión de épocas: **XP** (home, carrusel y entrada al monitor) -> **Windows 7** (al entrar a la cinta VHS, scroll > 0.58) -> **Windows 11** (scroll > 0.74). Cambian la barra de navegación superior, los botones, la barra de tareas y el menú de inicio. Umbrales: `W7` y `E11` en `js/main.js`. El `body` lleva la clase `xp`, `w7` o `e11`.
- Logo final: ya no se corta (estaba hundido bajo el suelo; `LOGO_Y` subido) y se encuadró un poco más pequeño para que quepa entero entre la barra y el titular.

## Cambios de la versión 5
- Se quitó la pantalla de carga "Rebobinando la cinta…". Ahora la escena se construye sola al entrar: las piezas de la PC (base, teclado, monitor, pantalla) caen y se ensamblan una a una, la cámara se acerca y el efecto VHS arranca con ruido y se limpia. Después aparecen el menú y el texto. Código: `build()` / `BR` en `js/main.js`; tiempos de la interfaz al final de `css/site.css`. Con "reducir movimiento" activado en el sistema, no se anima.
- (v5.1) Animación de entrada simplificada: sin giros ni ruido; cada pieza crece suavemente en secuencia, la cámara se acerca un poco y la interfaz aparece con la clase `body.built`. Empieza tras ~40 cuadros para evitar tirones por la carga de videos.
- (v5.2) Entrada más corta (~1.7 s): piezas con retraso mínimo, sin espera inicial.
