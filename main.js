const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const net = require('net');

let mainWindow;
let nextServerProcess;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

async function createWindow() {
  const port = await getFreePort();
  const isDev = !app.isPackaged;
  
  let serverPath;
  let cwd;
  
  if (isDev) {
    serverPath = path.join(__dirname, '.next', 'standalone', 'server.js');
    cwd = path.join(__dirname, '.next', 'standalone');
  } else {
    // Packaged app uses the standalone folder we placed in resources
    serverPath = path.join(process.resourcesPath, 'standalone', 'server.js');
    cwd = path.join(process.resourcesPath, 'standalone');
  }

  console.log('Starting Next.js Server at:', serverPath);
  
  const env = {
    ...process.env,
    ELECTRON_RUN_AS_NODE: '1',
    NODE_ENV: 'production',
    PORT: port,
    HOSTNAME: '127.0.0.1'
  };

  if (!isDev) {
    env.NODE_PATH = path.join(cwd, 'standalone_node_modules');
  }

  nextServerProcess = spawn(process.execPath, [serverPath], {
    cwd: cwd,
    env: env
  });

  nextServerProcess.stdout.on('data', (data) => {
    console.log(`[Next]: ${data.toString().trim()}`);
  });

  let errorLog = '';
  nextServerProcess.stderr.on('data', (data) => {
    const errStr = data.toString();
    console.error(`[Next Error]: ${errStr.trim()}`);
    errorLog += errStr;
  });

  nextServerProcess.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      const { dialog } = require('electron');
      dialog.showErrorBox(
        'Next.js Server Crashed',
        `The backend server exited unexpectedly with code ${code}.\n\nLog:\n${errorLog.substring(0, 500)}`
      );
    }
  });

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    title: "Nuwa Distiller",
    backgroundColor: '#050505'
  });

  const loadNextUrl = () => {
    if (!mainWindow) return;
    mainWindow.loadURL(`http://localhost:${port}`).catch(() => {
      if (mainWindow) {
        setTimeout(loadNextUrl, 500);
      }
    });
  };
  
  setTimeout(loadNextUrl, 1000);

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  if (nextServerProcess) {
    nextServerProcess.kill();
  }
});
