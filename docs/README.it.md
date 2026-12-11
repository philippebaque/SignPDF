# SignPDF — Guida e Documentazione (Italiano)

[English](../README.md) · [Français](README.fr.md) · **Italiano** · [Deutsch](README.de.md) · [Español](README.es.md)

## Cosa fa SignPDF?

**SignPDF** è un’applicazione desktop multipiattaforma per apporre una **firma visiva da immagine** su qualsiasi pagina PDF, senza certificati o firme elettroniche crittografiche.

- **Anteprima di tutte le pagine**: mostra le miniature di tutte le pagine del PDF per selezionare facilmente quella da firmare.
- **Libreria firme locale o su repository GitHub privato**: scegli un’immagine dal disco (`PNG`, `JPG`, `WEBP`, `SVG`, `BMP`, `GIF`) oppure collega un **repository GitHub privato** per condividere le tue firme tra più computer.
- **Rimozione automatica dello sfondo (scontorno)**: elimina lo sfondo bianco o grigio in tempo reale con sensibilità, morbidezza dei bordi, ritaglio dei margini e stile inchiostro regolabili, mostrando l’anteprima su sfondo trasparente.
- **Pagina ingrandita e posizionamento preciso**: ingrandisci la pagina scelta (`60%`–`280%`), clicca, trascina, ridimensiona e sposta al pixel con i tasti freccia (`↑ ↓ ← →`).
- **Esportazione senza perdite**: incorpora la firma PNG trasparente nel PDF originale creando una copia `*_signed.pdf`.

## Installazione

### macOS (Apple Silicon & Intel) tramite Homebrew Cask

```sh
brew install --cask philippebaque/tap/signpdf
```

### Download diretti (GitHub Releases)

Disponibile su [GitHub Releases](https://github.com/philippebaque/SignPDF/releases) per tutte e 4 le piattaforme:

- **macOS Apple Silicon (`arm64`)**: `SignPDF-<version>-mac-arm64.dmg` / `.zip`
- **macOS Intel (`x86_64`)**: `SignPDF-<version>-mac-x64.dmg` / `.zip`
- **Windows (`x64`)**: `SignPDF-<version>-win-x64.exe`
- **Linux (`x64`)**: `SignPDF-<version>-linux-x64.AppImage` / `.deb`

## Come si usa SignPDF

1. **Apri un PDF e seleziona una pagina**: clicca su **Apri PDF** (o trascina il file) e scegli la pagina desiderata dalle miniature.
2. **Scegli la firma (Locale o GitHub privato)**: seleziona un file dal disco oppure configura **Repo GitHub** con `owner/repo` e Personal Access Token (salvato cifrato localmente).
3. **Scontorna lo sfondo e controlla l’anteprima**: attiva la rimozione dello sfondo bianco/grigio, regola i parametri e verifica la trasparenza.
4. **Ingrandisci la pagina, posiziona e salva**: clicca su **Posiziona sulla pagina ingrandita**, posiziona e ridimensiona la firma, poi clicca su **Salva PDF firmato**.
