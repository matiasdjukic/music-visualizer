# Visualizador Retro

Visualizador de música con estética retro (CRT, píxeles, neón) que reacciona a lo que suena en tu ordenador: Spotify, Apple Music, YouTube o cualquier otra app.

- **Osciloscopio**: una sola línea. A la izquierda dibuja la onda de los graves, en el centro la de las voces y a la derecha la de los agudos.
- **Barras 8-bit**: el espectro de graves a agudos, con picos que caen.
- **Túnel**: un aro exterior que respira con los graves y otro interior que gira con los agudos, con estela infinita.

Además mide la **intensidad** de la canción comparando lo que suena ahora con lo normal en ese tema. En solos de guitarra y partes duras aparecen separación de color tipo VHS, temblor de pantalla y destellos.

## Descargar

Descarga la última versión en [Releases](https://github.com/matiasdjukic/music-visualizer/releases):

| Sistema | Archivo |
|---|---|
| Arch Linux | `visualizador-retro-…-linux-x64.pacman` → `sudo pacman -U archivo.pacman` |
| Cualquier Linux | `…-linux-x86_64.AppImage` → `chmod +x` y ejecutar |
| Debian / Ubuntu | `…-linux-amd64.deb` |
| Windows | `…-win-x64.exe` (instalador) o `…-portable.exe` |
| macOS | `…-mac-arm64.dmg` (Apple Silicon) o `…-mac-x64.dmg` (Intel) |

## De dónde saca el audio

| Sistema | Cómo |
|---|---|
| **Windows** | Captura el audio del sistema directamente. No hace falta instalar nada. |
| **macOS 13+** | Captura el audio del sistema directamente. La primera vez, macOS pide permiso de **grabación de audio del sistema** (y puede pedir el de grabación de pantalla): acéptalo en Ajustes del Sistema › Privacidad y seguridad. |
| **macOS antiguo** | Instala [BlackHole](https://github.com/ExistentialAudio/BlackHole) y crea un *dispositivo de salida múltiple* con tus altavoces y BlackHole. La app elige BlackHole sola. |
| **Linux** | Usa la entrada **"Monitor of …"** de PipeWire/PulseAudio, que la app elige sola. Si no la ves, en `pavucontrol` › Grabación pon la app en el monitor de tu salida. |

Con altavoces Bluetooth o inalámbricos, el sonido llega 100–300 ms después de que la app lo lee. Pulsa **🎯 Calibrar** con música sonando y la app retrasa la imagen lo justo.

La música tiene que **sonar en el ordenador**. Si la mandas a otro aparato con Spotify Connect o Chromecast, el ordenador no la recibe. Para usar un altavoz Bluetooth sí funciona, porque el sonido sale del ordenador.

## macOS: "la app está dañada" o "no se puede abrir"

La app no está firmada con un certificado de Apple. Después de copiarla a Aplicaciones:

```
xattr -cr "/Applications/Visualizador Retro.app"
```

## Controles

| Tecla / control | Qué hace |
|---|---|
| `1` `2` `3` | Cambiar de modo |
| `F` o doble clic | Pantalla completa (sin panel; ✕ arriba a la derecha para salir) |
| `H` | Ocultar el panel |
| Sensibilidad | Cuánto se mueve todo |
| Efectos | Fuerza de los efectos en solos y partes duras (0 = apagados) |
| Voces | Cuánto mueven las voces y los medios |
| Umbral ruido | Por debajo de este nivel se considera silencio |
| 🎯 Calibrar | Escucha 8 s con el micrófono, mide cuánto tarda la música en sonar (Bluetooth, altavoces inalámbricos) y ajusta el Retardo solo |
| Retardo | Retrasa la imagen para que coincida con lo que oyes. Lo ajusta Calibrar; también se puede mover a mano |

## Desarrollo

```
npm install
npm start            # abre la app
npm run dist:linux   # AppImage, .pacman y .deb en dist/
```

La página `app/index.html` también funciona sola en Chrome o Firefox, sin Electron.

Para publicar una versión nueva: sube la versión en `package.json` y crea una Release en GitHub con la etiqueta `vX.Y.Z` (la misma versión). GitHub Actions compila para los tres sistemas y añade los instaladores a esa Release en unos 10 minutos.

## Licencia

MIT
