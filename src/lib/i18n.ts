export type AppLanguage = 'fr' | 'en' | 'it' | 'de' | 'es';

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  fr: 'Français',
  en: 'English',
  it: 'Italiano',
  de: 'Deutsch',
  es: 'Español',
};

export interface Translations {
  appName: string;
  appTagline: string;
  openPdf: string;
  saveSignedPdf: string;
  helpBtn: string;
  githubSettingsBtn: string;
  steps: {
    pages: string;
    signature: string;
    place: string;
  };
  emptyState: {
    title: string;
    subtitle: string;
    dropHint: string;
    choosePdf: string;
  };
  pagesStep: {
    title: string;
    subtitle: string;
    pageLabel: string;
    signaturesOnPage: string;
    selectToContinue: string;
  };
  signatureStep: {
    title: string;
    subtitle: string;
    localTab: string;
    githubTab: string;
    pickLocalImage: string;
    dropImageHint: string;
    githubNotConfigured: string;
    configureGithub: string;
    refreshRepo: string;
    loadingRepo: string;
    noImagesInRepo: string;
    cutoutTitle: string;
    enableCutout: string;
    threshold: string;
    softness: string;
    trimMargins: string;
    inkStyle: string;
    inkOriginal: string;
    inkDarken: string;
    inkBlack: string;
    inkNavy: string;
    previewTitle: string;
    previewCheckerboard: string;
    previewWhite: string;
    saveToGithubBtn: string;
    saveToGithubPrompt: string;
    savedToGithubOk: string;
    placeOnPageBtn: string;
    backToPages: string;
  };
  placeStep: {
    title: string;
    subtitle: string;
    clickToPlaceHint: string;
    zoomIn: string;
    zoomOut: string;
    zoomFit: string;
    zoomLabel: string;
    addAnother: string;
    changeSignature: string;
    changePage: string;
    deleteSelected: string;
    nudgeHint: string;
    sizeLabel: string;
    savedSuccess: string;
  };
  githubModal: {
    title: string;
    subtitle: string;
    repoLabel: string;
    repoPlaceholder: string;
    branchLabel: string;
    folderLabel: string;
    folderPlaceholder: string;
    tokenLabel: string;
    tokenSavedHint: string;
    tokenPlaceholder: string;
    encryptionOn: string;
    encryptionOff: string;
    testBtn: string;
    clearTokenBtn: string;
    saveBtn: string;
    cancelBtn: string;
    testing: string;
    connectedOk: string;
  };
  helpModal: {
    title: string;
    whatItDoesTitle: string;
    whatItDoesBody: string[];
    howToUseTitle: string;
    howToUseSteps: { title: string; desc: string }[];
    githubGuideTitle: string;
    githubGuideIntro: string;
    githubGuideSteps: { title: string; desc: string }[];
    githubFieldsTitle: string;
    githubFields: { field: string; desc: string }[];
    tipsTitle: string;
    tips: string[];
    aboutTitle: string;
    authorLabel: string;
    emailLabel: string;
    versionLabel: string;
    versionDateLabel: string;
    checkUpdatesBtn: string;
    checkingUpdates: string;
    upToDateMsg: string;
    updateErrorMsg: string;
    closeBtn: string;
  };
  updateModal: {
    title: string;
    subtitle: string;
    currentVersionLabel: string;
    newVersionLabel: string;
    downloadLinkLabel: string;
    downloadAndQuitBtn: string;
    openReleaseBtn: string;
    laterBtn: string;
  };
  errors: {
    prefix: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  fr: {
    appName: 'SignPDF',
    appTagline: 'Apposez votre signature manuscrite en image sur n’importe quel PDF',
    openPdf: 'Ouvrir un PDF',
    saveSignedPdf: 'Enregistrer le PDF signé',
    helpBtn: 'Aide',
    githubSettingsBtn: 'Dépôt GitHub',
    steps: {
      pages: '1. Choisir la page',
      signature: '2. Signature & détourage',
      place: '3. Agrandir & placer',
    },
    emptyState: {
      title: 'Apposez facilement une signature visuelle sur un PDF',
      subtitle:
        'Ouvrez un document PDF pour afficher toutes ses pages en miniature, choisissez une signature locale ou depuis votre dépôt GitHub privé, détourer le fond puis placez-la avec précision.',
      dropHint: 'Glissez-déposez un fichier PDF ici ou cliquez ci-dessous',
      choosePdf: 'Choisir un fichier PDF',
    },
    pagesStep: {
      title: 'Sélectionnez la page à signer',
      subtitle: 'Cliquez sur l’aperçu d’une page pour y apposer votre signature.',
      pageLabel: 'Page',
      signaturesOnPage: 'signature(s)',
      selectToContinue: 'Signer cette page',
    },
    signatureStep: {
      title: 'Choisissez et détourer votre signature',
      subtitle: 'Importez une image depuis votre ordinateur ou depuis votre dépôt GitHub privé.',
      localTab: 'Fichier local',
      githubTab: 'Dépôt GitHub privé',
      pickLocalImage: 'Choisir une image sur le disque',
      dropImageHint: 'PNG, JPG, WEBP, SVG ou scan papier',
      githubNotConfigured:
        'Configurez votre dépôt GitHub privé et votre token personnel pour accéder à vos signatures partagées.',
      configureGithub: 'Configurer GitHub',
      refreshRepo: 'Actualiser',
      loadingRepo: 'Chargement des signatures depuis GitHub...',
      noImagesInRepo: 'Aucune image trouvée dans ce dépôt/dossier.',
      cutoutTitle: 'Détourage du fond (suppression blanc/gris)',
      enableCutout: 'Supprimer automatiquement le fond',
      threshold: 'Sensibilité de suppression du fond',
      softness: 'Adoucissement des bords',
      trimMargins: 'Rogner les marges transparentes',
      inkStyle: 'Rendu de l’encre',
      inkOriginal: 'Original',
      inkDarken: 'Renforcée',
      inkBlack: 'Noir pur',
      inkNavy: 'Bleu encre',
      previewTitle: 'Aperçu de la signature détourée',
      previewCheckerboard: 'Fond transparent',
      previewWhite: 'Sur papier blanc',
      saveToGithubBtn: 'Sauvegarder dans GitHub',
      saveToGithubPrompt: 'Nom du fichier PNG dans le dépôt GitHub :',
      savedToGithubOk: 'Signature enregistrée dans GitHub :',
      placeOnPageBtn: 'Placer sur la page agrandie',
      backToPages: 'Changer de page',
    },
    placeStep: {
      title: 'Positionnez la signature sur la page agrandie',
      subtitle:
        'Cliquez ou déplacez la signature à l’endroit souhaité. Utilisez les poignées pour redimensionner et les flèches du clavier pour ajuster au pixel près.',
      clickToPlaceHint: 'Cliquez sur la page pour placer la signature ici',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      zoomFit: 'Ajuster',
      zoomLabel: 'Zoom',
      addAnother: 'Centrer / Replacer',
      changeSignature: 'Changer de signature',
      changePage: 'Toutes les pages',
      deleteSelected: 'Supprimer',
      nudgeHint: 'Astuce : flèches ↑↓←→ pour déplacer finement (Shift + flèche = pas plus grand)',
      sizeLabel: 'Largeur',
      savedSuccess: 'PDF signé enregistré dans :',
    },
    githubModal: {
      title: 'Dépôt GitHub privé de signatures',
      subtitle:
        'Partagez votre bibliothèque de signatures entre vos ordinateurs grâce à un dépôt GitHub privé.',
      repoLabel: 'Dépôt (owner/repo)',
      repoPlaceholder: 'philippebaque/mes-signatures',
      branchLabel: 'Branche',
      folderLabel: 'Dossier (optionnel)',
      folderPlaceholder: 'signatures (laisser vide pour la racine)',
      tokenLabel: 'Personal Access Token (PAT)',
      tokenSavedHint: 'Token enregistré :',
      tokenPlaceholder: 'github_pat_... ou ghp_... (laisser vide pour conserver)',
      encryptionOn: 'Token chiffré localement via le trousseau système.',
      encryptionOff: 'Chiffrement système indisponible : stocké avec permissions 0600.',
      testBtn: 'Tester la connexion',
      clearTokenBtn: 'Effacer le token',
      saveBtn: 'Enregistrer',
      cancelBtn: 'Annuler',
      testing: 'Connexion à GitHub...',
      connectedOk: 'Connecté avec succès',
    },
    helpModal: {
      title: 'Aide — Que fait SignPDF et comment l’utiliser',
      whatItDoesTitle: 'Que fait l’application ?',
      whatItDoesBody: [
        'SignPDF permet d’apposer une signature visuelle (issue d’une image ou d’un scan manuscrit) sur un document PDF, sans certificat électronique.',
        'L’application affiche toutes les pages du PDF en aperçu, détecte et supprime le fond blanc ou gris de votre image de signature (détourage transparent), puis agrandit la page choisie pour placer et redimensionner la signature avec précision.',
        'Elle permet aussi de puiser vos signatures depuis un dépôt GitHub privé afin de les retrouver facilement sur tous vos ordinateurs.',
      ],
      howToUseTitle: 'Comment l’utiliser ?',
      howToUseSteps: [
        {
          title: '1. Ouvrir un PDF et choisir une page',
          desc: 'Cliquez sur « Ouvrir un PDF » (ou glissez le fichier). Toutes les pages s’affichent en miniature : cliquez sur la page à signer.',
        },
        {
          title: '2. Choisir la signature (Disque ou GitHub privé)',
          desc: 'Sélectionnez une image locale (PNG, JPG, WEBP, SVG) ou connectez votre dépôt GitHub privé via « Dépôt GitHub » pour parcourir vos signatures partagées.',
        },
        {
          title: '3. Détourer le fond et vérifier l’aperçu',
          desc: 'Activez le détourage pour rendre transparent le fond blanc/gris, ajustez la sensibilité et le style d’encre, puis contrôlez l’aperçu.',
        },
        {
          title: '4. Agrandir la page, placer et enregistrer',
          desc: 'Passez sur la vue agrandie, zoomez si besoin, cliquez ou glissez-déposez la signature exactement où vous le souhaitez, puis cliquez sur « Enregistrer le PDF signé ».',
        },
      ],
      tipsTitle: 'Bon à savoir',
      tips: [
        'Le PDF original n’est jamais écrasé : l’export propose un nouveau nom *_signed.pdf.',
        'Les signatures apposées conservent la netteté vectorielle du PDF d’origine.',
        'Vous pouvez aussi sauvegarder une signature fraîchement détourée directement dans votre dépôt GitHub privé.',
      ],
      githubGuideTitle: 'Guide débutant : configurer un dépôt GitHub privé de signatures',
      githubGuideIntro:
        'Suivez ces étapes pas à pas (même sans expérience GitHub) pour stocker et partager vos signatures entre tous vos ordinateurs :',
      githubGuideSteps: [
        {
          title: 'Étape 1 — Créer un compte GitHub (si vous n’en avez pas)',
          desc: 'Rendez-vous sur https://github.com/signup, entrez votre adresse e-mail, créez un mot de passe et choisissez votre identifiant GitHub (appelé ensuite « owner », ex. philippebaque).',
        },
        {
          title: 'Étape 2 — Créer un dépôt privé pour vos signatures',
          desc: 'Connecté sur GitHub, ouvrez https://github.com/new. Saisissez un nom (ex. signatures), sélectionnez obligatoirement « Private » (Privé) pour que personne d’autre ne voie vos signatures, cochez « Add a README file » (pour créer la branche main), puis cliquez sur « Create repository ».',
        },
        {
          title: 'Étape 3 — Générer une clé d’accès (Fine-grained PAT)',
          desc: 'Ouvrez https://github.com/settings/personal-access-tokens/new. Donnez un nom (ex. signpdf-signatures), choisissez une durée d’expiration, sélectionnez « Only select repositories » et choisissez uniquement votre dépôt « signatures ». Cliquez sur « + Add permissions », recherchez « Contents », cochez-le et passez-le sur « Read and write » (ou « Read-only » pour lecture seule). Cliquez sur « Generate token » et copiez immédiatement la clé (github_pat_...).',
        },
        {
          title: 'Étape 4 — Renseigner ces paramètres dans SignPDF',
          desc: 'Dans SignPDF, cliquez sur le bouton « Dépôt GitHub » en haut à droite, remplissez les champs décrits ci-dessous, cliquez sur « Tester la connexion » (doit afficher Connecté avec succès) puis sur « Enregistrer ».',
        },
        {
          title: 'Étape 5 — Ajouter et partager vos signatures',
          desc: 'Vous pouvez déposer des images directement sur GitHub (« Add file » → « Upload files ») ou ouvrir une image locale dans SignPDF, la détourer et cliquer sur « Sauvegarder dans GitHub ». Sur un autre ordinateur, entrez le même dépôt et la même clé pour tout retrouver.',
        },
      ],
      githubFieldsTitle: 'Détail des paramètres à saisir dans SignPDF',
      githubFields: [
        {
          field: 'Dépôt (owner/repo)',
          desc: 'Votre identifiant GitHub suivi d’un slash et du nom du dépôt. Exemple : philippebaque/signatures (ne pas mettre « .git »).',
        },
        {
          field: 'Branche',
          desc: 'Le nom de la branche du dépôt, par défaut « main ».',
        },
        {
          field: 'Dossier (optionnel)',
          desc: 'Sous-dossier contenant les images (ex. signatures/perso). Laissez vide si vos images sont à la racine du dépôt.',
        },
        {
          field: 'Personal Access Token (PAT)',
          desc: 'La clé secrète générée à l’étape 3 (commençant par github_pat_... ou ghp_...). Elle est chiffrée localement dans le trousseau de votre ordinateur.',
        },
      ],
      aboutTitle: 'À propos & Mises à jour',
      authorLabel: 'Auteur',
      emailLabel: 'E-mail',
      versionLabel: 'Version',
      versionDateLabel: 'Date de la version',
      checkUpdatesBtn: 'Vérifier les mises à jour',
      checkingUpdates: 'Vérification en cours...',
      upToDateMsg: 'Vous utilisez la dernière version disponible.',
      updateErrorMsg: 'Impossible de vérifier les mises à jour :',
      closeBtn: 'Fermer',
    },
    updateModal: {
      title: 'Nouvelle version disponible !',
      subtitle:
        'Une mise à jour de SignPDF est prête au téléchargement sur GitHub Releases.',
      currentVersionLabel: 'Version actuelle',
      newVersionLabel: 'Nouvelle version',
      downloadLinkLabel: 'Lien de téléchargement',
      downloadAndQuitBtn: 'Télécharger et quitter l’app',
      openReleaseBtn: 'Ouvrir le lien sans quitter',
      laterBtn: 'Plus tard',
    },
    errors: {
      prefix: 'Erreur :',
    },
  },
  en: {
    appName: 'SignPDF',
    appTagline: 'Place a visual signature image onto any PDF page with precision',
    openPdf: 'Open PDF',
    saveSignedPdf: 'Save Signed PDF',
    helpBtn: 'Help',
    githubSettingsBtn: 'GitHub Repo',
    steps: {
      pages: '1. Select Page',
      signature: '2. Signature & Cutout',
      place: '3. Zoom & Place',
    },
    emptyState: {
      title: 'Easily place a visual signature on any PDF',
      subtitle:
        'Open a PDF to preview all pages, pick a signature from disk or your private GitHub repository, remove its white/gray background, and place it precisely on an enlarged page view.',
      dropHint: 'Drag and drop a PDF file here or click below',
      choosePdf: 'Choose PDF File',
    },
    pagesStep: {
      title: 'Select the page to sign',
      subtitle: 'Click any page preview to place your signature on it.',
      pageLabel: 'Page',
      signaturesOnPage: 'signature(s)',
      selectToContinue: 'Sign this page',
    },
    signatureStep: {
      title: 'Choose and cut out your signature',
      subtitle: 'Load an image from your computer or from your private GitHub repository.',
      localTab: 'Local File',
      githubTab: 'Private GitHub Repo',
      pickLocalImage: 'Choose Image from Disk',
      dropImageHint: 'PNG, JPG, WEBP, SVG or paper scan',
      githubNotConfigured:
        'Configure your private GitHub repository and Personal Access Token to access shared signatures.',
      configureGithub: 'Configure GitHub',
      refreshRepo: 'Refresh',
      loadingRepo: 'Loading signatures from GitHub...',
      noImagesInRepo: 'No image files found in this repository/folder.',
      cutoutTitle: 'Background Removal (white/gray cutout)',
      enableCutout: 'Automatically remove background',
      threshold: 'Background removal sensitivity',
      softness: 'Edge softness',
      trimMargins: 'Trim transparent margins',
      inkStyle: 'Ink style',
      inkOriginal: 'Original',
      inkDarken: 'Enhanced',
      inkBlack: 'Pure Black',
      inkNavy: 'Navy Ink',
      previewTitle: 'Cutout Signature Preview',
      previewCheckerboard: 'Transparent background',
      previewWhite: 'On white paper',
      saveToGithubBtn: 'Save to GitHub',
      saveToGithubPrompt: 'PNG filename in your GitHub repository:',
      savedToGithubOk: 'Signature saved to GitHub:',
      placeOnPageBtn: 'Place on Enlarged Page',
      backToPages: 'Change Page',
    },
    placeStep: {
      title: 'Position the signature on the enlarged page',
      subtitle:
        'Click or drag the signature where you want it. Use corner handles to resize and arrow keys for pixel-accurate positioning.',
      clickToPlaceHint: 'Click anywhere on the page to place the signature',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      zoomFit: 'Fit',
      zoomLabel: 'Zoom',
      addAnother: 'Center / Replace',
      changeSignature: 'Change Signature',
      changePage: 'All Pages',
      deleteSelected: 'Remove',
      nudgeHint: 'Tip: use ↑↓←→ arrow keys to nudge (Shift + arrow for larger steps)',
      sizeLabel: 'Width',
      savedSuccess: 'Signed PDF saved to:',
    },
    githubModal: {
      title: 'Private GitHub Signatures Repository',
      subtitle: 'Share your signature library across computers using a private GitHub repo.',
      repoLabel: 'Repository (owner/repo)',
      repoPlaceholder: 'philippebaque/my-signatures',
      branchLabel: 'Branch',
      folderLabel: 'Folder (optional)',
      folderPlaceholder: 'signatures (leave empty for root)',
      tokenLabel: 'Personal Access Token (PAT)',
      tokenSavedHint: 'Saved token:',
      tokenPlaceholder: 'github_pat_... or ghp_... (leave blank to keep existing)',
      encryptionOn: 'Token encrypted locally using your OS keyring.',
      encryptionOff: 'OS keyring unavailable: saved locally with 0600 file permissions.',
      testBtn: 'Test Connection',
      clearTokenBtn: 'Clear Token',
      saveBtn: 'Save',
      cancelBtn: 'Cancel',
      testing: 'Connecting to GitHub...',
      connectedOk: 'Connected successfully',
    },
    helpModal: {
      title: 'Help — What SignPDF Does & How to Use It',
      whatItDoesTitle: 'What does SignPDF do?',
      whatItDoesBody: [
        'SignPDF places a visual handwritten signature image onto any PDF page (no cryptographic certificate required).',
        'It shows thumbnails of all PDF pages, automatically removes white or gray paper backgrounds from your signature image (transparent cutout), and enlarges the selected page so you can drag and resize your signature accurately.',
        'It also connects to a private GitHub repository so you can share and reuse your signature library across multiple computers.',
      ],
      howToUseTitle: 'How to use it',
      howToUseSteps: [
        {
          title: '1. Open a PDF & select a page',
          desc: 'Click "Open PDF" (or drag and drop a file). Browse the page thumbnails and click the page you want to sign.',
        },
        {
          title: '2. Pick a signature (Local or Private GitHub)',
          desc: 'Choose an image from your disk or configure "GitHub Repo" to pick a signature stored in your private repository.',
        },
        {
          title: '3. Remove background & check preview',
          desc: 'Enable background removal to strip white/gray paper, tune sensitivity/ink style, and verify the transparent preview.',
        },
        {
          title: '4. Zoom page, place precisely & save',
          desc: 'Enlarge the page, click or drag to position and resize your signature, then click "Save Signed PDF".',
        },
      ],
      tipsTitle: 'Tips',
      tips: [
        'Your original PDF is never overwritten; SignPDF defaults to saving a *_signed.pdf copy.',
        'All original PDF vector text and layout remain untouched.',
        'You can upload a freshly cut-out transparent PNG directly back to your private GitHub repository.',
      ],
      githubGuideTitle: 'Beginner Guide: Setting Up a Private GitHub Signature Repo',
      githubGuideIntro:
        'Follow these step-by-step instructions (no prior GitHub experience required) to store and share your signatures across computers:',
      githubGuideSteps: [
        {
          title: 'Step 1 — Create a GitHub account (if you do not have one)',
          desc: 'Go to https://github.com/signup, enter your email, create a password, and choose your GitHub username (your "owner" name, e.g. philippebaque).',
        },
        {
          title: 'Step 2 — Create a private repository for your signatures',
          desc: 'While signed in, open https://github.com/new. Enter a name (e.g. signatures), select "Private" so no one else can see your signatures, check "Add a README file" (this creates the main branch), and click "Create repository".',
        },
        {
          title: 'Step 3 — Generate an access token (Fine-grained PAT)',
          desc: 'Open https://github.com/settings/personal-access-tokens/new. Enter a token name (e.g. signpdf-signatures), pick an expiration, select "Only select repositories" and choose only your "signatures" repository. Click "+ Add permissions", search for "Contents", check it, and set it to "Read and write" (or "Read-only" if you only read). Click "Generate token" and copy the key (github_pat_...) right away.',
        },
        {
          title: 'Step 4 — Enter these settings in SignPDF',
          desc: 'In SignPDF, click "GitHub Repo" in the top bar, fill in the fields detailed below, click "Test Connection" (should show Connected successfully), and click "Save".',
        },
        {
          title: 'Step 5 — Add and share signatures across computers',
          desc: 'You can upload images directly on GitHub ("Add file" -> "Upload files") or open a local image in SignPDF, remove its background, and click "Save to GitHub". Repeat the same repo and token on your other computers.',
        },
      ],
      githubFieldsTitle: 'SignPDF GitHub Settings Reference',
      githubFields: [
        {
          field: 'Repository (owner/repo)',
          desc: 'Your GitHub username, a slash, and your repository name. Example: philippebaque/signatures.',
        },
        {
          field: 'Branch',
          desc: 'The branch name in your repository, defaulting to "main".',
        },
        {
          field: 'Folder (optional)',
          desc: 'Subfolder path inside the repo (e.g. signatures/work). Leave empty if images are at the repository root.',
        },
        {
          field: 'Personal Access Token (PAT)',
          desc: 'The secret token created in Step 3 (starts with github_pat_... or ghp_...). Stored encrypted locally via your OS keyring.',
        },
      ],
      aboutTitle: 'About & Updates',
      authorLabel: 'Author',
      emailLabel: 'Email',
      versionLabel: 'Version',
      versionDateLabel: 'Version date',
      checkUpdatesBtn: 'Check for updates',
      checkingUpdates: 'Checking for updates...',
      upToDateMsg: 'You are running the latest version.',
      updateErrorMsg: 'Unable to check for updates:',
      closeBtn: 'Close',
    },
    updateModal: {
      title: 'New Version Available!',
      subtitle: 'A newer release of SignPDF is ready to download from GitHub Releases.',
      currentVersionLabel: 'Current version',
      newVersionLabel: 'New version',
      downloadLinkLabel: 'Download link',
      downloadAndQuitBtn: 'Download & Quit App',
      openReleaseBtn: 'Open link without quitting',
      laterBtn: 'Later',
    },
    errors: {
      prefix: 'Error:',
    },
  },
  it: {
    appName: 'SignPDF',
    appTagline: 'Apponi una firma visiva da immagine su qualsiasi pagina PDF con precisione',
    openPdf: 'Apri PDF',
    saveSignedPdf: 'Salva PDF firmato',
    helpBtn: 'Aiuto',
    githubSettingsBtn: 'Repo GitHub',
    steps: {
      pages: '1. Scegli pagina',
      signature: '2. Firma & scontorno',
      place: '3. Ingrandisci & posiziona',
    },
    emptyState: {
      title: 'Apponi facilmente una firma visiva su un PDF',
      subtitle:
        'Apri un PDF per vedere tutte le pagine in anteprima, scegli una firma dal disco o dal tuo repository GitHub privato, rimuovi lo sfondo bianco/grigio e posizionala con precisione.',
      dropHint: 'Trascina qui un file PDF oppure clicca sotto',
      choosePdf: 'Scegli file PDF',
    },
    pagesStep: {
      title: 'Seleziona la pagina da firmare',
      subtitle: 'Clicca sull’anteprima di una pagina per apporre la firma.',
      pageLabel: 'Pagina',
      signaturesOnPage: 'firma/e',
      selectToContinue: 'Firma questa pagina',
    },
    signatureStep: {
      title: 'Scegli e scontorna la tua firma',
      subtitle: 'Importa un’immagine dal computer o dal tuo repository GitHub privato.',
      localTab: 'File locale',
      githubTab: 'Repo GitHub privato',
      pickLocalImage: 'Scegli immagine dal disco',
      dropImageHint: 'PNG, JPG, WEBP, SVG o scansione',
      githubNotConfigured:
        'Configura il tuo repository GitHub privato e il token per accedere alle firme condivise.',
      configureGithub: 'Configura GitHub',
      refreshRepo: 'Aggiorna',
      loadingRepo: 'Caricamento firme da GitHub...',
      noImagesInRepo: 'Nessuna immagine trovata in questo repository/cartella.',
      cutoutTitle: 'Rimozione sfondo (scontorno bianco/grigio)',
      enableCutout: 'Rimuovi automaticamente lo sfondo',
      threshold: 'Sensibilità rimozione sfondo',
      softness: 'Morbidezza dei bordi',
      trimMargins: 'Ritaglia margini trasparenti',
      inkStyle: 'Stile inchiostro',
      inkOriginal: 'Originale',
      inkDarken: 'Rafforzato',
      inkBlack: 'Nero puro',
      inkNavy: 'Blu inchiostro',
      previewTitle: 'Anteprima firma scontornata',
      previewCheckerboard: 'Sfondo trasparente',
      previewWhite: 'Su carta bianca',
      saveToGithubBtn: 'Salva su GitHub',
      saveToGithubPrompt: 'Nome del file PNG nel repository GitHub:',
      savedToGithubOk: 'Firma salvata su GitHub:',
      placeOnPageBtn: 'Posiziona sulla pagina ingrandita',
      backToPages: 'Cambia pagina',
    },
    placeStep: {
      title: 'Posiziona la firma sulla pagina ingrandita',
      subtitle:
        'Clicca o trascina la firma dove desideri. Usa le maniglie per ridimensionare e le frecce della tastiera per una precisione al pixel.',
      clickToPlaceHint: 'Clicca sulla pagina per posizionare la firma qui',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      zoomFit: 'Adatta',
      zoomLabel: 'Zoom',
      addAnother: 'Centra / Riposiziona',
      changeSignature: 'Cambia firma',
      changePage: 'Tutte le pagine',
      deleteSelected: 'Elimina',
      nudgeHint: 'Suggerimento: usa i tasti freccia ↑↓←→ per spostamenti fini (Shift + freccia = passo maggiore)',
      sizeLabel: 'Larghezza',
      savedSuccess: 'PDF firmato salvato in:',
    },
    githubModal: {
      title: 'Repository GitHub privato delle firme',
      subtitle: 'Condividi la tua raccolta di firme tra più computer tramite GitHub.',
      repoLabel: 'Repository (owner/repo)',
      repoPlaceholder: 'philippebaque/mie-firme',
      branchLabel: 'Branch',
      folderLabel: 'Cartella (opzionale)',
      folderPlaceholder: 'signatures (vuoto per radice)',
      tokenLabel: 'Personal Access Token (PAT)',
      tokenSavedHint: 'Token salvato:',
      tokenPlaceholder: 'github_pat_... o ghp_... (lascia vuoto per mantenere)',
      encryptionOn: 'Token cifrato localmente nel portachiavi di sistema.',
      encryptionOff: 'Portachiavi non disponibile: salvato con permessi 0600.',
      testBtn: 'Verifica connessione',
      clearTokenBtn: 'Cancella token',
      saveBtn: 'Salva',
      cancelBtn: 'Annulla',
      testing: 'Connessione a GitHub...',
      connectedOk: 'Connesso con successo',
    },
    helpModal: {
      title: 'Aiuto — Cosa fa SignPDF e come si usa',
      whatItDoesTitle: 'Cosa fa l’applicazione?',
      whatItDoesBody: [
        'SignPDF consente di apporre una firma visiva (da immagine o scansione) su qualsiasi pagina PDF, senza certificati elettronici.',
        'Mostra le miniature di tutte le pagine, rimuove lo sfondo bianco o grigio dalla firma (sfondo trasparente) e ingrandisce la pagina selezionata per posizionarla con precisione.',
        'Supporta un repository GitHub privato per condividere le firme tra più computer.',
      ],
      howToUseTitle: 'Come si usa',
      howToUseSteps: [
        {
          title: '1. Apri un PDF e scegli la pagina',
          desc: 'Clicca su «Apri PDF» (o trascina il file) e seleziona la pagina dalle miniature.',
        },
        {
          title: '2. Scegli la firma (Locale o GitHub privato)',
          desc: 'Importa un’immagine dal disco oppure configura «Repo GitHub» per accedere alle firme nel tuo repository privato.',
        },
        {
          title: '3. Scontorna lo sfondo e controlla l’anteprima',
          desc: 'Attiva la rimozione dello sfondo, regola sensibilità e inchiostro e verifica il risultato trasparente.',
        },
        {
          title: '4. Ingrandisci, posiziona e salva',
          desc: 'Posiziona e ridimensiona la firma sulla pagina ingrandita, quindi clicca su «Salva PDF firmato».',
        },
      ],
      tipsTitle: 'Consigli',
      tips: [
        'Il PDF originale non viene sovrascritto: viene proposto un nuovo file *_signed.pdf.',
        'Il testo e la grafica vettoriale del PDF originale restano intatti.',
        'Puoi anche caricare la firma scontornata direttamente nel tuo repository GitHub privato.',
      ],
      githubGuideTitle: 'Guida per principianti: configurare un repository GitHub privato',
      githubGuideIntro:
        'Segui questi passaggi (anche senza esperienza con GitHub) per salvare e condividere le tue firme su più computer:',
      githubGuideSteps: [
        {
          title: 'Passo 1 — Crea un account GitHub (se non ne hai uno)',
          desc: 'Vai su https://github.com/signup, inserisci la tua email, scegli una password e il tuo nome utente GitHub (es. philippebaque).',
        },
        {
          title: 'Passo 2 — Crea un repository privato per le firme',
          desc: 'Apri https://github.com/new. Dai un nome (es. signatures), seleziona «Private» per mantenere private le tue firme, spunta «Add a README file» (crea il branch main) e clicca su «Create repository».',
        },
        {
          title: 'Passo 3 — Genera un token di accesso (Fine-grained PAT)',
          desc: 'Apri https://github.com/settings/personal-access-tokens/new. Dai un nome (es. signpdf-signatures), scegli la scadenza, seleziona «Only select repositories» scegliendo solo il repository «signatures». Clicca su «+ Add permissions», cerca «Contents», spuntalo e imposta «Read and write» (o «Read-only»). Clicca su «Generate token» e copia subito la chiave (github_pat_...).',
        },
        {
          title: 'Passo 4 — Inserisci questi parametri in SignPDF',
          desc: 'In SignPDF clicca su «Repo GitHub», compila i campi qui sotto, clicca su «Verifica connessione» e poi su «Salva».',
        },
        {
          title: 'Passo 5 — Aggiungi e condividi le firme',
          desc: 'Puoi caricare immagini su GitHub oppure scontornare una firma locale in SignPDF e cliccare su «Salva su GitHub». Sugli altri computer usa lo stesso repository e lo stesso token.',
        },
      ],
      githubFieldsTitle: 'Dettaglio dei parametri da inserire in SignPDF',
      githubFields: [
        {
          field: 'Repository (owner/repo)',
          desc: 'Nome utente GitHub seguito da / e nome del repository. Esempio: philippebaque/signatures.',
        },
        {
          field: 'Branch',
          desc: 'Nome del branch del repository, di default «main».',
        },
        {
          field: 'Cartella (opzionale)',
          desc: 'Sottocartella delle immagini (es. signatures/lavoro). Lascia vuoto per la radice.',
        },
        {
          field: 'Personal Access Token (PAT)',
          desc: 'La chiave segreta creata al passo 3 (github_pat_... o ghp_...), cifrata localmente nel portachiavi del sistema.',
        },
      ],
      aboutTitle: 'Informazioni & Aggiornamenti',
      authorLabel: 'Autore',
      emailLabel: 'Email',
      versionLabel: 'Versione',
      versionDateLabel: 'Data della versione',
      checkUpdatesBtn: 'Controlla aggiornamenti',
      checkingUpdates: 'Controllo in corso...',
      upToDateMsg: 'Stai usando l’ultima versione disponibile.',
      updateErrorMsg: 'Impossibile controllare gli aggiornamenti:',
      closeBtn: 'Chiudi',
    },
    updateModal: {
      title: 'Nuova versione disponibile!',
      subtitle: 'È disponibile un aggiornamento di SignPDF su GitHub Releases.',
      currentVersionLabel: 'Versione attuale',
      newVersionLabel: 'Nuova versione',
      downloadLinkLabel: 'Link per il download',
      downloadAndQuitBtn: 'Scarica e chiudi l’app',
      openReleaseBtn: 'Apri il link senza chiudere',
      laterBtn: 'Più tardi',
    },
    errors: {
      prefix: 'Errore:',
    },
  },
  de: {
    appName: 'SignPDF',
    appTagline: 'Handschriftliche Bild-Unterschrift präzise auf jeder PDF-Seite platzieren',
    openPdf: 'PDF öffnen',
    saveSignedPdf: 'Signiertes PDF speichern',
    helpBtn: 'Hilfe',
    githubSettingsBtn: 'GitHub-Repo',
    steps: {
      pages: '1. Seite wählen',
      signature: '2. Signatur & Freistellen',
      place: '3. Vergrößern & platzieren',
    },
    emptyState: {
      title: 'Visuelle Unterschrift einfach auf ein PDF setzen',
      subtitle:
        'Öffnen Sie ein PDF zur Vorschau aller Seiten, wählen Sie eine Unterschrift lokal oder aus Ihrem privaten GitHub-Repository, entfernen Sie den Hintergrund und platzieren Sie sie exakt.',
      dropHint: 'PDF-Datei hierher ziehen oder unten klicken',
      choosePdf: 'PDF-Datei wählen',
    },
    pagesStep: {
      title: 'Zu signierende Seite auswählen',
      subtitle: 'Klicken Sie auf eine Seitenvorschau, um Ihre Unterschrift hinzuzufügen.',
      pageLabel: 'Seite',
      signaturesOnPage: 'Signatur(en)',
      selectToContinue: 'Diese Seite signieren',
    },
    signatureStep: {
      title: 'Unterschrift wählen & freistellen',
      subtitle: 'Laden Sie ein Bild vom Computer oder aus Ihrem privaten GitHub-Repository.',
      localTab: 'Lokale Datei',
      githubTab: 'Privates GitHub-Repo',
      pickLocalImage: 'Bild von Festplatte wählen',
      dropImageHint: 'PNG, JPG, WEBP, SVG oder Papier-Scan',
      githubNotConfigured:
        'Konfigurieren Sie Ihr privates GitHub-Repository und Ihr Token für geteilte Unterschriften.',
      configureGithub: 'GitHub einrichten',
      refreshRepo: 'Aktualisieren',
      loadingRepo: 'Unterschriften werden von GitHub geladen...',
      noImagesInRepo: 'Keine Bilder in diesem Repository/Ordner gefunden.',
      cutoutTitle: 'Hintergrundentfernung (Weiß/Grau freistellen)',
      enableCutout: 'Hintergrund automatisch entfernen',
      threshold: 'Empfindlichkeit der Hintergrundentfernung',
      softness: 'Kantenglättung',
      trimMargins: 'Transparente Ränder zuschneiden',
      inkStyle: 'Tintenstil',
      inkOriginal: 'Original',
      inkDarken: 'Verstärkt',
      inkBlack: 'Reinschwarz',
      inkNavy: 'Tintenblau',
      previewTitle: 'Vorschau der freigestellten Signatur',
      previewCheckerboard: 'Transparenter Hintergrund',
      previewWhite: 'Auf weißem Papier',
      saveToGithubBtn: 'Auf GitHub speichern',
      saveToGithubPrompt: 'PNG-Dateiname im GitHub-Repository:',
      savedToGithubOk: 'Signatur auf GitHub gespeichert:',
      placeOnPageBtn: 'Auf vergrößerter Seite platzieren',
      backToPages: 'Seite wechseln',
    },
    placeStep: {
      title: 'Signatur auf der vergrößerten Seite positionieren',
      subtitle:
        'Klicken oder ziehen Sie die Signatur an die gewünschte Stelle. Nutzen Sie die Ecken zum Skalieren und die Pfeiltasten für pixelgenaue Feinanpassung.',
      clickToPlaceHint: 'Auf die Seite klicken, um die Signatur hier zu platzieren',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      zoomFit: 'Einpassen',
      zoomLabel: 'Zoom',
      addAnother: 'Zentrieren / Neu setzen',
      changeSignature: 'Signatur wechseln',
      changePage: 'Alle Seiten',
      deleteSelected: 'Entfernen',
      nudgeHint: 'Tipp: Pfeiltasten ↑↓←→ zum Verschieben (Shift + Pfeil = größerer Schritt)',
      sizeLabel: 'Breite',
      savedSuccess: 'Signiertes PDF gespeichert unter:',
    },
    githubModal: {
      title: 'Privates GitHub-Signatur-Repository',
      subtitle: 'Teilen Sie Ihre Signaturen über ein privates GitHub-Repo zwischen Computern.',
      repoLabel: 'Repository (owner/repo)',
      repoPlaceholder: 'philippebaque/meine-signaturen',
      branchLabel: 'Branch',
      folderLabel: 'Ordner (optional)',
      folderPlaceholder: 'signatures (leer für Hauptverzeichnis)',
      tokenLabel: 'Personal Access Token (PAT)',
      tokenSavedHint: 'Gespeichertes Token:',
      tokenPlaceholder: 'github_pat_... oder ghp_... (leer lassen zum Behalten)',
      encryptionOn: 'Token lokal über den System-Schlüsselbund verschlüsselt.',
      encryptionOff: 'System-Schlüsselbund nicht verfügbar: lokal mit Rechten 0600 gespeichert.',
      testBtn: 'Verbindung testen',
      clearTokenBtn: 'Token löschen',
      saveBtn: 'Speichern',
      cancelBtn: 'Abbrechen',
      testing: 'Verbinde mit GitHub...',
      connectedOk: 'Erfolgreich verbunden',
    },
    helpModal: {
      title: 'Hilfe — Was SignPDF macht & Bedienung',
      whatItDoesTitle: 'Was macht die Anwendung?',
      whatItDoesBody: [
        'SignPDF fügt eine visuelle Bild-Unterschrift in beliebige PDF-Seiten ein (ohne elektronisches Zertifikat).',
        'Alle PDF-Seiten werden als Übersicht angezeigt; der weiße oder graue Hintergrund Ihrer Signatur wird transparent entfernt und die gewählte Seite wird vergrößert, um die Signatur präzise zu platzieren.',
        'Über ein privates GitHub-Repository können Signaturen nahtlos zwischen mehreren Computern geteilt werden.',
      ],
      howToUseTitle: 'So funktioniert es',
      howToUseSteps: [
        {
          title: '1. PDF öffnen & Seite wählen',
          desc: 'Klicken Sie auf „PDF öffnen“ (oder per Drag & Drop) und wählen Sie die gewünschte Seite aus den Miniaturen.',
        },
        {
          title: '2. Signatur wählen (Lokal oder privates GitHub)',
          desc: 'Wählen Sie ein Bild von der Festplatte oder richten Sie „GitHub-Repo“ ein, um geteilte Signaturen zu laden.',
        },
        {
          title: '3. Hintergrund entfernen & Vorschau prüfen',
          desc: 'Aktivieren Sie die Hintergrundentfernung, passen Sie Empfindlichkeit und Tintenstil an und prüfen Sie die transparente Vorschau.',
        },
        {
          title: '4. Seite vergrößern, platzieren & speichern',
          desc: 'Zoomen Sie in die Seite, ziehen und skalieren Sie die Signatur an die exakte Position und klicken Sie auf „Signiertes PDF speichern“.',
        },
      ],
      tipsTitle: 'Hinweise',
      tips: [
        'Das Original-PDF bleibt erhalten; standardmäßig wird eine Kopie *_signed.pdf gespeichert.',
        'Vektortexte und Layout des PDFs bleiben unverändert scharf.',
        'Freigestellte PNG-Signaturen können direkt zurück in Ihr privates GitHub-Repository gespeichert werden.',
      ],
      githubGuideTitle: 'Einsteiger-Anleitung: Privates GitHub-Signatur-Repository einrichten',
      githubGuideIntro:
        'Folgen Sie diesen Schritten (auch ohne GitHub-Vorkenntnisse), um Ihre Signaturen zwischen mehreren Computern zu teilen:',
      githubGuideSteps: [
        {
          title: 'Schritt 1 — GitHub-Konto erstellen (falls noch nicht vorhanden)',
          desc: 'Öffnen Sie https://github.com/signup, geben Sie Ihre E-Mail-Adresse ein, wählen Sie ein Passwort und einen GitHub-Benutzernamen (z. B. philippebaque).',
        },
        {
          title: 'Schritt 2 — Privates Repository für Signaturen anlegen',
          desc: 'Öffnen Sie https://github.com/new. Vergeben Sie einen Namen (z. B. signatures), wählen Sie zwingend „Private“, haken Sie „Add a README file“ an (legt den Branch main an) und klicken Sie auf „Create repository“.',
        },
        {
          title: 'Schritt 3 — Zugriffstoken erstellen (Fine-grained PAT)',
          desc: 'Öffnen Sie https://github.com/settings/personal-access-tokens/new. Vergeben Sie einen Namen (z. B. signpdf-signatures), eine Laufzeit, wählen Sie „Only select repositories“ → nur „signatures“. Klicken Sie auf „+ Add permissions“, suchen Sie „Contents“, wählen Sie es aus und stellen Sie es auf „Read and write“ (oder „Read-only“). Klicken Sie auf „Generate token“ und kopieren Sie den Schlüssel (github_pat_...) sofort.',
        },
        {
          title: 'Schritt 4 — Parameter in SignPDF eintragen',
          desc: 'Klicken Sie in SignPDF auf „GitHub-Repo“, tragen Sie die unten erklärten Felder ein, klicken Sie auf „Verbindung testen“ und anschließend auf „Speichern“.',
        },
        {
          title: 'Schritt 5 — Signaturen hinzufügen und teilen',
          desc: 'Laden Sie Bilder direkt auf GitHub hoch oder speichern Sie eine in SignPDF freigestellte Signatur über „Auf GitHub speichern“. Auf weiteren Computern nutzen Sie dasselbe Repository und Token.',
        },
      ],
      githubFieldsTitle: 'Alle Parameter in SignPDF im Detail',
      githubFields: [
        {
          field: 'Repository (owner/repo)',
          desc: 'Ihr GitHub-Benutzername, ein Schrägstrich und der Repository-Name. Beispiel: philippebaque/signatures.',
        },
        {
          field: 'Branch',
          desc: 'Name des Branches im Repository, standardmäßig „main“.',
        },
        {
          field: 'Ordner (optional)',
          desc: 'Unterordner für Bilder (z. B. signatures/buero). Leer lassen, wenn die Bilder direkt im Hauptverzeichnis liegen.',
        },
        {
          field: 'Personal Access Token (PAT)',
          desc: 'Der in Schritt 3 erzeugte geheime Schlüssel (github_pat_... oder ghp_...), lokal im System-Schlüsselbund verschlüsselt.',
        },
      ],
      aboutTitle: 'Über SignPDF & Updates',
      authorLabel: 'Autor',
      emailLabel: 'E-Mail',
      versionLabel: 'Version',
      versionDateLabel: 'Versionsdatum',
      checkUpdatesBtn: 'Nach Updates suchen',
      checkingUpdates: 'Suche nach Updates...',
      upToDateMsg: 'Sie verwenden bereits die neueste Version.',
      updateErrorMsg: 'Update-Prüfung fehlgeschlagen:',
      closeBtn: 'Schließen',
    },
    updateModal: {
      title: 'Neue Version verfügbar!',
      subtitle: 'Eine neue Version von SignPDF steht auf GitHub Releases zum Download bereit.',
      currentVersionLabel: 'Aktuelle Version',
      newVersionLabel: 'Neue Version',
      downloadLinkLabel: 'Download-Link',
      downloadAndQuitBtn: 'Herunterladen & App beenden',
      openReleaseBtn: 'Link öffnen ohne zu beenden',
      laterBtn: 'Später',
    },
    errors: {
      prefix: 'Fehler:',
    },
  },
  es: {
    appName: 'SignPDF',
    appTagline: 'Coloca una imagen de firma manuscrita en cualquier página PDF con precisión',
    openPdf: 'Abrir PDF',
    saveSignedPdf: 'Guardar PDF firmado',
    helpBtn: 'Ayuda',
    githubSettingsBtn: 'Repo GitHub',
    steps: {
      pages: '1. Elegir página',
      signature: '2. Firma y recorte',
      place: '3. Ampliar y colocar',
    },
    emptyState: {
      title: 'Coloca fácilmente una firma visual en cualquier PDF',
      subtitle:
        'Abre un PDF para ver todas sus páginas en miniatura, elige una firma desde tu disco o repositorio privado de GitHub, elimina el fondo blanco/gris y colócala con precisión.',
      dropHint: 'Arrastra y suelta un PDF aquí o haz clic abajo',
      choosePdf: 'Elegir archivo PDF',
    },
    pagesStep: {
      title: 'Selecciona la página para firmar',
      subtitle: 'Haz clic en la miniatura de una página para colocar tu firma.',
      pageLabel: 'Página',
      signaturesOnPage: 'firma(s)',
      selectToContinue: 'Firmar esta página',
    },
    signatureStep: {
      title: 'Elige y recorta el fondo de tu firma',
      subtitle: 'Carga una imagen desde tu ordenador o desde tu repositorio privado de GitHub.',
      localTab: 'Archivo local',
      githubTab: 'Repo GitHub privado',
      pickLocalImage: 'Elegir imagen del disco',
      dropImageHint: 'PNG, JPG, WEBP, SVG o escaneo en papel',
      githubNotConfigured:
        'Configura tu repositorio privado de GitHub y tu token para acceder a tus firmas compartidas.',
      configureGithub: 'Configurar GitHub',
      refreshRepo: 'Actualizar',
      loadingRepo: 'Cargando firmas desde GitHub...',
      noImagesInRepo: 'No se encontraron imágenes en este repositorio/carpeta.',
      cutoutTitle: 'Eliminación de fondo (recorte blanco/gris)',
      enableCutout: 'Eliminar fondo automáticamente',
      threshold: 'Sensibilidad de eliminación de fondo',
      softness: 'Suavizado de bordes',
      trimMargins: 'Recortar márgenes transparentes',
      inkStyle: 'Estilo de tinta',
      inkOriginal: 'Original',
      inkDarken: 'Reforzada',
      inkBlack: 'Negro puro',
      inkNavy: 'Azul tinta',
      previewTitle: 'Vista previa de la firma recortada',
      previewCheckerboard: 'Fondo transparente',
      previewWhite: 'Sobre papel blanco',
      saveToGithubBtn: 'Guardar en GitHub',
      saveToGithubPrompt: 'Nombre del archivo PNG en el repositorio GitHub:',
      savedToGithubOk: 'Firma guardada en GitHub:',
      placeOnPageBtn: 'Colocar en la página ampliada',
      backToPages: 'Cambiar de página',
    },
    placeStep: {
      title: 'Posiciona la firma en la página ampliada',
      subtitle:
        'Haz clic o arrastra la firma al lugar exacto. Usa las esquinas para redimensionar y las flechas del teclado para ajustar al píxel.',
      clickToPlaceHint: 'Haz clic en la página para colocar la firma aquí',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      zoomFit: 'Ajustar',
      zoomLabel: 'Zoom',
      addAnother: 'Centrar / Recolocar',
      changeSignature: 'Cambiar firma',
      changePage: 'Todas las páginas',
      deleteSelected: 'Eliminar',
      nudgeHint: 'Consejo: usa las flechas ↑↓←→ para ajustar fino (Shift + flecha = paso mayor)',
      sizeLabel: 'Ancho',
      savedSuccess: 'PDF firmado guardado en:',
    },
    githubModal: {
      title: 'Repositorio GitHub privado de firmas',
      subtitle: 'Comparte tu biblioteca de firmas entre ordenadores con un repo privado.',
      repoLabel: 'Repositorio (owner/repo)',
      repoPlaceholder: 'philippebaque/mis-firmas',
      branchLabel: 'Rama',
      folderLabel: 'Carpeta (opcional)',
      folderPlaceholder: 'signatures (vacío para la raíz)',
      tokenLabel: 'Personal Access Token (PAT)',
      tokenSavedHint: 'Token guardado:',
      tokenPlaceholder: 'github_pat_... o ghp_... (dejar vacío para conservar)',
      encryptionOn: 'Token cifrado localmente con el llavero del sistema.',
      encryptionOff: 'Llavero no disponible: guardado localmente con permisos 0600.',
      testBtn: 'Probar conexión',
      clearTokenBtn: 'Borrar token',
      saveBtn: 'Guardar',
      cancelBtn: 'Cancelar',
      testing: 'Conectando con GitHub...',
      connectedOk: 'Conectado con éxito',
    },
    helpModal: {
      title: 'Ayuda — Qué hace SignPDF y cómo usarlo',
      whatItDoesTitle: '¿Qué hace la aplicación?',
      whatItDoesBody: [
        'SignPDF permite estampar una firma visual (desde una imagen o escaneo) sobre cualquier página PDF, sin firma electrónica criptográfica.',
        'Muestra miniaturas de todas las páginas del PDF, elimina el fondo blanco o gris de tu firma (dejándola transparente) y amplía la página elegida para colocarla y ajustarla con total precisión.',
        'También se conecta a un repositorio privado de GitHub para compartir tus firmas entre distintos ordenadores.',
      ],
      howToUseTitle: 'Cómo usarlo',
      howToUseSteps: [
        {
          title: '1. Abrir un PDF y elegir página',
          desc: 'Haz clic en «Abrir PDF» (o arrastra el archivo) y selecciona la página en la vista de miniaturas.',
        },
        {
          title: '2. Elegir firma (Local o GitHub privado)',
          desc: 'Selecciona una imagen del disco o configura «Repo GitHub» para usar firmas guardadas en tu repositorio privado.',
        },
        {
          title: '3. Recortar el fondo y revisar vista previa',
          desc: 'Activa la eliminación de fondo, ajusta la sensibilidad y la tinta, y comprueba la transparencia en la vista previa.',
        },
        {
          title: '4. Ampliar la página, colocar y guardar',
          desc: 'Acerca la página, arrastra y redimensiona la firma donde quieras y pulsa «Guardar PDF firmado».',
        },
      ],
      tipsTitle: 'Consejos',
      tips: [
        'El PDF original nunca se sobrescribe; se propone guardar una copia *_signed.pdf.',
        'El texto y los vectores del PDF original mantienen su nitidez intacta.',
        'Puedes guardar una firma recién recortada directamente en tu repositorio privado de GitHub.',
      ],
      githubGuideTitle: 'Guía para principiantes: configurar un repositorio privado de firmas en GitHub',
      githubGuideIntro:
        'Sigue estos pasos (aunque nunca hayas usado GitHub) para guardar y compartir tus firmas entre varios ordenadores:',
      githubGuideSteps: [
        {
          title: 'Paso 1 — Crear una cuenta de GitHub (si aún no tienes una)',
          desc: 'Ve a https://github.com/signup, introduce tu correo electrónico, crea una contraseña y elige tu nombre de usuario de GitHub (ej. philippebaque).',
        },
        {
          title: 'Paso 2 — Crear un repositorio privado para tus firmas',
          desc: 'Inicia sesión y abre https://github.com/new. Ponle un nombre (ej. signatures), marca obligatoriamente «Private» para que nadie más vea tus firmas, marca «Add a README file» (crea la rama main) y pulsa «Create repository».',
        },
        {
          title: 'Paso 3 — Generar un token de acceso (Fine-grained PAT)',
          desc: 'Abre https://github.com/settings/personal-access-tokens/new. Pon un nombre (ej. signpdf-signatures), elige caducidad, selecciona «Only select repositories» y marca solo tu repositorio «signatures». Pulsa «+ Add permissions», busca «Contents», márcalo y ponlo en «Read and write» (o «Read-only»). Pulsa «Generate token» y copia la clave (github_pat_...) de inmediato.',
        },
        {
          title: 'Paso 4 — Introducir estos parámetros en SignPDF',
          desc: 'En SignPDF pulsa el botón «Repo GitHub», rellena los campos explicados abajo, pulsa «Probar conexión» y luego «Guardar».',
        },
        {
          title: 'Paso 5 — Añadir y compartir firmas',
          desc: 'Puedes subir imágenes directamente en GitHub o abrir una imagen local en SignPDF, recortar el fondo y pulsar «Guardar en GitHub». En otro ordenador usa el mismo repositorio y el mismo token.',
        },
      ],
      githubFieldsTitle: 'Detalle de los parámetros a rellenar en SignPDF',
      githubFields: [
        {
          field: 'Repositorio (owner/repo)',
          desc: 'Tu usuario de GitHub, una barra y el nombre del repositorio. Ejemplo: philippebaque/signatures.',
        },
        {
          field: 'Rama',
          desc: 'Nombre de la rama del repositorio, por defecto «main».',
        },
        {
          field: 'Carpeta (opcional)',
          desc: 'Subcarpeta con las imágenes (ej. signatures/trabajo). Déjalo vacío si están en la raíz.',
        },
        {
          field: 'Personal Access Token (PAT)',
          desc: 'La clave secreta creada en el paso 3 (github_pat_... o ghp_...), cifrada localmente en el llavero del sistema.',
        },
      ],
      aboutTitle: 'Acerca de & Actualizaciones',
      authorLabel: 'Autor',
      emailLabel: 'Correo',
      versionLabel: 'Versión',
      versionDateLabel: 'Fecha de versión',
      checkUpdatesBtn: 'Buscar actualizaciones',
      checkingUpdates: 'Buscando actualizaciones...',
      upToDateMsg: 'Ya estás usando la última versión disponible.',
      updateErrorMsg: 'No se pudieron buscar actualizaciones:',
      closeBtn: 'Cerrar',
    },
    updateModal: {
      title: '¡Nueva versión disponible!',
      subtitle: 'Hay una nueva versión de SignPDF lista para descargar en GitHub Releases.',
      currentVersionLabel: 'Versión actual',
      newVersionLabel: 'Nueva versión',
      downloadLinkLabel: 'Enlace de descarga',
      downloadAndQuitBtn: 'Descargar y salir de la app',
      openReleaseBtn: 'Abrir enlace sin salir',
      laterBtn: 'Más tarde',
    },
    errors: {
      prefix: 'Error:',
    },
  },
};
