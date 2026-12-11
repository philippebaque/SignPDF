# SignPDF — Ayuda y Documentación (Español)

[English](../README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Deutsch](README.de.md) · **Español**

## ¿Qué hace SignPDF?

**SignPDF** es una aplicación de escritorio multiplataforma para estampar una **firma visual desde una imagen** en cualquier página PDF, sin certificados electrónicos.

- **Vista previa de todas las páginas**: muestra miniaturas de cada página del PDF para elegir exactamente dónde firmar.
- **Biblioteca local o repositorio privado de GitHub**: selecciona una imagen desde tu disco (`PNG`, `JPG`, `WEBP`, `SVG`, `BMP`, `GIF`) o conecta un **repositorio privado de GitHub** para compartir tus firmas entre varios ordenadores.
- **Eliminación automática de fondo (recorte)**: elimina fondos blancos o grises en tiempo real con umbral, suavizado de bordes, recorte de márgenes y estilo de tinta ajustables, con vista previa transparente.
- **Página ampliada y colocación precisa**: amplía la página seleccionada (`60%`–`280%`), haz clic, arrastra, redimensiona y ajusta al píxel con las flechas del teclado (`↑ ↓ ← →`).
- **Exportación sin pérdida**: incrusta la firma PNG transparente en el PDF original guardando una nueva copia `*_signed.pdf`.

## Instalación

### macOS (Apple Silicon e Intel) mediante Homebrew Cask

```sh
brew install --cask philippebaque/tap/signpdf
```

### Descargas directas (GitHub Releases)

Las 4 plataformas están disponibles en [GitHub Releases](https://github.com/philippebaque/SignPDF/releases):

- **macOS Apple Silicon (`arm64`)**: `SignPDF-<version>-mac-arm64.dmg` / `.zip`
- **macOS Intel (`x86_64`)**: `SignPDF-<version>-mac-x64.dmg` / `.zip`
- **Windows (`x64`)**: `SignPDF-<version>-win-x64.exe`
- **Linux (`x64`)**: `SignPDF-<version>-linux-x64.AppImage` / `.deb`

## Cómo usar SignPDF

1. **Abrir un PDF y elegir página**: pulsa **Abrir PDF** (o arrastra el archivo) y selecciona la página deseada en la cuadrícula de miniaturas.
2. **Elegir firma (Local o GitHub privado)**: selecciona una imagen local o configura **Repo GitHub** con `owner/repo` y un Personal Access Token (cifrado localmente).
3. **Recortar el fondo y comprobar la vista previa**: activa la eliminación de fondo blanco/gris, ajusta los controles y revisa el resultado transparente.
4. **Ampliar la página, colocar y guardar**: pulsa **Colocar en la página ampliada**, posiciona y redimensiona la firma con precisión y haz clic en **Guardar PDF firmado**.
