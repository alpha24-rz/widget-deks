# Quick Start Guide - DevCore Widget

Get started with DevCore Widget in 5 minutes! 🚀

---

## ⚡ 30-Second Setup

```bash
# 1. Clone/extract project
cd widget_alpha

# 2. Install dependencies
npm install

# 3. Start development
npm run dev

# 4. In another terminal, launch the app
npm run tauri dev
```

**✅ Done!** Widget is running.

---

## 🎯 First Steps

### 1. Open the App
- Click the green dot (window controls)
- The widget window appears

### 2. Try the Clock
- Top shows real-time clock and date
- Check the session badge

### 3. Explore Tabs
Click the icons to navigate:
- **⏱️ Timer** - Pomodoro timer
- **✅ Tasks** - Task manager
- **📝 Notes** - Quick notes
- **🔔 Alarms** - Alarm manager
- **⚡ Monitor** - CPU/RAM info
- **❤️ Info** - System information

### 4. Change Theme
- Click **⚙** gear icon in titlebar
- Select from 9 themes

### 5. Resize Window
- Click **▬▬** (size button) for Mini mode
- Click **▬▭** for Compact mode

---

## 📖 Common Tasks (1 minute each)

### Add a Task
1. Click **✅ Tasks** tab
2. Type task in input box
3. Press Enter

### Set an Alarm
1. Click **🔔 Alarms** tab
2. Enter time (e.g., "14:30")
3. Add label (optional)
4. Click "+ Set Alarm"

### Create a Note
1. Click **📝 Notes** tab
2. Type note content
3. Click "+ New Note"

### Start Pomodoro
1. Click **⏱️ Timer** tab
2. Choose mode (Work/Short/Long)
3. Click ▶ Start

### Check System Info
1. Click **⚡ Monitor** tab
2. See CPU % and RAM usage
3. Auto-updates every 2 seconds

### Enable Always-On-Top
1. Click **📌** pin icon in titlebar
2. Widget stays on top of other windows

---

## 📁 Project Structure Overview

```
widget_alpha/
├── index.html          ← App UI
├── src/main.js         ← App logic
├── src/styles.css      ← Styling
└── src-tauri/src/
    └── main.rs         ← Backend Rust
```

---

## 🔧 Development Commands

```bash
# ⚙️ Start dev server + app
npm run dev          # Terminal 1
npm run tauri dev    # Terminal 2

# 🏗️ Build for production
npm run build
npm run tauri build

# 👀 Preview production build
npm run preview

# 🧹 Clean builds
npm run clean        # If available
rm -rf dist src-tauri/target
```

---

## 💾 Your Data is Safe

All data is saved locally:
- **Tasks** ✅ - Saved automatically
- **Notes** 📝 - Saved automatically
- **Alarms** 🔔 - Saved automatically
- **Theme** 🎨 - Saved automatically
- **Preferences** ⚙️ - Saved automatically

No cloud sync, no data sharing. Private by default.

---

## 🎨 9 Built-in Themes

| Theme | Vibe | Best For |
|-------|------|----------|
| **DevCore** | Neon green | Default, developers |
| **Cyberpunk** | Magenta/cyan | Futuristic |
| **Aqua** | Blue ocean | Calming |
| **Retro** | 80s orange | Nostalgia |
| **Classic** | Matrix green | Hackers |
| **Dark** | Minimal | Professional |
| **Light** | Bright | Day mode |
| **Rose** | Pink | Aesthetic |
| **Solarized** | Balanced | OLED friendly |

---

## ❓ FAQ

**Q: Where is my data stored?**
A: Browser localStorage. Check DevTools → Application → Local Storage

**Q: Can I export my data?**
A: Yes! Open DevTools console:
```javascript
console.log(JSON.stringify(localStorage));
```

**Q: How do I reset everything?**
A: DevTools Console:
```javascript
localStorage.clear();
location.reload();
```

**Q: Can I move the window in mini mode?**
A: Yes, drag the titlebar. It's all draggable.

**Q: Does scaling / DPI work?**
A: Yes, on all platforms. Window size is logical pixels.

---

## 🚀 Next Steps

1. **Read the full README** for comprehensive docs → [README.md](README.md)

2. **Explore the API** for advanced usage → [API.md](API.md)

3. **Start developing** → [DEVELOPMENT.md](DEVELOPMENT.md)

4. **Contribute improvements** → [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 💡 Pro Tips

- **Keyboard Shortcuts** (coming soon)
- **Themes**: Try "Cyberpunk" for maximum coolness
- **Alarms**: Set 24-hour format for clarity (14:30, not 2:30 PM)
- **CPUs**: Monitor tab updates every 2 seconds
- **Tasks**: Check them off to feel productive 😎

---

## 🐛 Troubleshooting

**App won't start?**
```bash
npm install
npm run tauri info
```

**Blank screen?**
```bash
npm run build
npm run tauri dev
```

**Data lost?**
```javascript
// Check localStorage
Object.keys(localStorage).forEach(key => {
  console.log(key, localStorage.getItem(key));
});
```

---

## 📞 Need Help?

-📖 [Full Documentation](README.md)
- 🔌 [API Reference](API.md)
- 🛠️ [Development Guide](DEVELOPMENT.md)
- 🤝 [Contribute](CONTRIBUTING.md)
- 🐛 [Report Issues](../../issues)

---

## 🎉 You're All Set!

Happy productivity! 🚀

Need something? Everything you need to know is in the docs.

**Made with ❤️ by DevCore Team**