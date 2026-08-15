"use strict";
const electron = require("electron");
const path = require("node:path");
let win;
function createWindow() {
  win = new electron.BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      nodeIntegration: true,
      contextIsolation: false
    }
  });
  win.webContents.openDevTools();
  const devUrl = process.env.VITE_DEV_SERVER_URL || "http://localhost:5173";
  win.loadURL(devUrl).catch(() => {
    setTimeout(() => {
      win == null ? void 0 : win.loadURL(devUrl);
    }, 500);
  });
}
electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    electron.app.quit();
    win = null;
  }
});
electron.app.whenReady().then(createWindow);
