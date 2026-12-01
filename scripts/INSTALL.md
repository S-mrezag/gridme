# GridMe Free — Adobe Illustrator CEP Extension Installation Guide

Thank you for downloading **GridMe Free (v1.0.0 / v1.0 Beta)** — a 100% free and open-source precision geometric logo construction engine for Adobe Illustrator (`[19.0, 99.9]`, CSXS 9.0+).

---

## Package Contents

- `GridMe/` — Complete Adobe Illustrator CEP extension bundle (`CSXS/manifest.xml`, `index.html`, `css/`, `js/`, `jsx/hostscript.jsx`, `assets/`)
- `INSTALL.md` — This installation guide

---

## Step 1: Copy the `GridMe` Folder to Adobe CEP Extensions

Copy the **`GridMe`** folder (so that `GridMe/CSXS/manifest.xml` sits directly inside `extensions/GridMe/CSXS/manifest.xml`—do not double-nest it).

### Windows
Choose either the system-wide or user directory:
- System-wide: `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\GridMe`
- Current user: `%APPDATA%\Adobe\CEP\extensions\GridMe`

### macOS
Choose either the system-wide or user Library directory:
- System-wide: `/Library/Application Support/Adobe/CEP/extensions/GridMe`
- Current user: `~/Library/Application Support/Adobe/CEP/extensions/GridMe`

---

## Step 2: Enable `PlayerDebugMode` (For Local / Unsigned Extensions)

If GridMe does not appear or shows an unsigned extension error, enable CEP debug mode for your Illustrator CSXS version (`CSXS.9` through `CSXS.12`):

### Windows (Command Prompt or PowerShell)
```powershell
reg add HKEY_CURRENT_USER\Software\Adobe\CSXS.11 /v PlayerDebugMode /t REG_SZ /d 1 /f
```
*(Replace `CSXS.11` with `CSXS.9`, `CSXS.10`, or `CSXS.12` if needed for your Illustrator release.)*

### macOS (Terminal)
```bash
defaults write com.adobe.CSXS.11 PlayerDebugMode 1
```
*(Repeat for `CSXS.9`, `CSXS.10`, or `CSXS.12` if needed, then log out and back in or run `killall cfprefsd`.)*

---

## Step 3: Launch GridMe in Adobe Illustrator

1. Fully quit and restart **Adobe Illustrator**.
2. Open the extension from the top menu:
   - **`Window > Extensions > GridMe V1.0`**
   - *(On newer Illustrator versions: **`Window > Extensions (legacy) > GridMe V1.0`**)*
3. Select any vector logo paths on your artboard and click **Generate**.

---

## Troubleshooting

- **Panel missing in menu:** Verify `GridMe/CSXS/manifest.xml` exists at the exact depth inside `extensions/` and `PlayerDebugMode` is set to `1`.
- **"No selection" alert:** Select vector paths/groups on an unlocked, visible layer (outside `GridMe_Layer`), or keep your logo on a normal layer and let GridMe collect visible unlocked paths automatically.
