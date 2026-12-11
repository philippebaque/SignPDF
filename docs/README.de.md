# SignPDF — Hilfe & Dokumentation (Deutsch)

[English](../README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Deutsch** · [Español](README.es.md)

## Was macht SignPDF?

**SignPDF** ist eine plattformübergreifende Desktop-Anwendung zum Platzieren einer **visuellen Bild-Unterschrift** auf beliebigen PDF-Seiten – ganz ohne elektronisches Zertifikat.

- **Übersicht aller Seiten**: Zeigt Miniaturen jeder PDF-Seite an, um die gewünschte Seite auszuwählen.
- **Lokale Signatur oder privates GitHub-Repository**: Wählen Sie ein Bild von der Festplatte (`PNG`, `JPG`, `WEBP`, `SVG`, `BMP`, `GIF`) oder verbinden Sie ein **privates GitHub-Repository**, um Signaturen auf mehreren Computern gemeinsam zu nutzen.
- **Automatische Hintergrundentfernung**: Entfernt weiße oder graue Papierhintergründe in Echtzeit mit einstellbarem Schwellenwert, Kantenglättung, Randzuschnitt und Tintenstil samt Transparenz-Vorschau.
- **Vergrößerte Seitenansicht & präzise Platzierung**: Vergrößern Sie die Seite (`60%`–`280%`), klicken, ziehen, skalieren und justieren Sie pixelgenau mit den Pfeiltasten (`↑ ↓ ← →`).
- **Verlustfreier PDF-Export**: Bettet die transparente PNG-Signatur in das Original-PDF ein und speichert eine neue Datei `*_signed.pdf`.

## Installation

### macOS (Apple Silicon & Intel) via Homebrew Cask

```sh
brew install --cask philippebaque/tap/signpdf
```

### Direkte Downloads (GitHub Releases)

Alle 4 Plattform-Builds stehen unter [GitHub Releases](https://github.com/philippebaque/SignPDF/releases) bereit:

- **macOS Apple Silicon (`arm64`)**: `SignPDF-<version>-mac-arm64.dmg` / `.zip`
- **macOS Intel (`x86_64`)**: `SignPDF-<version>-mac-x64.dmg` / `.zip`
- **Windows (`x64`)**: `SignPDF-<version>-win-x64.exe`
- **Linux (`x64`)**: `SignPDF-<version>-linux-x64.AppImage` / `.deb`

## So verwenden Sie SignPDF

1. **PDF öffnen & Seite wählen**: Klicken Sie auf **PDF öffnen** (oder Drag & Drop) und wählen Sie die gewünschte Seite aus der Übersicht.
2. **Signatur wählen (Lokal oder privates GitHub)**: Laden Sie eine Bilddatei lokal oder konfigurieren Sie unter **GitHub-Repo** Ihr `owner/repo` samt Personal Access Token (lokal verschlüsselt gespeichert).
3. **Hintergrund entfernen & Vorschau prüfen**: Aktivieren Sie das Freistellen, passen Sie Empfindlichkeit und Tintenstil an und prüfen Sie das transparente Ergebnis.
4. **Seite vergrößern, platzieren & speichern**: Klicken Sie auf **Auf vergrößerter Seite platzieren**, positionieren und skalieren Sie die Signatur exakt und klicken Sie auf **Signiertes PDF speichern**.
