// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Engineer Academy System", // ✅ هنا حطيت اسم النافذة
    icon: path.join(__dirname, 'assets', 'my_logo.ico'), // ✅ هنا تحط مسار الأيقونة
    webPreferences: {
      nodeIntegration: false,          // أمان: منع الوصول المباشر لـ Node
      contextIsolation: true,          // أمان: العزل بين Renderer و Preload
      preload: path.join(__dirname, 'preload.js') // تحميل كود Preload
    }
  });

  // تحميل الصفحة الرئيسية
  win.loadURL('https://eskooly.com/bb/signin.php');
  win.on('page-title-updated', (event) => {
  event.preventDefault(); // يمنع أي تغيير للعنوان
  win.setTitle("Engineer Academy System");
});

  // ✅ شيل شريط القوائم نهائيًا
  win.setMenu(null);

  // لو عايز تفتح DevTools أثناء التطوير
  // win.webContents.openDevTools();
}

// جاهزية الابليكيشن
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// خروج كامل لما كل النوافذ تتقفل
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
