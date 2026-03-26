# Development Guide - DevCore Widget

Panduan lengkap untuk developer yang ingin mengembangkan atau memodifikasi DevCore Widget.

## 📋 Daftar Isi

- [Setup Development Environment](#setup-development-environment)
- [Project Architecture](#project-architecture)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Common Tasks](#common-tasks)
- [Performance Tips](#performance-tips)
- [Debugging Guide](#debugging-guide)

---

## 🔧 Setup Development Environment

### Prerequisites

```bash
# Check versions
node --version  # >= 16.0.0
npm --version   # >= 7.0.0
rustc --version # >= 1.60.0
cargo --version # Latest
```

### Step-by-Step Setup

#### 1. Clone & Install

```bash
cd widget_alpha
npm install
```

#### 2. Verify Tauri Installation

```bash
npm run tauri info
```

Output akan menampilkan:
- Tauri CLI version
- Rust toolchain info
- OS & platform info
- Node.js version

#### 3. Setup IDE

**Visual Studio Code (Recommended)**

```bash
# Install recommended extensions
code --install-extension rust-lang.rust-analyzer
code --install-extension tauri-apps.tauri-vscode
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
```

**Launch Configuration (.vscode/launch.json)**

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Tauri Dev",
      "type": "node",
      "request": "launch",
      "preLaunchTask": "npm: dev",
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false
      }
    }
  ]
}
```

---

## 🏗️ Project Architecture

### Directory Structure

```
widget_alpha/
├── src/                   # Frontend (TypeScript/JavaScript/CSS)
│   ├── main.js           # Core widget logic (2000+ lines)
│   ├── main.ts           # TypeScript integration example
│   ├── styles.css        # Custom styles
│   ├── input.css         # Tailwind input
│   └── assets/          # Static files
│
├── src-tauri/           # Backend (Rust)
│   ├── src/
│   │   ├── main.rs      # Tauri app setup & commands
│   │   └── lib.rs       # Library code
│   ├── Cargo.toml       # Rust dependencies
│   └── tauri.conf.json  # Tauri config
│
├── index.html           # HTML entry point
├── package.json         # NPM config
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite build config
└── tauri.conf.json      # Tauri config (root)
```

### Frontend Stack

```
┌─ HTML (index.html)
│  └─ Semantic structure, aria labels
│
├─ CSS (styles.css + Tailwind)
│  ├─ Component styles
│  ├─ Theme variables (CSS custom properties)
│  ├─ Animations (keyframes)
│  └─ Responsive design
│
└─ JavaScript (main.js)
   ├─ Theme management
   ├─ Timer logic
   ├─ Task/Notes CRUD
   ├─ Local storage
   ├─ Event handlers
   └─ Tauri command invocation
```

### Backend Stack

```
┌─ Tauri
│  └─ Command invoke system
│
├─ Rust
│  ├─ System info (Sysinfo crate)
│  └─ Command handlers
│
└─ Serde
   └─ JSON serialization
```

### Data Flow

```
┌──────────────────────────────────────────────┐
│            User Interactions                 │
└─────────────────────┬────────────────────────┘
                      ↓
        ┌─────────────────────────────┐
        │  Event Listeners (main.js)  │
        └─────────────┬───────────────┘
                      ↓
        ┌─────────────────────────────┐
        │  Business Logic             │
        │  - Timer calculations       │
        │  - Data transformations     │
        │  - State management         │
        └─────────────┬───────────────┘
                      ↓
        ┌─────────────────────────────┐
        │  Storage Layer              │
        │  ├─ localStorage (client)   │
        │  └─ Tauri commands (server) │
        └─────────────┬───────────────┘
                      ↓
        ┌─────────────────────────────┐
        │  Persistent Storage         │
        │  ├─ Browser storage         │
        │  └─ System info (Rust)      │
        └─────────────────────────────┘
```

---

## 🚀 Development Workflow

### Starting Development

**Terminal 1 - Frontend Dev Server**

```bash
npm run dev
```

Output:
```
VITE v6.0.3  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

**Terminal 2 - Tauri Development**

```bash
npm run tauri dev
```

This will:
1. Build frontend assets
2. Start Tauri development app
3. Enable hot reload on file changes
4. Open DevTools automatically

### Hot Module Replacement (HMR)

Vite automatically reloads:

```javascript
// Edit main.js
function myFunction() {
  console.log("Change this");  // Save → Auto reload
}

// Edit styles.css
.my-class {
  color: red;  /* Save → Style updates instantly */
}

// Edit index.html
<button>Updated</button>  <!-- Save → Page reloads -->
```

### Build Workflow

```bash
# 1. Production frontend build
npm run build
# Output: dist/

# 2. Test production build locally
npm run preview

# 3. Build Tauri app
npm run tauri build
# Output: src-tauri/target/release/bundle/
```

---

## 📝 Coding Standards

### JavaScript/TypeScript

#### Naming Conventions

```javascript
// Variables: camelCase
const currentTheme = 'default';
let timerInterval = null;

// Functions: camelCase
function updateClockDisplay() { }
const handleTaskSubmit = (e) => { }

// Constants: UPPER_SNAKE_CASE
const THEMES = ['default', 'dark'];
const POMODORO_DURATION = 25 * 60;

// IDs/Classes: kebab-case
// <div id="task-input" class="task-item"></div>

// Private functions: _camelCase (convention)
function _initializeTheme() { }
```

#### Code Structure

```javascript
// 1. Imports & Setup at top
import { invoke } from "@tauri-apps/api/core";

// 2. Constants
const THEMES = [ /* ... */ ];

// 3. State variables
let currentTheme = 'default';

// 4. Helper functions
function formatTime(seconds) { }

// 5. Main functions
function initThemePicker() { }

// 6. Event listeners
document.addEventListener('DOMContentLoaded', () => {
  initThemePicker();
  // ... other initializations
});
```

#### Error Handling

```javascript
// Good
async function fetchData() {
  try {
    const data = await invoke("command");
    return data;
  } catch (error) {
    console.error("Command failed:", error);
    showToast("Error occurred");
    return null;
  }
}

// Avoid
async function fetchData() {
  const data = await invoke("command");  // No error handling
  return data;
}
```

### CSS

#### Organization

```css
/* 1. CSS Variables (theme) */
:root {
  --accent: #00ff88;
  --bg: #080c10;
}

/* 2. Base reset */
* { margin: 0; padding: 0; }

/* 3. Component classes */
.component { }
.component.variant { }

/* 4. State classes */
.component.active { }
.component.disabled { }

/* 5. Animations */
@keyframes fadeIn { }
```

#### Naming

```css
/* Block__Element--Modifier (BEM) */
.card { }
.card__header { }
.card__header--large { }

/* Utility classes */
.mt-4 { margin-top: 1rem; }
.flex { display: flex; }
```

### Rust

#### Code Style

```rust
// Functions: snake_case
fn get_cpu_usage() -> f32 { }
fn calculate_percentage() { }

// Structs & Enums: PascalCase
struct SystemInfo { }
enum TimerState { }

// Constants: UPPER_SNAKE_CASE
const MAX_CPU_PERCENT: f32 = 100.0;

// Error handling
match result {
    Ok(value) => println!("{}", value),
    Err(e) => eprintln!("Error: {}", e),
}
```

---

## 🧪 Testing

### Manual Testing Checklist

#### UI/UX Testing
- [ ] All themes apply correctly
- [ ] Window resizing works (mini/compact)
- [ ] Always on Top toggles
- [ ] Scrolling works in panels
- [ ] Animations are smooth
- [ ] Theme colors consistent

#### Feature Testing

**Clock:**
- [ ] Time updates every second
- [ ] Date format correct
- [ ] Session badge displays

**Pomodoro:**
- [ ] Timer counts down correctly
- [ ] All modes work (Work/Short/Long/Custom)
- [ ] Start/Pause/Reset buttons work
- [ ] Completion triggers notification

**Tasks:**
- [ ] Add task works
- [ ] Check/uncheck toggles
- [ ] Delete removes task
- [ ] Tasks persist after reload

**Notes:**
- [ ] Create note works
- [ ] Edit updates content
- [ ] Delete removes note
- [ ] Notes persist after reload

**Alarms:**
- [ ] Set alarm with time
- [ ] List shows all alarms
- [ ] Alarm triggers at correct time
- [ ] Notification plays

**System Monitoring:**
- [ ] CPU percentage displays
- [ ] RAM info displays correctly
- [ ] Data updates periodically

#### Cross-Platform Testing

```bash
# Windows
npm run tauri build -- --target x86_64-pc-windows-msvc

# macOS
npm run tauri build -- --target x86_64-apple-darwin

# Linux
npm run tauri build -- --target x86_64-unknown-linux-gnu
```

---

## 🛠️ Common Tasks

### Adding a New Theme

1. **Add theme definition to THEMES array:**

```javascript
const THEMES = [
  // ... existing themes
  { id: 'mytheme', label: 'My Theme', swatch: '#ff0000' },
];
```

2. **Add CSS variables to index.html:**

```html
<style>
  [data-theme="mytheme"] {
    --bg:#000000;
    --surface:#111111;
    --accent:#ff0000;
    /* ... other colors */
  }
</style>
```

3. **Test:**

```bash
npm run dev
npm run tauri dev
```

### Adding a New Feature Tab

1. **Add tab button in index.html:**

```html
<button class="tab" data-tab="newfeature">🆕</button>
```

2. **Add panel content:**

```html
<div class="panel" id="newfeature-panel">
  <!-- Feature content -->
</div>
```

3. **Add styles in styles.css:**

```css
.newfeature-panel { }
```

4. **Add logic in main.js:**

```javascript
// Initialize feature
function initNewFeature() {
  const panel = document.getElementById('newfeature-panel');
  if (!panel) return;
  
  // Setup event listeners
  panel.addEventListener('click', handleNewFeatureClick);
}

// Call in DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initNewFeature();
});
```

### Adding a Tauri Command

1. **Add Rust function in src-tauri/src/main.rs:**

```rust
#[tauri::command]
fn my_command(name: String) -> String {
    format!("Hello, {}", name)
}
```

2. **Register in handler:**

```rust
tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![
        my_command,
        get_cpu_usage,
        get_ram_info
    ])
```

3. **Call from JavaScript:**

```javascript
import { invoke } from "@tauri-apps/api/core";

async function callMyCommand() {
  const result = await invoke("my_command", { name: "World" });
  console.log(result); // "Hello, World"
}
```

---

## ⚡ Performance Tips

### Frontend Optimization

```javascript
// ✅ Good: Cache DOM elements
const elements = {
  clock: document.getElementById('clock-display'),
  taskInput: document.getElementById('task-input'),
};

// ❌ Avoid: Querying DOM repeatedly
for (let i = 0; i < 100; i++) {
  document.getElementById('clock-display').textContent = time;
}

// ✅ Good: Debounce frequent updates
function debounce(fn, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

// ✅ Good: Use CSS animations instead of JS
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### localStorage Optimization

```javascript
// ✅ Good: Batch updates
function updateData(tasks, notes, alarms) {
  const data = {
    tasks: JSON.stringify(tasks),
    notes: JSON.stringify(notes),
    alarms: JSON.stringify(alarms),
  };
  
  Object.entries(data).forEach(([key, value]) => {
    localStorage.setItem(`dc-${key}`, value);
  });
}

// ❌ Avoid: Individual writes in loop
tasks.forEach(task => {
  localStorage.setItem(`task-${task.id}`, JSON.stringify(task));
});
```

### Asset Optimization

```bash
# Check bundle size
npm run build

# Optimize images (if any)
# Use Vite's image optimization
```

---

## 🐛 Debugging Guide

### Browser DevTools

```javascript
// 1. Open DevTools
F12 or Ctrl+Shift+I

// 2. Console logging
console.log("Value:", value);
console.error("Error:", error);
console.table(arrayOfObjects);

// 3. Breakpoints
debugger;  // Pauses execution

// 4. Watch expressions
// In DevTools, add watch expressions for tracking values
```

### localStorage Inspection

```javascript
// Check all stored data
console.log(localStorage);

// Get specific item
console.log(localStorage.getItem('dc-theme'));

// Clear all (reset)
localStorage.clear();
```

### Tauri Command Debugging

```javascript
import { invoke } from "@tauri-apps/api/core";

// Add logging to track invocations
async function invokeCommand(command, args = {}) {
  console.log(`[Tauri] Invoking: ${command}`, args);
  try {
    const result = await invoke(command, args);
    console.log(`[Tauri] Result:`, result);
    return result;
  } catch (error) {
    console.error(`[Tauri] Error:`, error);
    throw error;
  }
}
```

### Rust Logging

```bash
# Enable verbose logging
RUST_LOG=debug npm run tauri dev

# With backtrace
RUST_BACKTRACE=1 npm run tauri dev
```

---

## 📚 Resources

- [Tauri Documentation](https://tauri.app)
- [Rust Book](https://doc.rust-lang.org/book/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Happy coding! 🎉**