# Installation Guide - DevCore Widget

Complete installation instructions for all operating systems and scenarios.

## 📋 Table of Contents

- [System Requirements](#system-requirements)
- [Windows Installation](#windows-installation)
- [macOS Installation](#macos-installation)
- [Linux Installation](#linux-installation)
- [From Source](#from-source)
- [Portable vs Installed](#portable-vs-installed)
- [Troubleshooting](#troubleshooting)

---

## 🔧 System Requirements

### Minimum Requirements

| Component | Requirement | Notes |
|-----------|-------------|-------|
| **OS** | Windows 10+ / macOS 10.13+ / Ubuntu 16.04+ | 64-bit |
| **RAM** | 512 MB | 1GB+ recommended |
| **Storage** | 200 MB | For app + dependencies |
| **Display** | 1024x768 minimum | Widget size: 376x550px |
| **Framework** | .NET Framework 4.7+ (Windows) | Installed automatically |

### Development Requirements (if building from source)

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | 16.0+ | JavaScript runtime |
| **npm** | 7.0+ | Package manager |
| **Rust** | 1.60+ | Backend compilation |
| **Cargo** | Latest | Rust package manager |

### Optional

- **Git** - 2.0+ (to clone repository)
- **Visual Studio Code** - Latest (recommended editor)

---

## 🪟 Windows Installation

### Option 1: From Pre-built Installer (Easiest)

#### Step 1: Download Installer
- Visit [Releases](../../releases)
- Download `DevCore-Widget-0.1.0-x64.msi` (Windows)
- Save to your Downloads folder

#### Step 2: Run Installer
1. Double-click the `.msi` file
2. Click "Next" in the installer wizard
3. Accept terms and conditions
4. Choose installation location
5. Click "Install"
6. Wait for installation to complete (~1-2 minutes)

#### Step 3: Launch App
- Desktop shortcut auto-created
- Start menu → DevCore Widget
- Or find in Applications folder

**✅ Installation complete!**

---

### Option 2: From Source

#### Step 1: Install Prerequisites

**Node.js + npm:**
- Visit [nodejs.org](https://nodejs.org/)
- Download LTS version
- Run installer and follow prompts
- Verify: `node --version` && `npm --version`

**Rust Toolchain:**
- Visit [rustup.rs](https://rustup.rs/)
- Run the installer
- Follow on-screen instructions
- Verify: `rustc --version` && `cargo --version`

**Visual Studio Build tools (Windows only):**
```powershell
# Option A: Use chocolatey
choco install visualstudio2019buildtools

# Option B: Download from Microsoft
# https://visualstudio.microsoft.com/downloads/
# Ensure "Desktop development with C++" is selected
```

#### Step 2: Clone Repository

```powershell
# Using Git (if installed)
git clone https://github.com/YOUR_USERNAME/widget_alpha.git
cd widget_alpha

# Or: Extract from ZIP
# Extract widget_alpha.zip
# Open terminal in widget_alpha folder
```

#### Step 3: Install Dependencies

```powershell
npm install
```

This installs:
- Tauri CLI
- Vite build tool
- Dependencies from package.json
- All required npm packages

#### Step 4: Build Application

```powershell
npm run build
npm run tauri build
```

**Build Output:**
- Location: `src-tauri/target/release/`
- File: `DevCore-Widget.exe`
- Installer: `DevCore-Widget_0.1.0_x64-setup.exe`

**✅ App ready to use!**

---

## 🍎 macOS Installation

### Option 1: From Pre-built App (Easiest)

#### Step 1: Download
- Visit [Releases](../../releases)
- Download `DevCore-Widget.app.tar.gz` (macOS)
- Save to Downloads

#### Step 2: Extract
```bash
cd Downloads
tar -xzf DevCore-Widget.app.tar.gz
```

#### Step 3: Install to Applications
```bash
mv DevCore-Widget.app /Applications/
```

#### Step 4: Launch
- Applications folder → DevCore Widget
- Or: Spotlight → "DevCore Widget"

**✅ Installation complete!**

---

### Option 2: From Source

#### Step 1: Install Prerequisites

**Xcode Command Line Tools:**
```bash
xcode-select --install
```

**Node.js + npm:**
```bash
# Using Homebrew (recommended)
brew install node
node --version
npm --version

# Or: Download from nodejs.org
```

**Rust:**
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
rustc --version
```

#### Step 2: Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/widget_alpha.git
cd widget_alpha
```

#### Step 3: Install Dependencies

```bash
npm install
```

#### Step 4: Build Application

```bash
npm run build
npm run tauri build
```

**Build Output:**
- Location: `src-tauri/target/release/bundle/macos/`
- File: `DevCore Widget.app`

**✅ App ready to use!**

---

## 🐧 Linux Installation

### Option 1: From Pre-built Package

#### Debian/Ubuntu

```bash
# Download .deb from releases
wget https://github.com/YOUR_USERNAME/widget_alpha/releases/download/v0.1.0/devcore-widget_0.1.0_amd64.deb

# Install
sudo apt install ./devcore-widget_0.1.0_amd64.deb

# Launch
devcore-widget
```

#### Fedora/Red Hat

```bash
# Download .rpm from releases
wget https://github.com/YOUR_USERNAME/widget_alpha/releases/download/v0.1.0/devcore-widget-0.1.0.x86_64.rpm

# Install
sudo dnf install ./devcore-widget-0.1.0.x86_64.rpm

# Launch
devcore-widget
```

#### Arch Linux

```bash
# Using AUR (if available)
yay -S devcore-widget

# Or from binary
wget [release-url]/devcore-widget-0.1.0-x86_64.AppImage
chmod +x devcore-widget-0.1.0-x86_64.AppImage
./devcore-widget-0.1.0-x86_64.AppImage
```

---

### Option 2: From Source

#### Step 1: Install Prerequisites

**Debian/Ubuntu:**
```bash
sudo apt update
sudo apt install -y build-essential curl
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

**Fedora/RHEL:**
```bash
sudo dnf install -y gcc openssl-devel
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
sudo dnf install nodejs npm
```

**Arch:**
```bash
sudo pacman -Sy base-devel rustup nodejs npm
rustup default stable
```

#### Step 2: Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/widget_alpha.git
cd widget_alpha
```

#### Step 3: Install Dependencies

```bash
npm install
```

#### Step 4: Build Application

```bash
npm run build
npm run tauri build
```

**Build Output:**
- Location: `src-tauri/target/release/bundle/deb/`
- File: `devcore-widget_0.1.0_amd64.deb`

**✅ App ready to use!**

---

## 📦 From Source

### Development Installation (For Developers)

#### Prerequisites
```bash
# All three required
node --version     # >= 16.0.0
rustc --version    # >= 1.60.0
cargo --version    # Latest
```

### Install Steps

```bash
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/widget_alpha.git
cd widget_alpha

# 2. Install npm dependencies
npm install

# 3. Verify Tauri setup
npm run tauri info

# 4. Start development
npm run dev        # Terminal 1
npm run tauri dev  # Terminal 2 (different terminal!)

# 5. App should launch automatically
```

### Building for Distribution

```bash
# Production build
npm run build

# Create installer packages
npm run tauri build

# Packages created in:
# src-tauri/target/release/bundle/
```

---

## 💾 Portable vs Installed

### Installed Version (Recommended)

**Pros:**
- ✅ Easy uninstall
- ✅ Automatic updates (future)
- ✅ System integration
- ✅ Shortcuts created

**Cons:**
- Requires admin rights (some systems)
- Takes more disk space initially

**Installation method:**
- MSI (Windows)
- DMG (macOS)
- DEB/RPM (Linux)

### Portable Version

**Pros:**
- ✅ No installation needed
- ✅ USB-portable
- ✅ No admin rights required

**Cons:**
- Manual updates
- No system integration

**Available as:**
- `.exe` (Windows)
- `.app.zip` (macOS)
- `.AppImage` (Linux)

---

## 🔧 Troubleshooting

### Issue: "Node.js not found"

**Solution:**
```bash
# Verify installation
node --version

# If not found, install from nodejs.org
# Add to PATH manually if needed

# Restart terminal after installing
```

### Issue: "Rust not found"

**Solution:**
```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add to PATH (Linux/macOS)
source $HOME/.cargo/env

# For Windows, restart terminal after rustup installer
```

### Issue: "Visual Studio build tools missing" (Windows)

**Solution:**
1. Download Visual Studio 2019/2022
2. Run installer
3. Select "Desktop development with C++"
4. Complete installation
5. Restart machine
6. Retry build

### Issue: "npm install fails"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: "Tauri build fails"

**Solution:**
```bash
# Clean previous builds
cargo clean
rm -rf dist src-tauri/target

# Rebuild from scratch
npm run build
npm run tauri build
```

### Issue: "Port 5173 already in use"

**Solution:**
```bash
# Change port in Vite config or use:
PORT=5174 npm run dev
```

### Issue: "Permission denied" (Linux/macOS)

**Solution:**
```bash
# Make executable
chmod +x ./devcore-widget
./devcore-widget

# Or for AppImage
chmod +x devcore-widget-0.1.0-x86_64.AppImage
./devcore-widget-0.1.0-x86_64.AppImage
```

---

## ✅ Verification Checklist

After installation, verify everything works:

- [ ] App launches without errors
- [ ] Clock displays current time
- [ ] All tabs accessible
- [ ] Theme selector works
- [ ] Timer can start/pause
- [ ] Tasks can be added/deleted
- [ ] Notes persist after restart
- [ ] Window can be resized
- [ ] CPU/RAM info displays
- [ ] No console errors (F12)

---

## 📊 System Info Commands

### Windows
```powershell
# Check Windows version
[System.Environment]::OSVersion.VersionString

# Check installed .NET
Get-ChildItem "HKLM:\SOFTWARE\Microsoft\.NETFramework" | Name

# Check available disk space
Get-Volume
```

### macOS/Linux
```bash
# Check OS version
uname -a
sw_vers          # macOS only

# Check disk space
df -h

# Check RAM
free -h          # Linux
vm_stat          # macOS
```

---

## 🆘 Still Having Issues?

1. **Check logs:**
   - Windows: `%APPDATA%\com.devcore.widget\`
   - macOS: `~/Library/Application Support/com.devcore.widget/`
   - Linux: `~/.config/com.devcore.widget/`

2. **Report issue:**
   - Open [GitHub Issues](../../issues)
   - Include system info and error messages

3. **Clean reinstall:**
   ```bash
   # Uninstall app completely
   # Delete app data folder (paths above)
   # Reinstall fresh
   ```

---

## 🎉 Installation Complete!

Ready to use DevCore Widget! 🚀

-👉 [Quick Start](QUICKSTART.md) - 5 min setup
- 📖 [Full Documentation](README.md) - Everything you need
- 🔌 [API Reference](API.md) - For developers

---

**Questions? Check the [FAQ](#troubleshooting) above or open an issue.**

**Happy productivity! 💚**