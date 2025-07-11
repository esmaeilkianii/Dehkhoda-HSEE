// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // نکته مهم: این تنظیمات برای اپلیکیشن‌های آفلاین که به منابع محلی دسترسی دارند امن است
      nodeIntegration: true,
      contextIsolation: false,
    },
    icon: path.join(__dirname, 'assets/icon.png') // مسیر آیکون برنامه
  });

  // بارگذاری فایل index.html
  mainWindow.loadFile('index.html');

  // می‌توانید منوی پیش‌فرض را حذف کنید
  // mainWindow.setMenu(null);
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