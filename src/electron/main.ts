import { app, BrowserWindow, Menu } from "electron";
import { getPreloadPath, getUIPath } from "./pathResolver.js";
import { isDev } from "./utils.js";

function createWindow() {
  const window = new BrowserWindow({
    show: false,
    webPreferences: {
      preload: getPreloadPath(),
    },
  });

  if (isDev()) {
    window.maximize();
    window.loadURL("http://localhost:5123");
  } else {
    window.loadFile(getUIPath());
    Menu.setApplicationMenu(null);
  }

  window.show();
}

app.whenReady().then(async () => {
  try {
    createWindow();
  } catch (err) {
    console.log("[bootstrap] backend unreachable : ", err);
    app.quit();
  }

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
