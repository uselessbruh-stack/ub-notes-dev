const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    minWidth: 550,
    minHeight: 700,
    
    webPreferences: {
      nodeIntegration: true
    }
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false);
  win.removeMenu();
  win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
