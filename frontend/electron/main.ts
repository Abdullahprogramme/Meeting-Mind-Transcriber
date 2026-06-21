import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import { spawn, ChildProcess } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow: BrowserWindow | null = null;
let pythonBackend: ChildProcess | null = null;

const isDev = !app.isPackaged;

function checkBackendHealth(): Promise<boolean> {
  return new Promise((resolve) => {
    const req = http.get('http://127.0.0.1:8766/api/status', (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(2000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitForBackend(maxAttempts = 30, intervalMs = 500): Promise<boolean> {
  for (let i = 0; i < maxAttempts; i++) {
    const isUp = await checkBackendHealth();
    if (isUp) {
      console.log(`[Electron] Backend is ready (attempt ${i + 1}/${maxAttempts})`);
      return true;
    }
    await new Promise(r => setTimeout(r, intervalMs));
  }
  return false;
}

async function startBackend() {
  if (isDev) {
    console.log("[Electron] Skipping backend spawn in dev mode (run it manually in a separate terminal).");
    return;
  }

  // cwd must be the PARENT of "backend/" so that uvicorn can resolve "backend.main:app"
  const backendCwd = process.resourcesPath;
  const pythonExecutable = path.join(
    process.resourcesPath, 
    '.venv', 
    process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python'
  );

  console.log(`[Electron] Spawning backend...`);
  console.log(`[Electron]   python: ${pythonExecutable}`);
  console.log(`[Electron]   cwd:    ${backendCwd}`);

  pythonBackend = spawn(pythonExecutable, [
    "-m", "uvicorn", 
    "backend.main:app", 
    "--host", "127.0.0.1",
    "--port", "8766"
  ], { cwd: backendCwd });

  pythonBackend.stdout?.on('data', (data) => {
    console.log(`[Backend] ${data.toString()}`);
  });
  pythonBackend.stderr?.on('data', (data) => {
    // uvicorn logs to stderr by default, so this is normal output too
    console.log(`[Backend] ${data.toString()}`);
  });

  pythonBackend.on('error', (err) => {
    console.error(`[Electron] Failed to spawn backend process:`, err);
    dialog.showErrorBox(
      'Backend Error',
      `Failed to start the Python backend:\n${err.message}\n\nPath: ${pythonExecutable}`
    );
  });

  pythonBackend.on('exit', (code, signal) => {
    console.log(`[Electron] Backend process exited with code ${code}, signal ${signal}`);
    if (code !== null && code !== 0) {
      dialog.showErrorBox(
        'Backend Crashed',
        `The Python backend exited unexpectedly (code ${code}).\nPlease check that all dependencies are installed.`
      );
    }
  });
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 780,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#0F1117',
    frame: false,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(app.getAppPath(), 'dist-electron', 'preload.cjs')
    }
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), 'dist', 'index.html'));
  }
}

app.whenReady().then(async () => {
  await startBackend();
  
  if (!isDev) {
    // Wait for backend health check instead of blind timeout
    const backendReady = await waitForBackend();
    if (!backendReady) {
      console.error('[Electron] Backend did not become ready in time');
      dialog.showErrorBox(
        'Backend Timeout',
        'The Python backend did not start within 15 seconds.\nThe app will launch anyway, but features may not work.'
      );
    }
  }

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  app.quit();
});

app.on('before-quit', () => {
  if (pythonBackend) {
    pythonBackend.kill();
  }
});

ipcMain.handle('open-save-dialog', async (event, options) => {
  if (!mainWindow) return null;
  return await dialog.showSaveDialog(mainWindow, options);
});

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

ipcMain.on('close-app', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.on('minimize-app', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.on('maximize-app', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});
