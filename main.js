// Visualizador Retro — proceso principal de Electron.
// Abre la ventana y concede el audio sin preguntar cada vez:
//  - Windows y macOS (13+): captura el audio del sistema ("loopback") sin instalar nada.
//  - Linux: la entrada por defecto de la app es el monitor de la salida (PULSE_SOURCE).
const { app, BrowserWindow, session, desktopCapturer, Menu, shell } = require('electron');
const path = require('path');

// Linux: Chromium no enseña las entradas "Monitor of …" de PipeWire/PulseAudio.
// Hacemos que la entrada por defecto de la app sea el monitor de la salida actual.
// Si el usuario lanza la app con su propio PULSE_SOURCE, se respeta.
if (process.platform === 'linux' && !process.env.PULSE_SOURCE) {
  process.env.PULSE_SOURCE = '@DEFAULT_MONITOR@';
}
// búfer de captura pequeño (10 ms) para que la imagen no vaya detrás de la música
if (process.platform === 'linux' && !process.env.PULSE_LATENCY_MSEC) {
  process.env.PULSE_LATENCY_MSEC = '10';
}

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('ozone-platform-hint', 'auto'); // Wayland nativo cuando lo hay

const ALLOWED = ['media', 'display-capture', 'fullscreen'];

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 640,
    minHeight: 360,
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    title: 'Visualizador Retro',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // los enlaces externos se abren en el navegador, no dentro de la app
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((wc, perm, cb) => cb(ALLOWED.includes(perm)));
  ses.setPermissionCheckHandler((wc, perm) => ALLOWED.includes(perm));

  // getDisplayMedia() en la página: devolvemos la pantalla principal + el audio del sistema.
  // La página para el vídeo al momento; solo usa el audio.
  ses.setDisplayMediaRequestHandler((request, callback) => {
    desktopCapturer
      .getSources({ types: ['screen'] })
      .then((sources) => {
        if (!sources.length) return callback(null);
        callback({ video: sources[0], audio: process.platform === 'linux' ? undefined : 'loopback' });
      })
      .catch(() => callback(null));
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
