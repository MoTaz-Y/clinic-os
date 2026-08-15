import { app, BrowserWindow } from 'electron';
import path from 'node:path';

let win: BrowserWindow | null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.webContents.openDevTools();

  const devUrl = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';

  win.loadURL(devUrl).catch(() => {
    // إعادة محاولة سريعة في حال تأخر بدء Vite dev server
    setTimeout(() => {
      win?.loadURL(devUrl);
    }, 500);
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
    win = null;
  }
});

app.whenReady().then(createWindow);
