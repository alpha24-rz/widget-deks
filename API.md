# DevCore Widget - API Documentation

Complete reference for all APIs, commands, and interfaces in DevCore Widget.

## 📋 Table of Contents

- [Tauri Commands](#tauri-commands)
- [JavaScript API](#javascript-api)
- [LocalStorage Schema](#localstorage-schema)
- [Configuration](#configuration)
- [Events](#events)
- [Error Handling](#error-handling)

---

## 🔌 Tauri Commands

Commands are invoked from JavaScript to execute Rust backend code.

### `get_cpu_usage`

Get real-time CPU usage as a percentage.

**Signature:**
```rust
#[tauri::command]
fn get_cpu_usage() -> f32
```

**Returns:**
- Type: `f32` (float)
- Value: 0.0 - 100.0 (percentage)
- Updates: CPU usage percentage at invocation time

**JavaScript Usage:**

```javascript
import { invoke } from "@tauri-apps/api/core";

async function fetchCPUUsage() {
  try {
    const cpuPercentage = await invoke("get_cpu_usage");
    console.log(`CPU Usage: ${cpuPercentage.toFixed(1)}%`);
    return cpuPercentage;
  } catch (error) {
    console.error("Failed to fetch CPU usage:", error);
    return null;
  }
}

// Usage in component
fetchCPUUsage().then(cpu => {
  if (cpu !== null) {
    document.getElementById('cpu-display').textContent = `${cpu.toFixed(1)}%`;
  }
});
```

**Error Cases:**

| Error | Cause | Handling |
|-------|-------|----------|
| Permission denied | Insufficient privileges | Show "Permission denied" message |
| System error | OS-level failure | Show "System error" message |

**Performance Notes:**
- Response time: ~10-50ms
- Safe to call every 1-2 seconds
- Avoid calling more frequently than necessary

---

### `get_ram_info`

Get detailed RAM/Memory information.

**Signature:**
```rust
#[tauri::command]
fn get_ram_info() -> RamInfo

#[derive(Serialize)]
struct RamInfo {
    percentage: String,    // "45.0%"
    used: String,         // "8.2 GB"
    total: String,        // "16.0 GB"
}
```

**Returns:**
- Type: JSON object (`RamInfo`)
- Fields:
  - `percentage` (String): RAM usage percentage with percent sign
  - `used` (String): Used RAM in GB format
  - `total` (String): Total RAM in GB format

**Response Example:**

```json
{
  "percentage": "42.5%",
  "used": "6.8 GB",
  "total": "16.0 GB"
}
```

**JavaScript Usage:**

```javascript
import { invoke } from "@tauri-apps/api/core";

async function fetchRAMInfo() {
  try {
    const ramInfo = await invoke("get_ram_info");
    
    console.log(`Memory Usage:`);
    console.log(`  Used: ${ramInfo.used}`);
    console.log(`  Total: ${ramInfo.total}`);
    console.log(`  Percentage: ${ramInfo.percentage}`);
    
    return ramInfo;
  } catch (error) {
    console.error("Failed to fetch RAM info:", error);
    return null;
  }
}

// Usage in display
fetchRAMInfo().then(info => {
  if (info) {
    document.getElementById('ram-percentage').textContent = info.percentage;
    document.getElementById('ram-info').textContent = 
      `${info.used} / ${info.total}`;
  }
});
```

**Error Cases:**

| Error | Cause | Handling |
|-------|-------|----------|
| Permission denied | Insufficient privileges | Show "Permission denied" |
| System error | OS-level failure | Show "System error" |

**Performance Notes:**
- Response time: ~10-50ms
- Safe to call every 2-5 seconds
- Minimal CPU impact

---

## 🎯 JavaScript API

### Theme Management

#### `setTheme(themeId)`

Apply a theme by ID.

```javascript
function setTheme(themeId) {
  // Implementation in main.js
  // Sets data-theme attribute on root
  // Saves to localStorage
}

// Usage
setTheme('cyberpunk');
```

**Parameters:**
- `themeId` (String): Theme identifier

**Valid Values:**
- `'default'` - DevCore (green)
- `'cyberpunk'` - Cyberpunk (magenta)
- `'aqua'` - Aqua blue
- `'retro'` - Retro orange
- `'classic'` - Classic green
- `'dark'` - Dark minimal
- `'light'` - Light professional
- `'rose'` - Rose pink
- `'solarized'` - Solarized

**Persistence:**
- Saved to: `localStorage['dc-theme']`
- Restored on app load

---

### Timer Management

#### `startPomodoro(mode)`

Start a Pomodoro timer in specified mode.

```javascript
async function startPomodoro(mode) {
  // Implementation details
  // Modes: 'work', 'short', 'long', or custom duration
}

// Usage
await startPomodoro('work');  // 25 minutes
await startPomodoro('short'); // 5 minutes
```

**Parameters:**
- `mode` (String): Timer mode

**Modes:**
| Mode | Duration | Use Case |
|------|----------|----------|
| `'work'` | 25 mins | Focus session |
| `'short'` | 5 mins | Quick break |
| `'long'` | 15 mins | Extended break |

**Persistence:**
- Timer state maintained in memory
- Recovers if app restarts during active timer

---

### Task Management

#### `addTask(title)`

Add a new task.

```javascript
function addTask(title) {
  // Creates task with unique ID
  // Saves to localStorage
}

// Usage
addTask('Complete project');
```

**Parameters:**
- `title` (String): Task description

**Returns:**
- Created task object with `id`, `title`, `completed`, `created`

**Storage:**
- Key: `'dc-tasks'`
- Format: JSON array

---

#### `updateTask(id, updates)`

Update existing task.

```javascript
function updateTask(id, updates) {
  // Updates specified properties
  // Saves to localStorage
}

// Usage
updateTask('task-1', { title: 'New title', completed: true });
```

**Parameters:**
- `id` (String): Task ID
- `updates` (Object): Properties to update

**Updatable Fields:**
- `title` (String)
- `completed` (Boolean)

---

#### `deleteTask(id)`

Delete a task.

```javascript
function deleteTask(id) {
  // Removes task from list
  // Saves to localStorage
}

// Usage
deleteTask('task-1');
```

**Parameters:**
- `id` (String): Task ID

---

### Notes Management

#### `addNote(content)`

Create a new note.

```javascript
function addNote(content) {
  // Creates note with unique ID
  // Saves to localStorage
}

// Usage
addNote('Important reminder');
```

**Parameters:**
- `content` (String): Note text

**Returns:**
- Created note object with `id`, `content`, `created`

---

#### `updateNote(id, content)`

Update note content.

```javascript
function updateNote(id, content) {
  // Updates note content
  // Saves to localStorage
}

// Usage
updateNote('note-1', 'Updated content');
```

**Parameters:**
- `id` (String): Note ID
- `content` (String): New content

---

#### `deleteNote(id)`

Delete a note.

```javascript
function deleteNote(id) {
  // Removes note
  // Saves to localStorage
}

// Usage
deleteNote('note-1');
```

**Parameters:**
- `id` (String): Note ID

---

### Alarm Management

#### `setAlarm(time, label)`

Create a new alarm.

```javascript
function setAlarm(time, label) {
  // Creates alarm for specified time
  // Saves to localStorage
  // Schedules notification
}

// Usage
setAlarm('14:30', 'Team Meeting');
```

**Parameters:**
- `time` (String): Time in HH:MM format (24-hour)
- `label` (String, optional): Alarm name/description

**Validation:**
- Time format: "HH:MM" (00:00 - 23:59)
- Label max 50 characters

**Returns:**
- Created alarm object

---

#### `deleteAlarm(id)`

Remove an alarm.

```javascript
function deleteAlarm(id) {
  // Removes alarm
  // Cancels scheduled notification
  // Saves to localStorage
}

// Usage
deleteAlarm('alarm-1');
```

**Parameters:**
- `id` (String): Alarm ID

---

### Window Management

#### `setWindowSize(mode)`

Change window size mode.

```javascript
function setWindowSize(mode) {
  // Resizes window using Tauri API
  // Updates UI accordingly
  // Saves preference
}

// Usage
setWindowSize('mini');    // 376x150
setWindowSize('compact'); // 376x550
```

**Parameters:**
- `mode` (String): Size mode

**Modes:**
| Mode | Dimensions | Contents |
|------|-----------|----------|
| `'mini'` | 376x150 | Titlebar + Clock |
| `'compact'` | 376x550 | Full features |

---

#### `toggleAlwaysOnTop()`

Toggle "Always on Top" window mode.

```javascript
function toggleAlwaysOnTop() {
  // Toggles AOT using Tauri window API
  // Updates UI indicator
  // Saves preference
}

// Usage
toggleAlwaysOnTop();
```

---

## 💾 LocalStorage Schema

Data structure for persistent storage.

### Keys & Schemas

#### `dc-theme`

**Key:** `'dc-theme'`

**Type:** String

**Valid Values:**
```javascript
'default' | 'cyberpunk' | 'aqua' | 'retro' | 'classic' | 'dark' | 'light' | 'rose' | 'solarized'
```

**Example:**
```javascript
localStorage.setItem('dc-theme', 'cyberpunk');
```

---

#### `dc-size`

**Key:** `'dc-size'`

**Type:** String

**Valid Values:**
```javascript
'mini' | 'compact'
```

**Example:**
```javascript
localStorage.setItem('dc-size', 'mini');
```

---

#### `dc-aot`

**Key:** `'dc-aot'`

**Type:** String (Boolean as string)

**Valid Values:**
```javascript
'true' | 'false'
```

**Example:**
```javascript
localStorage.setItem('dc-aot', 'true');
```

---

#### `dc-tasks`

**Key:** `'dc-tasks'`

**Type:** JSON Array

**Schema:**
```typescript
interface Task {
  id: string;           // Unique identifier
  title: string;        // Task description
  completed: boolean;   // Completion status
  created: number;      // Timestamp (ms)
}
```

**Example:**
```json
[
  {
    "id": "task-1234",
    "title": "Complete API documentation",
    "completed": false,
    "created": 1711353600000
  },
  {
    "id": "task-5678",
    "title": "Review pull requests",
    "completed": true,
    "created": 1711353605000
  }
]
```

---

#### `dc-notes`

**Key:** `'dc-notes'`

**Type:** JSON Array

**Schema:**
```typescript
interface Note {
  id: string;       // Unique identifier
  content: string;  // Note text
  created: number;  // Timestamp (ms)
}
```

**Example:**
```json
[
  {
    "id": "note-1",
    "content": "Remember to update documentation",
    "created": 1711353600000
  },
  {
    "id": "note-2",
    "content": "Call client at 3 PM",
    "created": 1711353610000
  }
]
```

---

#### `dc-alarms`

**Key:** `'dc-alarms'`

**Type:** JSON Array

**Schema:**
```typescript
interface Alarm {
  id: string;       // Unique identifier
  time: string;     // HH:MM format (24-hour)
  label: string;    // Alarm name
  active: boolean;  // Enable/disable status
}
```

**Example:**
```json
[
  {
    "id": "alarm-1",
    "time": "09:00",
    "label": "Morning Standup",
    "active": true
  },
  {
    "id": "alarm-2",
    "time": "17:30",
    "label": "End of Day",
    "active": true
  }
]
```

---

## ⚙️ Configuration

### tauri.conf.json

Main Tauri configuration file.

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
      "x": 0,
      "y": 0,
      "minWidth": 376,
      "minHeight": 150,
      "resizable": false,
      "fullscreen": false,
      "focus": true,
      "decorations": false,
      "transparent": true,
      "alwaysOnTop": false
    }],
    
    "security": {
      "csp": "upgrade-insecure-requests"
    }
  }
}
```

**Key Settings:**

| Setting | Value | Purpose |
|---------|-------|---------|
| `width` | 376 | Default window width (px) |
| `height` | 550 | Default window height (px) |
| `resizable` | false | Prevent manual resizing |
| `decorations` | false | Use custom titlebar |
| `transparent` | true | Allow transparent areas |
| `minHeight` | 150 | Minimum height for mini mode |

---

## 📡 Events

### Window Events (Tauri)

#### Window Ready

Fired when window is fully initialized.

```javascript
import { appWindow } from '@tauri-apps/api/window';

const unlisten = await appWindow.onCloseRequested(() => {
  console.log("Window closing");
});
```

### Custom Events (JavaScript)

#### Theme Changed

Custom event fired when theme changes.

```javascript
window.addEventListener('theme-changed', (e) => {
  console.log('New theme:', e.detail.theme);
});

// Dispatch
window.dispatchEvent(new CustomEvent('theme-changed', {
  detail: { theme: 'cyberpunk' }
}));
```

#### Task Updated

Custom event fired when tasks change.

```javascript
window.addEventListener('tasks-updated', (e) => {
  console.log('Tasks:', e.detail.tasks);
});
```

---

## ❌ Error Handling

### Common Error Scenarios

#### Command Invocation Error

```javascript
import { invoke } from "@tauri-apps/api/core";

try {
  const result = await invoke("get_cpu_usage");
} catch (error) {
  // error is a string with error message
  console.error("Command error:", error);
}
```

**Error Types:**

| Error | Cause | Solution |
|-------|-------|----------|
| `"Command not found"` | Typo in command name | Check command name spelling |
| `"Invalid arguments"` | Wrong argument types | Verify argument types |
| `"Permission denied"` | Insufficient privileges | Run app as admin |
| `"System error"` | OS-level failure | Check system resources |

---

### Best Practices

#### Always Use Try-Catch

```javascript
// ✅ Good
async function safeInvoke(command, args = {}) {
  try {
    return await invoke(command, args);
  } catch (error) {
    console.error(`${command} failed:`, error);
    showErrorNotification('Operation failed');
    return null;
  }
}

// ❌ Avoid
async function riskyInvoke(command) {
  return await invoke(command);  // No error handling
}
```

#### Validate User Input

```javascript
// ✅ Good - Validate before use
function setAlarm(time, label) {
  if (!/^\d{2}:\d{2}$/.test(time)) {
    throw new Error('Invalid time format');
  }
  if (label.length > 50) {
    throw new Error('Label too long');
  }
  // Proceed
}

// ❌ Avoid - No validation
function setAlarm(time, label) {
  // Direct use without validation
}
```

#### Handle Network Issues

```javascript
// ✅ Good - Retry logic
async function fetchWithRetry(command, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await invoke(command);
    } catch (error) {
      if (attempt === maxRetries) throw error;
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}
```

---

## 📚 Examples

### Complete Usage Example

```javascript
import { invoke } from "@tauri-apps/api/core";

// System monitoring
async function monitorSystem() {
  try {
    const cpu = await invoke("get_cpu_usage");
    const ram = await invoke("get_ram_info");
    
    console.log(`CPU: ${cpu.toFixed(1)}%`);
    console.log(`RAM: ${ram.used} / ${ram.total}`);
    
    return { cpu, ram };
  } catch (error) {
    console.error("Monitoring failed:", error);
    return null;
  }
}

// Task management
function manageTask(action, taskId, data = {}) {
  switch (action) {
    case 'add':
      return addTask(data.title);
    case 'update':
      return updateTask(taskId, data);
    case 'delete':
      return deleteTask(taskId);
    default:
      console.error('Unknown action');
  }
}

// Main app initialization
async function initializeApp() {
  // Load preferences
  const theme = localStorage.getItem('dc-theme') || 'default';
  setTheme(theme);
  
  // Start monitoring
  setInterval(monitorSystem, 2000);
  
  // Setup event listeners
  setupEventListeners();
  
  console.log('App initialized');
}

// Start app when DOM ready
document.addEventListener('DOMContentLoaded', initializeApp);
```

---

**API Documentation Version: 0.1.0**

**Last Updated: March 25, 2026**