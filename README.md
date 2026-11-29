# Marcador deportivo

Marcador para llevar el tanteo desde el móvil, con grabación de vídeo y el marcador encima de la imagen, como en la tele.

## Deportes

Al empezar cada partido eliges el deporte, los nombres y el color de camiseta de cada equipo. La pantalla se adapta a cada deporte.

| Deporte | Cómo cuenta |
|---|---|
| Vóley | Sets a 25 (desempate a 15), gana por 2. Al mejor de 5 o de 3. Aviso de cambio de campo a 8 en el desempate. |
| Vóley playa | Sets a 21 (tercero a 15), al mejor de 3. Cambio de campo cada 7 puntos (cada 5 en el tercero). |
| Bádminton | Sets a 21, gana por 2 con máximo de 30, al mejor de 3. |
| Tenis de mesa | Juegos a 11, gana por 2. Saque cada 2 puntos (cada punto desde 10-10). |
| Tenis y pádel | 15-30-40, ventaja o **punto de oro**, juegos, sets a 6 y tie-break en 6-6. |
| Fútbol, fútbol 7 y balonmano | Dos partes con reloj que cuenta hacia arriba (la 2ª empieza en 45:00 en fútbol). |
| Fútbol sala | Dos partes en cuenta atrás y faltas acumuladas por parte. |
| Baloncesto | Cuatro cuartos en cuenta atrás, canastas de +1, +2 y +3, faltas de equipo por cuarto. |

En los deportes por tiempo puedes cambiar el número de partes y los minutos. Si hay empate al final, aparece el botón **Prórroga**.

## Uso

- Toca la mitad de un equipo para sumarle un punto (en baloncesto, usa +1, +2 o +3). El botón **−** quita uno y **Deshacer** no tiene límite.
- **Reloj** (deportes por tiempo): toca el reloj para ponerlo en marcha o pararlo. **Fin de la parte / del cuarto** pasa al siguiente periodo.
- **Saque** (sets, tenis y pádel): indica quién saca y se actualiza solo.
- **Modo marcador**: oculta todo menos los números.
- El partido se guarda en el móvil: si cierras la app, sigue donde estaba.

## Vídeo con marcador

- Graba con la cámara del móvil y mete el marcador en la esquina de la imagen. Mientras grabas puedes sumar puntos y manejar el reloj.
- Tres calidades: Compacto (540p, ≈9 MB/min), Normal (720p, ≈15 MB/min) y Alta (1080p, ≈34 MB/min).
- **Pausa** detiene la grabación sin cerrar el archivo, para quitar tiempos muertos.
- **Zoom** pellizcando la imagen o con la barra (doble toque para volver a 1×).
- **Un vídeo por set / parte / cuarto**: corta el vídeo al terminar cada uno.
- **Carpeta automática** (Android con Chrome y ordenador): los vídeos se guardan solos en una subcarpeta con la fecha y las iniciales de los equipos, por ejemplo `2026-11-29 CVG vs CVM/2026-11-29_CVG-CVM_set1.mp4`. En iPhone, **Guardar** abre el menú de compartir («Guardar vídeo» o «Guardar en Archivos»).

> La cámara solo funciona desde la dirección de GitHub Pages (https), no dentro de la app de Claude.

## Publicarlo con GitHub Pages

1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta a la raíz (**Add file → Upload files**).
2. **Settings → Pages**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. En un par de minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Para actualizarlo, sube de nuevo todos los archivos sustituyendo los anteriores y abre la app dos veces.

## Instalarlo en el móvil

- **iPhone (Safari):** Compartir → **Añadir a pantalla de inicio**.
- **Android (Chrome):** menú ⋮ → **Instalar aplicación**.

Abierta desde el icono se ve a pantalla completa y funciona sin conexión.

## Subir los vídeos a YouTube

YouTube solo admite vídeos de más de 15 minutos si la cuenta está verificada con el teléfono: entra en `youtube.com/verify`.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa |
| `manifest.webmanifest` | Permite instalarla a pantalla completa |
| `sw.js` | Permite usarla sin conexión |
| `icon-*.png`, `apple-touch-icon.png` | Iconos |
