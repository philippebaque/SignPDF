# SignPDF

**[English](#english) · [Français](docs/README.fr.md) · [Italiano](docs/README.it.md) · [Deutsch](docs/README.de.md) · [Español](docs/README.es.md)**

---

## English

### What SignPDF Does

**SignPDF** is a cross-platform desktop application to place a **visual signature image** onto any PDF page—without cryptographic certificates or electronic signature workflows.

- **All-Page Thumbnail Overview**: Opens any PDF and displays thumbnails of every page so you can choose the exact page to sign.
- **Local or Private GitHub Signature Library**: Pick a signature image from your local disk (`PNG`, `JPG`, `WEBP`, `SVG`, `BMP`, `GIF`) or connect a **private GitHub repository** containing your signatures to share them seamlessly across multiple computers.
- **Automatic Background Removal (Cutout)**: Strips white or gray paper backgrounds in real time with adjustable threshold, edge feathering, margin trimming, and ink enhancement (`Original`, `Enhanced`, `Pure Black`, `Navy Ink`), with a transparent checkerboard preview.
- **Enlarged Page View & Precision Placement**: Zooms into the selected page (`60%`–`280%`) so you can click, drag, resize, and nudge (`↑ ↓ ← →` / `Shift + Arrow`) the signature into exact position.
- **Lossless PDF Export**: Embeds your transparent PNG signature into the original PDF via `pdf-lib` while keeping vector text and layout untouched, saving a new `*_signed.pdf` copy.

---

### Installation

#### macOS (Apple Silicon & Intel) via Homebrew Cask

```sh
brew install --cask philippebaque/tap/signpdf
```

#### Direct Downloads (GitHub Releases)

All 4 desktop targets are published on the [GitHub Releases](https://github.com/philippebaque/SignPDF/releases) page:

| Platform | Architecture | Package |
| --- | --- | --- |
| **macOS** | Apple Silicon (`arm64`) | `SignPDF-<version>-mac-arm64.dmg` / `.zip` |
| **macOS** | Intel (`x86_64`) | `SignPDF-<version>-mac-x64.dmg` / `.zip` |
| **Windows** | `x64` | `SignPDF-<version>-win-x64.exe` (Installer & Portable) |
| **Linux** | `x64` | `SignPDF-<version>-linux-x64.AppImage` / `.deb` |

---

### How to Use SignPDF

1. **Open a PDF & Select a Page**
   - Launch SignPDF and click **Open PDF** (or drag and drop a `.pdf` file).
   - Browse the thumbnail grid of all pages and click the page you want to sign.
2. **Choose a Signature Image (Local Disk or Private GitHub Repo)**
   - **Local File**: Select an image file from your computer or drag and drop it.
   - **Private GitHub Repo**: Click **GitHub Repo** in the top bar, enter `owner/repo` (e.g. `philippebaque/my-signatures`), branch, optional folder, and a GitHub Personal Access Token (PAT with read/write `Contents` access to that private repo). The token is stored encrypted locally via your OS keyring (`safeStorage`).
3. **Remove the Background & Check the Preview**
   - Enable **Automatically remove background** to make white/gray paper transparent.
   - Adjust **sensitivity**, **edge softness**, **trim margins**, and **ink style** while inspecting the transparent checkerboard preview.
   - *(Optional)* Click **Save to GitHub** to store the cut-out transparent PNG back into your private GitHub repository for use on other computers.
4. **Enlarge the Page, Place Precisely & Save**
   - Click **Place on Enlarged Page**.
   - Use the zoom controls (`-`, `+`, `Fit`) to inspect the area clearly, click where you want the signature, drag it into place, resize using the corner handle (or width slider), and fine-tune with arrow keys.
   - Click **Save Signed PDF** to export `*_signed.pdf`.

---

### Documentation in 5 Languages (Help & Usage Guides)

- **English**: Covered above.
- **Français**: [docs/README.fr.md](docs/README.fr.md) — *Aide complète, présentation, installation (`brew install --cask philippebaque/tap/signpdf`) et mode d'emploi.*
- **Italiano**: [docs/README.it.md](docs/README.it.md) — *Guida completa, descrizione dell'app, installazione e istruzioni d'uso.*
- **Deutsch**: [docs/README.de.md](docs/README.de.md) — *Vollständige Hilfe, Funktionsbeschreibung, Installation und Bedienungsanleitung.*
- **Español**: [docs/README.es.md](docs/README.es.md) — *Ayuda completa, descripción de la aplicación, instalación e instrucciones de uso.*

---

### Development & Release Automation

```sh
npm install
npm run dev        # Start Vite + Electron in development
npm run typecheck  # TypeScript check (renderer + electron)
npm test           # Run Vitest suite
npm run build      # Build production bundles
```

Tagging a release (`v1.0.0`) triggers [`.github/workflows/release.yml`](.github/workflows/release.yml), which builds all 4 targets (Linux, Windows, macOS Intel, macOS Apple Silicon), publishes the GitHub Release, and updates `Casks/signpdf.rb` in `philippebaque/homebrew-tap` (using secret `HOMEBREW_TAP_TOKEN`).
