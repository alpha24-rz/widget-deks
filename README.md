# DevCore Widget (Tauri + Vanilla JS/TS + Rust)

Widget desktop modern dan produktivitas untuk Windows/macOS/Linux, dibuat dengan Tauri, vanilla HTML/CSS/JS, dan backend Rust.

## 📌 Ikhtisar

- Nama: `widget_alpha`
- Versi: `0.1.0`
- Platform: Desktop (Tauri)
- Frontend: HTML + CSS + JavaScript, Vite
- Backend: Rust (command `get_cpu_usage`, `get_ram_info`)
- Storage: `localStorage` untuk settings, notes, tasks, alarms

## ✨ Fitur Utama

1. Clock real-time + tanggal
2. Pomodoro timer (work/short/long/custom)
3. Alarm dengan notifikasi
4. Task manager (simpan otomatis `localStorage`)
5. Notes (CRUD, simpan otomatis)
6. Theme picker (9 tema built-in)
7. Mode jendela: `mini` / `compact`
8. Always On Top toggle (Tauri API)
9. CPU & RAM info via command Rust

## 🧱 Struktur Folder

- `index.html` – UI utama
- `src/main.js` – logika widget (tema, tab, pomodoro, notes, tasks, alarm, AOT)
- `src/styles.css` – style dasar
- `src/main.ts` – contoh invoke Tauri command (greet)
- `src-tauri/src/main.rs` – backend command Tauri
- `package.json` – dependencies & scripts
- `tauri.conf.json` – konfigurasi aplikasi Tauri

## 🚀 Setup & Jalankan

1. `npm install`
2. `npm run dev` (development frontend)
3. `npm run build` (build produksi)
4. `npm run preview` (preview build)
5. `npm run tauri` (jalankan Tauri desktop app)

> Opsional untuk packaging: `cargo tauri build`

## 🛠️ Command Tauri (Rust)

- `get_cpu_usage() -> f32`
- `get_ram_info() -> { percentage, used, total }`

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

## 📝 Lisensi

Tambahkan file `LICENSE` (misal MIT) bila ingin open source.

---

## 🔍 Catatan Pengembangan

- `src/main.ts` saat ini menggunakan command demo `greet` dari template Tauri.
- `src/main.js` berisi semua fitur widget (pomodoro, kalender, note, tema, dsb).
- Disarankan untuk menambahkan dokumentasi screenshot dan demo di README.

