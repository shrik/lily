---
name: electron
description: "Expert guidance for Electron desktop application development. Use when building cross-platform desktop apps with JavaScript, HTML, and CSS. Covers main process, renderer process, IPC communication, security best practices, window management, native integrations, and packaging."
---

# Electron Development Skill

Comprehensive guide for building cross-platform desktop applications with Electron.

## When to Use

Activate this skill when:
- Building desktop applications with Electron
- Working with Electron main process or renderer process
- Setting up IPC (Inter-Process Communication)
- Implementing security best practices
- Packaging and distributing Electron apps
- Integrating with native OS features
- Debugging Electron applications

## Prerequisites

Check if Electron is installed:

```bash
npm list electron || echo "Electron not found"
```

If not installed:
```bash
npm install electron --save-dev
```

## Core Concepts

### Process Architecture

Electron has two types of processes:

1. **Main Process**: Controls application lifecycle, creates windows
2. **Renderer Process**: Displays web content (HTML, CSS, JS)

### Security Best Practices

**ALWAYS follow these security rules:**

1. **Context Isolation**: Always enable `contextIsolation: true`
2. **Node Integration**: Disable `nodeIntegration: false` in renderer
3. **Preload Scripts**: Use preload scripts to safely expose APIs
4. **Content Security Policy**: Implement CSP headers
5. **Remote Module**: Avoid using `remote` module (deprecated)

### Basic Setup

**main.js (Main Process):**
```javascript
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
```

**preload.js (Bridge Script):**
```javascript
const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process
// to use the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  openFile: () => ipcRenderer.invoke('dialog:openFile'),
  onUpdateCounter: (callback) => ipcRenderer.on('update-counter', callback)
});
```

**renderer.js (Renderer Process):**
```javascript
// Safe to use exposed APIs
document.getElementById('open-file').addEventListener('click', async () => {
  const file = await window.electronAPI.openFile();
  console.log('Selected file:', file);
});
```

## IPC Communication

### Pattern 1: Invoke/Handle (Recommended)

**Main Process:**
```javascript
const { ipcMain, dialog } = require('electron');

ipcMain.handle('dialog:openFile', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Text Files', extensions: ['txt'] }]
  });
  
  if (!canceled) {
    return filePaths[0];
  }
});
```

**Preload:**
```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  openFile: () => ipcRenderer.invoke('dialog:openFile')
});
```

### Pattern 2: Send/On (Events)

**Main Process:**
```javascript
ipcMain.on('counter-increment', (event) => {
  // Broadcast to all renderers
  mainWindow.webContents.send('update-counter', 1);
});
```

**Preload:**
```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  onUpdateCounter: (callback) => {
    ipcRenderer.on('update-counter', (event, value) => callback(value));
  },
  incrementCounter: () => ipcRenderer.send('counter-increment')
});
```

## Window Management

### Create Window
```javascript
const win = new BrowserWindow({
  width: 1200,
  height: 800,
  minWidth: 800,
  minHeight: 600,
  frame: true, // or false for frameless
  titleBarStyle: 'hiddenInset', // macOS only
  webPreferences: {
    preload: path.join(__dirname, 'preload.js'),
    contextIsolation: true,
    nodeIntegration: false
  }
});
```

### Window Events
```javascript
win.on('closed', () => {
  win = null;
});

win.on('maximize', () => {
  console.log('Window maximized');
});

win.on('unmaximize', () => {
  console.log('Window unmaximized');
});
```

### Multi-Window Management
```javascript
const windows = new Set();

function createWindow() {
  const win = new BrowserWindow({ /* ... */ });
  windows.add(win);
  
  win.on('closed', () => {
    windows.delete(win);
  });
}
```

## Native Integrations

### File System
```javascript
const fs = require('fs').promises;

ipcMain.handle('read-file', async (event, filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
```

### System Dialogs
```javascript
const { dialog } = require('electron');

// Open File
const { filePaths } = await dialog.showOpenDialog({
  properties: ['openFile', 'multiSelections'],
  filters: [
    { name: 'Images', extensions: ['jpg', 'png', 'gif'] },
    { name: 'All Files', extensions: ['*'] }
  ]
});

// Save File
const { filePath } = await dialog.showSaveDialog({
  defaultPath: 'untitled.txt',
  filters: [{ name: 'Text Files', extensions: ['txt'] }]
});

// Message Box
const { response } = await dialog.showMessageBox({
  type: 'question',
  buttons: ['Yes', 'No', 'Cancel'],
  defaultId: 0,
  message: 'Do you want to save changes?'
});
```

### Menu Bar
```javascript
const { Menu } = require('electron');

const template = [
  {
    label: 'File',
    submenu: [
      { label: 'New', accelerator: 'CmdOrCtrl+N', click: () => {} },
      { label: 'Open', accelerator: 'CmdOrCtrl+O', click: () => {} },
      { type: 'separator' },
      { label: 'Exit', accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q', click: () => app.quit() }
    ]
  },
  {
    label: 'Edit',
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' }
    ]
  }
];

const menu = Menu.buildFromTemplate(template);
Menu.setApplicationMenu(menu);
```

## Packaging & Distribution

### Using electron-builder

**Install:**
```bash
npm install electron-builder --save-dev
```

**package.json:**
```json
{
  "main": "main.js",
  "scripts": {
    "build": "electron-builder",
    "build:mac": "electron-builder --mac",
    "build:win": "electron-builder --win",
    "build:linux": "electron-builder --linux"
  },
  "build": {
    "appId": "com.example.app",
    "productName": "My App",
    "directories": {
      "output": "dist"
    },
    "mac": {
      "category": "public.app-category.utilities"
    },
    "win": {
      "target": "nsis"
    },
    "linux": {
      "target": "AppImage"
    }
  }
}
```

## Debugging

### DevTools in Main Process
```javascript
// Open DevTools
win.webContents.openDevTools();

// Or conditionally
if (process.env.NODE_ENV === 'development') {
  win.webContents.openDevTools();
}
```

### Debug Main Process
```bash
# macOS/Linux
electron --inspect=5858 .

# Windows
electron --inspect=5858 .
```

Then connect Chrome DevTools to `chrome://inspect`

## Common Patterns

### Auto-Updater
```javascript
const { autoUpdater } = require('electron-updater');

autoUpdater.checkForUpdatesAndNotify();
```

### Tray Icon
```javascript
const { Tray, Menu } = require('electron');
const path = require('path');

const tray = new Tray(path.join(__dirname, 'icon.png'));
const contextMenu = Menu.buildFromTemplate([
  { label: 'Show', click: () => win.show() },
  { label: 'Quit', click: () => app.quit() }
]);
tray.setContextMenu(contextMenu);
```

### Global Shortcuts
```javascript
const { globalShortcut } = require('electron');

app.whenReady().then(() => {
  globalShortcut.register('CommandOrControl+X', () => {
    console.log('Shortcut pressed');
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
```

## Best Practices Checklist

- [ ] Context isolation enabled
- [ ] Node integration disabled in renderer
- [ ] Preload scripts used for IPC
- [ ] CSP headers implemented
- [ ] No use of deprecated `remote` module
- [ ] Error handling in IPC handlers
- [ ] Window lifecycle properly managed
- [ ] Native menus for better UX
- [ ] Proper app packaging configuration
- [ ] Auto-updater implemented (if needed)

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Security Guide](https://www.electronjs.org/docs/latest/tutorial/security)
- [Electron Fiddle](https://www.electronjs.org/fiddle) - Interactive examples
- [electron-builder](https://www.electron.build/) - Packaging tool

---

Remember: Security first! Always use context isolation and preload scripts. Never expose Node.js APIs directly to renderer processes.
