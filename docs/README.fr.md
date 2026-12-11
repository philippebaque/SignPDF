# SignPDF — Aide & Documentation (Français)

[English](../README.md) · **Français** · [Italiano](README.it.md) · [Deutsch](README.de.md) · [Español](README.es.md)

## Que fait SignPDF ?

**SignPDF** est une application de bureau multiplateforme permettant d’apposer une **signature visuelle issue d’une image** sur une page PDF — sans certificat ni signature électronique cryptographique.

- **Aperçu complet de toutes les pages** : affiche les miniatures de toutes les pages du PDF pour sélectionner facilement celle à signer.
- **Signature locale ou depuis un dépôt GitHub privé** : importez une image présente sur votre disque (`PNG`, `JPG`, `WEBP`, `SVG`, `BMP`, `GIF`) ou connectez un **dépôt GitHub privé** contenant vos signatures pour les partager entre tous vos ordinateurs.
- **Détourage automatique du fond** : supprime le fond blanc ou gris du papier en temps réel (seuil réglable, adoucissement des bords, rognage des marges transparentes, style d’encre *Original / Renforcée / Noir pur / Bleu encre*) avec aperçu sur damier transparent.
- **Agrandissement de la page & placement précis** : zoomez sur la page sélectionnée (`60%` à `280%`), cliquez ou déplacez la signature exactement où vous le souhaitez, redimensionnez-la par sa poignée et ajustez au pixel près avec les flèches du clavier (`↑ ↓ ← →`).
- **Export fidèle** : intègre la signature PNG transparente dans le PDF d’origine sans altérer les textes vectoriels ni écraser le fichier source (`*_signed.pdf`).

## Installation

### macOS (Apple Silicon & Intel) via Homebrew Cask

```sh
brew install --cask philippebaque/tap/signpdf
```

### Téléchargements directs (GitHub Releases)

Toutes les plateformes sont disponibles sur [GitHub Releases](https://github.com/philippebaque/SignPDF/releases) :

- **macOS Apple Silicon (`arm64`)** : `SignPDF-<version>-mac-arm64.dmg` / `.zip`
- **macOS Intel (`x86_64`)** : `SignPDF-<version>-mac-x64.dmg` / `.zip`
- **Windows (`x64`)** : `SignPDF-<version>-win-x64.exe`
- **Linux (`x64`)** : `SignPDF-<version>-linux-x64.AppImage` / `.deb`

## Comment utiliser SignPDF

1. **Ouvrir un PDF et choisir une page**
   - Lancez SignPDF puis cliquez sur **Ouvrir un PDF** (ou glissez-déposez un fichier `.pdf`).
   - Parcourez l’aperçu de toutes les pages et cliquez sur la page à signer.
2. **Choisir la signature (Disque ou Dépôt GitHub privé)**
   - **Fichier local** : sélectionnez une image de signature sur votre ordinateur.
   - **Dépôt GitHub privé** : cliquez sur **Dépôt GitHub** en haut à droite, indiquez `owner/repo` (ex. `philippebaque/mes-signatures`), la branche, un dossier optionnel et votre Personal Access Token (PAT). Le token est chiffré localement dans le trousseau du système.
3. **Détourer le fond et vérifier l’aperçu**
   - Activez **Supprimer automatiquement le fond** pour rendre le fond blanc/gris transparent.
   - Ajustez la sensibilité, l’adoucissement et le rendu d’encre tout en vérifiant l’aperçu transparent.
   - *(Optionnel)* Cliquez sur **Sauvegarder dans GitHub** pour envoyer la signature détourée dans votre dépôt privé.
4. **Agrandir la page, placer et enregistrer**
   - Cliquez sur **Placer sur la page agrandie**.
   - Zoomez si besoin, cliquez sur la page pour déposer la signature, glissez-la, redimensionnez-la et ajustez-la avec les flèches du clavier.
   - Cliquez sur **Enregistrer le PDF signé**.
