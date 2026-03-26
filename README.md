# DevCore Widget

<div align="center">

**Aplikasi Desktop Widget Produktivitas Modern Berbasis Tauri**

[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-blue)](https://tauri.app)
[![Version](https://img.shields.io/badge/Version-0.1.0-green)](.)
[![License](https://img.shields.io/badge/License-MIT-orange)](LICENSE)

Aplikasi desktop widget ringan dan multi-fungsional untuk meningkatkan produktivitas Anda dengan antarmuka futuristik berbasis teknologi modern.

[Fitur](#fitur-utama) • [Instalasi](#instalasi--setup) • [Panduan Penggunaan](#panduan-penggunaan) • [Struktur Proyek](#struktur-proyek) • [Pengembangan](#pengembangan)

</div>

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Teknologi Stack](#teknologi-stack)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi & Setup](#instalasi--setup)
- [Panduan Penggunaan](#panduan-penggunaan)
- [Struktur Proyek](#struktur-proyek)
- [API & Commands](#api--commands)
- [Konfigurasi](#konfigurasi)
- [Pengembangan](#pengembangan)
- [Build & Deployment](#build--deployment)
- [Troubleshooting](#troubleshooting)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

---

## 🎯 Tentang Proyek

**DevCore Widget** adalah aplikasi desktop yang dirancang untuk membantu pengguna mengelola produktivitas mereka dengan fitur-fitur terintegrasi seperti timer, task management, dan monitoring sistem. Dengan antarmuka yang elegan dan responsif, aplikasi ini menawarkan pengalaman pengguna yang superior.

**Informasi Proyek:**
- **Nama:** widget_alpha
- **Versi:** 0.1.0
- **Status:** Alpha (Pengembangan Aktif)
- **Platform:** Desktop (Windows, macOS, Linux)
- **Lisensi:** MIT

---

## ✨ Fitur Utama

### 🕐 Real-Time Clock & Calendar
- Tampilan jam digital dengan format 24 jam
- Tanggal real-time dengan informasi hari
- Animasi flicker yang elegan
- Mode session tracking

### ⏱️ Pomodoro Timer
- Mode timer yang dapat dikustomisasi:
  - **Work:** 25 menit (default)
  - **Short Break:** 5 menit
  - **Long Break:** 15 menit
  - **Custom:** Durasi sesuai kebutuhan
- Progress visualization dengan SVG ring
- Auto-play next session atau pause otomatis
- Notifikasi saat timer selesai

### 🔔 Alarm Management
- Buat multiple alarms dengan label custom
- Set waktu alarm dengan precision
- List alarm yang tersimpan
- Notifikasi suara saat alarm berbunyi
- Hapus alarm yang sudah tidak diperlukan
- Persistent storage menggunakan localStorage

### ✅ Task Manager
- Buat dan kelola task dengan mudah
- Tandai task sebagai selesai/tidak selesai
- Edit task yang sudah ada
- Hapus task yang tidak diperlukan
- Penyimpanan otomatis ke localStorage
- View total dan completed tasks

### 📝 Notes & Quick Memo
- Buat notes atau quick memo
- Edit dan update notes kapan saja
- Hapus notes yang tidak dibutuhkan
- Markdown support (basic)
- Auto-save ke localStorage
- Search & filter notes

### 🎨 Theme Customization
9 tema built-in dengan palet warna yang berbeda:
1. **DevCore** - Default theme (hijau neon)
2. **Cyberpunk** - Futuristik (magenta/cyan)
3. **Aqua** - Tema biru (aqua blue)
4. **Retro** - Vintage 80s (orange)
5. **Classic** - Terminal green
6. **Dark** - Minimalist dark
7. **Light** - Terang professional
8. **Rose** - Tema pink (rose)
9. **Solarized** - Developer-friendly

### 🪟 Window Size Modes
- **Mini Mode:** Titlebar + Clock only (Height: 150px)
- **Compact Mode:** Full features (Height: 550px)
- Persistent mode preferences
- Smooth transitions

### 📌 Always On Top
- Toggle window untuk stay on top
- Berguna untuk monitoring saat multitasking
- Persistent preference storage

### 💻 System Monitoring
- **CPU Usage:** Real-time CPU percentage
- **Memory Info:** RAM usage dengan status detail
- Data fetched dari backend Rust
- Informasi diperbarui secara periodik

---

## 🛠️ Teknologi Stack

### Frontend
| Teknologi | Fungsi |
|-----------|--------|
| **HTML5** | Markup & struktur |
| **CSS3** | Styling & animasi |
| **JavaScript (ES6+)** | Business logic & interaksi |
| **TypeScript** | Type safety (partial) |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility framework |

### Backend
| Teknologi | Fungsi |
|-----------|--------|
| **Rust** | Command handlers |
| **Sysinfo crate** | System info retrieval |
| **Serde** | JSON serialization |

### Framework & Tools
| Tool | Versi | Fungsi |
|------|-------|--------|
| **Tauri** | 2.10.1 | Desktop app framework |
| **Tauri CLI** | 2.10.1 | CLI tools |
| **Node.js** | 18+ | Runtime environment |
| **Cargo** | Latest | Rust package manager |

---

## 🔧 Persyaratan Sistem

### Kebutuhan Minimal
- **OS:** Windows 7+, macOS 10.13+, atau Linux (Ubuntu 16.04+)
- **RAM:** 512 MB
- **Storage:** 100 MB (untuk instalasi)
- **Display:** 1024x768 minimum

### Kebutuhan Pengembangan
```
Node.js         >= 16.0
npm/yarn        >= 7.0
Rust            >= 1.60
Cargo           >= Latest
Visual Studio   >= 2019 (Windows only)
```

---

## 📦 Instalasi & Setup

### 1. Clone Repository atau Extract Files

```bash
cd widget_alpha
```

### 2. Install Dependencies

```bash
npm install
```

Ini akan menginstal:
- Dependencies frontend (Tauri API, Tailwind CSS, dll)
- Tauri CLI
- DevDependencies (Vite, TypeScript)

### 3. Verifikasi Tauri Installation

Pastikan Rust toolchain tersedia:

```bash
rustc --version
cargo --version
```

Jika belum terinstall, download dari [https://rustup.rs/](https://rustup.rs/)

### 4. Jalankan Development Environment

#### Opsi A: Development Mode (Hot Reload)

**Terminal 1 - Frontend Dev Server:**
```bash
npm run dev
```

**Terminal 2 - Launch Tauri App:**
```bash
npm run tauri dev
```

Aplikasi akan launch dengan automatic reload saat kode berubah.

#### Opsi B: Preview Mode

```bash
npm run build
npm run preview
```

#### Opsi C: Direct Build

```bash
npm run tauri
```

---

## 📖 Panduan Penggunaan

### Navigasi Antarmuka

```
┌─────────────────────────────────┐
│ ◉ ◯ ◯  DevCore Widget  ⚙ ⌛ 📌 │ ← Titlebar (draggable)
├─────────────────────────────────┤
│                                 │
│      12:34:56                   │ ← Real-time Clock Display
│      Senin, 25 Maret 2026       │
│     🟢 Session Active           │
│                                 │
├─────────────────────────────────┤
│ ⏱ | ✅ | 📝 | 🔔 | ⚡ | ❤️      │ ← Tab Navigation
├─────────────────────────────────┤
│                                 │
│     [Active Panel Content]      │ ← Content Area (scrollable)
│                                 │
├─────────────────────────────────┤
│ CPU: 45% | RAM: 8.2/16.0 GB    │ ← Status Bar
└─────────────────────────────────┘
```

### ⏱️ Menggunakan Pomodoro Timer

1. **Buka Tab Timer** → Klik icon ⏱️
2. **Pilih Mode:**
   - Klik button mode (Work/Short/Long/Custom)
   - Untuk custom, input durasi custom di field
3. **Mulai Timer** → Klik tombol ▶ Start
4. **Kontrol:**
   - Pause: ⏸ (pause eksekusi timer)
   - Reset: 🔄 (reset ke durasi awal)
   - Next: ⏭️ (lanjut ke session berikutnya)

### ✅ Task Management

1. **Buka Tab Tasks** → Klik icon ✅
2. **Tambah Task:**
   - Input field: "Masukkan task baru..."
   - Tekan Enter atau klik `+ Add Task`
3. **Manajemen Task:**
   - ☑️ Centang untuk mark as done (strikethrough)
   - 🗑️ Hapus dengan klik delete button
   - Edit langsung di input (edit mode)
4. **Auto-save** → Semua perubahan disimpan otomatis

### 📝 Notes Management

1. **Buka Tab Notes** → Klik icon 📝
2. **Buat Note Baru:**
   - Textarea: "Tulis catatan di sini..."
   - Klik tombol `+ New Note`
3. **Edit Note:**
   - Klik note untuk fokus textarea
   - Edit text sesuai kebutuhan
   - Tekan Ctrl+S atau klik Save
4. **Hapus Note:**
   - Klik ❌ button pada setiap note
   - Konfirmasi penghapusan

### 🔔 Alarm Management

1. **Buka Tab Alarms** → Klik icon 🔔
2. **Buat Alarm:**
   - Input waktu dalam format HH:MM (24-hour)
   - Input label (opsional, default: "Alarm")
   - Klik `+ Set Alarm`
3. **Daftar Alarm:**
   - Lihat semua alarm aktif
   - Waktu, label, dan status
4. **Hapus Alarm:**
   - Klik ❌ button untuk remove alarm
5. **Notifikasi:** Saat waktu alarm tiba, akan ada notifikasi suara

### 🎨 Mengubah Theme

1. **Buka Theme Picker:**
   - Klik icon ⚙ di titlebar
   - Atau buka Settings panel
2. **Pilih Theme:**
   - Grid 2x5 menampilkan 9 tema
   - Hover preview nama & warna accent
   - Klik untuk apply theme
3. **Preference Saved:** Theme dipilih disimpan otomatis

### 🪟 Mengatur Window Size

1. **Mini Mode** (Small)
   - Klik icon ▬▬ di titlebar
   - Hanya clock yang ditampilkan
   - Height: 150px

2. **Compact Mode** (Default)
   - Klik icon ▬▭ di titlebar
   - Semua fitur tersedia
   - Height: 550px


---

## 🏗️ Struktur Proyek

### Directory Tree

```
widget_alpha/
├── 📄 index.html              # Main HTML entry point
├── 📄 package.json            # NPM dependencies & scripts
├── 📄 tsconfig.json           # TypeScript configuration
├── 📄 vite.config.ts          # Vite build configuration
├── 📄 tauri.conf.json         # Tauri app configuration
├── 📄 README.md               # Documentation (ini)
│
├── 📁 src/                    # Frontend source files
│   ├── 📄 main.ts             # TypeScript entry (Tauri command example)
│   ├── 📄 main.js             # Main logic & widget functionality
│   ├── 📄 input.css           # Tailwind CSS input
│   ├── 📄 output.css          # Compiled Tailwind output
│   ├── 📄 styles.css          # Custom styles & animations
│   └── 📁 assets/             # Static assets folder
│
├── 📁 src-tauri/              # Backend (Rust) source
│   ├── 📄 Cargo.toml          # Rust dependencies
│   ├── 📄 build.rs            # Build script
│   ├── 📄 tauri.conf.json     # Tauri config (mirror)
│   ├── 📁 src/
│   │   ├── 📄 main.rs         # Main Tauri application
│   │   └── 📄 lib.rs          # Library definitions
│   ├── 📁 gen/                # Generated Tauri files
│   │   └── 📁 schemas/        # JSON schemas
│   ├── 📁 icons/              # Application icons
│   └── 📁 target/             # Cargo build outputs (gitignored)
│
└── 📁 dist/                   # Build output (generated, gitignored)
```

### File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | HTML template dengan struktur widget UI |
| `src/main.js` | Core logic: themes, timers, tasks, notes, alarms, AOT |
| `src/main.ts` | Example Tauri command integration |
| `src/styles.css` | Custom CSS, animations, theme overrides |
| `src-tauri/src/main.rs` | Tauri commands: CPU/RAM monitoring |
| `tauri.conf.json` | App config: window size, permissions, metadata |
| `vite.config.ts` | Vite build configuration |
| `tsconfig.json` | TypeScript compiler options |

---

## 🔌 API & Commands

### Tauri Backend Commands

#### 1. `get_cpu_usage()`

Mendapatkan persentase penggunaan CPU real-time.

**Signature:**
```rust
fn get_cpu_usage() -> f32
```

**Returns:** Persentase CPU (0.0 - 100.0)

**Example Usage (JavaScript):**
```javascript
import { invoke } from "@tauri-apps/api/core";

async function fetchCPUUsage() {
  try {
    const cpuPercentage = await invoke("get_cpu_usage");
    console.log(`CPU Usage: ${cpuPercentage}%`);
    return cpuPercentage;
  } catch (error) {
    console.error("Failed to get CPU usage:", error);
  }
}
```

#### 2. `get_ram_info()`

Mendapatkan informasi penggunaan RAM yang detail.

**Signature:**
```rust
fn get_ram_info() -> RamInfo

struct RamInfo {
    percentage: String,    // e.g., "45.0%"
    used: String,         // e.g., "8.2 GB"
    total: String,        // e.g., "16.0 GB"
}
```

**Example Usage (JavaScript):**
```javascript
import { invoke } from "@tauri-apps/api/core";

async function fetchRAMInfo() {
  try {
    const ramInfo = await invoke("get_ram_info");
    console.log(`RAM: ${ramInfo.used} / ${ramInfo.total} (${ramInfo.percentage})`);
    return ramInfo;
  } catch (error) {
    console.error("Failed to get RAM info:", error);
  }
}
```

### LocalStorage Schema

Data disimpan menggunakan browser's localStorage API.

#### Notes Storage
```javascript
// Key: dc-notes (JSON array)
[
  { id: "note-1", content: "Content of note...", created: 1234567890 },
  { id: "note-2", content: "Another note...", created: 1234567891 }
]
```

#### Tasks Storage
```javascript
// Key: dc-tasks (JSON array)
[
  { id: "task-1", title: "Task title", completed: false, created: 1234567890 },
  { id: "task-2", title: "Another task", completed: true, created: 1234567891 }
]
```

#### Alarms Storage
```javascript
// Key: dc-alarms (JSON array)
[
  { id: "alarm-1", time: "14:30", label: "Meeting", active: true },
  { id: "alarm-2", time: "09:00", label: "Wake up", active: true }
]
```

#### Preferences Storage
```javascript
// Theme preference
localStorage.getItem('dc-theme') // "default" | "cyberpunk" | "aqua" | ...

// Window size mode
localStorage.getItem('dc-size') // "mini" | "compact"

// Always on Top
localStorage.getItem('dc-aot') // "true" | "false"
```

---

## ⚙️ Konfigurasi

### Tauri Configuration (tauri.conf.json)

```json
{
  "productName": "DevCore Widget",
  "version": "0.1.0",
  "identifier": "com.devcore.widget",
  "build": {
    "frontendDist": "../dist",
    "devUrl": "http://localhost:5173",
    "beforeDevCommand": "npm run dev",
    "beforeBuildCommand": "npm run build"
  },
  "app": {
    "windows": [{
      "title": "DevCore Widget",
      "width": 376,
      "height": 550,
      "resizable": false,
      "fullscreen": false,
      "decorations": false,
      "transparent": true
    }],
    "security": {
      "csp": "upgrade-insecure-requests"
    }
  }
}
```

**Key Settings:**
- `width: 376px, height: 550px` → Default window size
- `resizable: false` → Window tidak bisa di-resize
- `decorations: false` → Custom titlebar
- `transparent: true` → Transparent background

### Vite Configuration (vite.config.ts)

```typescript
// Konfigurasi untuk optimasi build dan dev server
// CSS preprocessing, asset handling, dll
```

### TypeScript Configuration (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"]
  }
}
```

---

## 🚀 Pengembangan

### Development Workflow

#### Setup Development Environment

```bash
# 1. Install dependencies
npm install

# 2. Start frontend dev server
npm run dev

# 3. (In another terminal) Launch Tauri app
npm run tauri dev
```

#### Hot Module Replacement (HMR)

Vite akan automatically reload saat Anda mengedit files:
- `.js`, `.ts` → Logic changes
- `.css` → Style changes
- `.html` → Template changes

#### Debugging

##### Frontend Debugging
1. **Open DevTools:** `F12` atau `Ctrl+Shift+I`
2. **Console:** Lihat errors dan logs
3. **Network:** Monitor API calls
4. **Application:** Inspect localStorage

##### Backend Debugging
```bash
# Run with verbose logging
RUST_LOG=debug npm run tauri dev

# Or in Cargo
cargo run --manifest-path src-tauri/Cargo.toml
```

### Code Structure

#### Main.js Organization

```javascript
// ├─ HELPERS (utility functions)
// ├─ THEMES (theme definitions)
// ├─ ALWAYS ON TOP (AOT functionality)
// ├─ SIZE MODES (window sizing)
// ├─ THEME PICKER (theme selection)
// ├─ CLOCK (time display)
// ├─ SESSION TRACKING (session management)
// ├─ POMODORO TIMER (timer logic)
// ├─ TABS & PANELS (navigation)
// ├─ TASKS (task management)
// ├─ NOTES (notes management)
// ├─ ALARMS (alarm management)
// ├─ SYSTEM MONITORING (CPU/RAM)
// └─ INITIALIZATION (startup logic)
```

#### Adding New Features

**Steps:**
1. Plan feature requirements
2. Add HTML in `index.html` with unique IDs
3. Add CSS in `src/styles.css`
4. Add logic in `src/main.js`
5. Wire up event listeners in initialization
6. Test in development mode
7. Build and test production

**Example: Adding a new tab**

```html
<!-- 1. Add to index.html -->
<button class="tab" data-tab="mynewfeature">🎯</button>
<div class="panel" id="mynewfeature-panel">
  <!-- Content -->
</div>
```

```javascript
// 2. Add to main.js
function initMyNewFeature() {
  // Initialize feature
  console.log("Feature initialized");
}

// 3. Add to init() function
document.addEventListener("DOMContentLoaded", () => {
  // ... existing init code
  initMyNewFeature();
});
```

---

## 🔨 Build & Deployment

### Production Build

#### Step 1: Build Frontend

```bash
npm run build
```

Output akan ada di `dist/` folder.

#### Step 2: Build Tauri Application

```bash
npm run tauri build
```

Ini akan:
- Bundle frontend assets
- Compile Rust backend
- Create executable installer

#### Output Locations (by OS)

| OS | Output Path |
|----|----|
| Windows | `src-tauri/target/release/` |
| macOS | `src-tauri/target/release/bundle/macos/` |
| Linux | `src-tauri/target/release/bundle/deb/` |

### Release Configuration

Edit `tauri.conf.json` untuk production:

```json
{
  "version": "0.1.0",
  "build": {
    "devUrl": "",  // Empty untuk production
    "beforeBuildCommand": "npm run build"
  }
}
```

### Packaging & Distribution

#### Windows
```bash
# MSI Installer
cargo tauri build --target x86_64-pc-windows-msvc
```

#### macOS
```bash
# DMG Installer
cargo tauri build --target x86_64-apple-darwin
```

#### Linux
```bash
# DEB Package
cargo tauri build --target x86_64-unknown-linux-gnu
```

---

## 🐛 Troubleshooting

### Common Issues & Solutions

#### Issue: "npm: command not found"
**Solution:**
- Install Node.js dari https://nodejs.org/
- Verify: `node --version && npm --version`

#### Issue: "Rust not found"
**Solution:**
```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add to PATH
source $HOME/.cargo/env
```

#### Issue: "Tauri build fails on Windows"
**Solution:**
- Install Visual Studio 2019 or 2022 dengan C++ tools
- Restart terminal setelah instalasi

#### Issue: "localStorage data tidak persisten"
**Solution:**
- Tauri desktop app memiliki localStorage tersendiri
- Data disimpan in: `AppData/Local/Roaming/com.devcore.widget` (Windows)

#### Issue: "CPU/RAM info tidak muncul"
**Solution:**
```bash
# Rebuild Rust backend
cargo clean
cargo build --manifest-path src-tauri/Cargo.toml --release
```

#### Issue: "Window tidak bisa di-move/drag"
**Solution:**
- Pastikan titlebar memiliki `-webkit-app-region: drag`
- Check `index.html` titlebar element

#### Issue: "Theme tidak berubah"
**Solution:**
```javascript
// Manual theme reset
localStorage.clear();
location.reload();
```

---

## 🤝 Kontribusi

Kami menerima kontribusi dari komunitas! Berikut caranya:

### Reporting Issues
1. Buka [Issues](../../issues)
2. Deskripsi masalah dengan jelas
3. Terlampir screenshot/video jika memungkinkan
4. Informasi sistem (OS, Node version, dll)

### Contributing Code

1. **Fork** repository
2. **Create feature branch:** `git checkout -b feature/my-feature`
3. **Make changes** dengan meaningful commits
4. **Push** ke branch: `git push origin feature/my-feature`
5. **Create Pull Request** dengan deskripsi perubahan

### Development Guidelines

- Follow existing code style
- Add comments untuk logic kompleks
- Test changes sebelum submit PR
- Keep commits atomic dan descriptive

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah **MIT License** - lihat file [LICENSE](LICENSE) untuk detail lengkap.

**Singkatnya:**
- ✅ Commercial use
- ✅ Modification
- ✅ Distribution
- ✅ Private use
- ❌ Liability
- ❌ Warranty

---

## 📞 Support & Contact

Jika Anda memiliki pertanyaan atau butuh bantuan:

- **Issues:** Buka GitHub Issues untuk bug reports
- **Discussions:** Gunakan GitHub Discussions untuk Q&A
- **Documentation:** Baca README & inline comments

---

## 🎉 Acknowledgments

Terima kasih kepada:
- **Tauri Team** - Framework yang amazing
- **Rust Community** - Language yang powerful
- **Contributors** - Yang telah berkontribusi

---

**Made with ❤️ by DevCore Team**

*Last Updated: March 25, 2026*

Contoh pemanggilan di frontend:

```js
import { invoke } from "@tauri-apps/api/core";

const cpu = await invoke("get_cpu_usage");
const ram = await invoke("get_ram_info");
```

## 💾 Penyimpanan Lokal

- `dc-theme` (tema)
- `dc-size` (mode mini/compact)
- `dc-aot` (always-on-top)
- `dc-alarms`
- `dc-tasks`
- `dc-notes-v2`

## 🛠️ Kontribusi

1. Fork repositori
2. Buat branch `feature/*` atau `fix/*`
3. Commit + push
4. Buka PR


## 🔍 Catatan Pengembangan

- `src/main.ts` saat ini menggunakan command demo `greet` dari template Tauri.
- `src/main.js` berisi semua fitur widget (pomodoro, kalender, note, tema, dsb).
- Disarankan untuk menambahkan dokumentasi screenshot dan demo di README.

