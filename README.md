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
- **Fin de set, parte o cuarto**: la grabación **para** sola a los 5 segundos (si deshaces en ese rato, sigue). En el desplegable se puede cambiar a seguir en otro vídeo o en el mismo.
  - En los deportes por tiempo el final lo marcas tú con el botón **Fin de la parte / del cuarto**, que también está en la pantalla de vídeo. Que el reloj llegue a cero no corta la grabación.
- **Mando Bluetooth de cámara** (disparador de selfie): la primera pulsación graba y las siguientes ponen **Pausa** y **Seguir**. Se puede cambiar o desactivar en «Mando BT». Si el mando manda el botón de volumen, solo funciona con la app Android.
- Al parar, la app completa el vídeo con su duración e índice, para que Google Fotos y otros reproductores dejen avanzar y unir.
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

## App Android

La carpeta `android/` convierte esta misma web en una app Android. Se instala como «Marcador», aparte de la de vóley, y además:

- **El mando Bluetooth funciona con el botón de volumen**, que Chrome no deja leer a las webs.
- **Los vídeos se guardan solos en la galería**, en `Películas/Marcador/<fecha> <equipos>/`.
- **Control por voz** con un auricular Bluetooth.

### Control por voz

Con el auricular puesto, abre **Vídeo** y espera a que ponga «Voz lista». Di la orden sola, con una pausa antes y después:

| Orden | Qué hace |
|---|---|
| **LOCAL** / **VISITANTE** | Suma un punto o un gol a ese equipo |
| **LOCAL UNO / DOS / TRES** (igual con VISITANTE) | Baloncesto: suma la canasta. «LOCAL» a secas no suma: la app pregunta cuántos |
| **FALTA LOCAL** / **FALTA VISITANTE** | Baloncesto y fútbol sala: suma una falta de equipo |
| **CRONÓMETRO** | Baloncesto y fútbol sala: pone en marcha o para el reloj |
| **DESHACER** | Quita el último cambio |
| **GRABA** | Empieza a grabar, o sigue si estaba en pausa |
| **PAUSA** | Pone en pausa la grabación (no el reloj del partido) |

- La app contesta por el auricular con el tanteo, primero el local. En tenis y pádel dice «30, 15», «Iguales», «Ventaja local» o «Juego visitante. 3, 2».
- Mientras contesta no escucha. Dos puntos en menos de 3 segundos cuentan como uno.
- Cuando el reloj llega a cero, la app dice «Tiempo». El fin de la parte o del cuarto se toca en la pantalla.
- A tiempo corrido (fútbol, balonmano) el reloj se maneja en la pantalla.
- Si se corta el Bluetooth, la voz deja de funcionar y se avisa. No pasa a escuchar por el micro del móvil.

### Instalarla en el móvil

1. En el móvil, abre <https://github.com/rlrobledo-jccm/Marcador-multideporte/releases/latest> y toca **marcador-deportivo.apk**.
2. Al abrir el archivo, Android pedirá permiso para «instalar apps desconocidas» desde Chrome (o la app de Archivos). Acéptalo e instala.
3. Si Play Protect avisa de que la app es desconocida, toca **Más detalles → Instalar igualmente**.
4. La primera vez que abras la cámara te pedirá permiso de cámara y micrófono.

Cada vez que cambia `index.html` en `main`, GitHub compila un APK nuevo (pestaña **Actions**, «App Android») y lo publica en *Releases*. Para actualizar, descarga el nuevo e instálalo encima: el partido guardado se conserva.

La clave con la que se firma el APK (`android/app/marcador.keystore`) está en el repositorio a propósito, para que cada versión se pueda instalar encima de la anterior. Es una app personal que no va a Play Store.

## Subir los vídeos a YouTube

YouTube solo admite vídeos de más de 15 minutos si la cuenta está verificada con el teléfono: entra en `youtube.com/verify`.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa |
| `manifest.webmanifest` | Permite instalarla a pantalla completa |
| `sw.js` | Permite usarla sin conexión |
| `icon-*.png`, `apple-touch-icon.png` | Iconos (se generan con `node tools/logo.js`) |
