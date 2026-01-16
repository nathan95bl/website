// Tools data
const tools = [
  // Image & Design
  {
    name: "Supprimer l'arriere-plan",
    desc: "Supprimez automatiquement le fond de vos images avec l'IA",
    category: "image",
    url: "https://www.remove.bg/fr",
    icon: "image",
  },
  {
    name: "Ameliorer la qualite",
    desc: "Augmentez la resolution et la qualite de vos images",
    category: "image",
    url: "https://letsenhance.io/",
    icon: "sparkles",
  },
  {
    name: "Compresser une image",
    desc: "Reduisez la taille de vos images sans perte de qualite",
    category: "image",
    url: "https://tinypng.com/",
    icon: "minimize",
  },
  {
    name: "Convertir image",
    desc: "Convertissez entre PNG, JPG, WEBP et autres formats",
    category: "image",
    url: "https://cloudconvert.com/",
    icon: "refresh",
  },
  {
    name: "Redimensionner",
    desc: "Changez les dimensions de vos images facilement",
    category: "image",
    url: "https://www.iloveimg.com/resize-image",
    icon: "expand",
  },
  {
    name: "Canva",
    desc: "Creez des designs professionnels facilement",
    category: "image",
    url: "https://www.canva.com/",
    icon: "layout",
  },
  {
    name: "Photopea",
    desc: "Editeur photo en ligne type Photoshop",
    category: "image",
    url: "https://www.photopea.com/",
    icon: "image",
  },
  {
    name: "Pixlr",
    desc: "Retouche photo avancee en ligne gratuite",
    category: "image",
    url: "https://pixlr.com/",
    icon: "sparkles",
  },
  {
    name: "Favicon Generator",
    desc: "Creez des favicons pour votre site web",
    category: "image",
    url: "https://favicon.io/",
    icon: "star",
  },
  {
    name: "Placeholder Images",
    desc: "Generez des images placeholder pour vos projets",
    category: "image",
    url: "https://placehold.co/",
    icon: "image",
  },

  // PDF & Documents
  {
    name: "Convertir PDF",
    desc: "Convertissez PDF en Word, Excel, JPG et plus",
    category: "pdf",
    url: "https://smallpdf.com/fr/convertisseur-pdf",
    icon: "file",
  },
  {
    name: "Fusionner PDF",
    desc: "Combinez plusieurs PDF en un seul document",
    category: "pdf",
    url: "https://smallpdf.com/fr/fusionner-pdf",
    icon: "layers",
  },
  {
    name: "Compresser PDF",
    desc: "Reduisez la taille de vos fichiers PDF",
    category: "pdf",
    url: "https://smallpdf.com/fr/compresser-pdf",
    icon: "archive",
  },
  {
    name: "OCR - Image vers texte",
    desc: "Extrayez le texte de vos images et documents scannes",
    category: "pdf",
    url: "https://www.onlineocr.net/fr/",
    icon: "scan",
  },
  {
    name: "Signature electronique",
    desc: "Signez vos documents PDF en ligne",
    category: "pdf",
    url: "https://smallpdf.com/fr/signer-pdf",
    icon: "edit",
  },
  {
    name: "iLovePDF",
    desc: "Suite complete d'outils PDF en ligne",
    category: "pdf",
    url: "https://www.ilovepdf.com/fr",
    icon: "file",
  },
  {
    name: "PDF24",
    desc: "Outils PDF gratuits et illimites",
    category: "pdf",
    url: "https://tools.pdf24.org/fr/",
    icon: "file",
  },
  {
    name: "Sejda PDF",
    desc: "Editeur PDF complet en ligne",
    category: "pdf",
    url: "https://www.sejda.com/fr/",
    icon: "edit",
  },

  // Video
  {
    name: "Convertir video",
    desc: "Convertissez vos videos dans tous les formats",
    category: "video",
    url: "https://cloudconvert.com/video-converter",
    icon: "video",
  },
  {
    name: "Compresser video",
    desc: "Reduisez la taille de vos fichiers video",
    category: "video",
    url: "https://www.freeconvert.com/video-compressor",
    icon: "minimize",
  },
  {
    name: "Extraire audio",
    desc: "Extrayez la piste audio de vos videos",
    category: "video",
    url: "https://audio-extractor.net/",
    icon: "music",
  },
  {
    name: "Clipchamp",
    desc: "Editeur video en ligne gratuit de Microsoft",
    category: "video",
    url: "https://clipchamp.com/",
    icon: "video",
  },
  {
    name: "Kapwing",
    desc: "Creez et editez des videos en ligne",
    category: "video",
    url: "https://www.kapwing.com/",
    icon: "video",
  },
  {
    name: "Veed.io",
    desc: "Editeur video avec sous-titres automatiques",
    category: "video",
    url: "https://www.veed.io/",
    icon: "video",
  },
  {
    name: "GIF Maker",
    desc: "Creez des GIF a partir de videos",
    category: "video",
    url: "https://ezgif.com/",
    icon: "video",
  },
  {
    name: "Screen Recorder",
    desc: "Enregistrez votre ecran en ligne",
    category: "video",
    url: "https://screenapp.io/",
    icon: "monitor",
  },

  // Audio
  {
    name: "Transcription audio",
    desc: "Convertissez l'audio en texte automatiquement",
    category: "audio",
    url: "https://otter.ai/",
    icon: "mic",
  },
  {
    name: "Audio Editor",
    desc: "Editeur audio en ligne puissant",
    category: "audio",
    url: "https://www.audiotrimmer.com/",
    icon: "music",
  },
  {
    name: "Convertir audio",
    desc: "Convertissez MP3, WAV, FLAC et plus",
    category: "audio",
    url: "https://online-audio-converter.com/fr/",
    icon: "refresh",
  },
  {
    name: "Supprimer voix",
    desc: "Isolez ou supprimez les voix d'une chanson",
    category: "audio",
    url: "https://vocalremover.org/fr/",
    icon: "music",
  },
  {
    name: "Text to Speech",
    desc: "Convertissez du texte en audio",
    category: "audio",
    url: "https://ttsmp3.com/",
    icon: "mic",
  },
  {
    name: "Podcast Editor",
    desc: "Editez vos podcasts facilement",
    category: "audio",
    url: "https://www.descript.com/",
    icon: "mic",
  },

  // IA & Productivite
  {
    name: "ChatGPT",
    desc: "Creez du contenu avec l'intelligence artificielle",
    category: "ia",
    url: "https://chat.openai.com/",
    icon: "brain",
  },
  {
    name: "Claude AI",
    desc: "Assistant IA avance par Anthropic",
    category: "ia",
    url: "https://claude.ai/",
    icon: "brain",
  },
  {
    name: "Midjourney",
    desc: "Generez des images avec l'IA",
    category: "ia",
    url: "https://www.midjourney.com/",
    icon: "sparkles",
  },
  {
    name: "DALL-E",
    desc: "Creation d'images par OpenAI",
    category: "ia",
    url: "https://openai.com/dall-e-3",
    icon: "image",
  },
  {
    name: "Corriger l'orthographe",
    desc: "Corrigez et ameliorez vos textes",
    category: "ia",
    url: "https://languagetool.org/fr",
    icon: "check",
  },
  {
    name: "Resumer un texte",
    desc: "Obtenez un resume automatique de vos textes",
    category: "ia",
    url: "https://quillbot.com/summarize",
    icon: "list",
  },
  {
    name: "DeepL Traduction",
    desc: "Traduisez instantanement dans toutes les langues",
    category: "ia",
    url: "https://www.deepl.com/translator",
    icon: "globe",
  },
  {
    name: "GitHub Copilot",
    desc: "Codez avec l'aide de l'IA",
    category: "ia",
    url: "https://github.com/features/copilot",
    icon: "code",
  },
  {
    name: "Perplexity",
    desc: "Recherche intelligente avec IA",
    category: "ia",
    url: "https://www.perplexity.ai/",
    icon: "search",
  },
  {
    name: "Notion AI",
    desc: "Productivite augmentee par l'IA",
    category: "ia",
    url: "https://www.notion.so/product/ai",
    icon: "brain",
  },
  {
    name: "Grammarly",
    desc: "Assistant d'ecriture intelligent",
    category: "ia",
    url: "https://www.grammarly.com/",
    icon: "check",
  },

  // Developpement
  {
    name: "Prettier",
    desc: "Formatez et embellissez votre code",
    category: "dev",
    url: "https://prettier.io/playground/",
    icon: "code",
  },
  {
    name: "CodePen",
    desc: "Editeur de code en ligne HTML/CSS/JS",
    category: "dev",
    url: "https://codepen.io/",
    icon: "code",
  },
  {
    name: "JSFiddle",
    desc: "Testez votre code JavaScript en ligne",
    category: "dev",
    url: "https://jsfiddle.net/",
    icon: "code",
  },
  {
    name: "Regex101",
    desc: "Testez et debuggez vos expressions regulieres",
    category: "dev",
    url: "https://regex101.com/",
    icon: "braces",
  },
  {
    name: "Generateur MDP",
    desc: "Creez des mots de passe securises",
    category: "dev",
    url: "https://bitwarden.com/password-generator/",
    icon: "lock",
  },
  {
    name: "Base64 Encoder",
    desc: "Encodez et decodez en Base64",
    category: "dev",
    url: "https://www.base64encode.org/",
    icon: "key",
  },
  {
    name: "JSON Formatter",
    desc: "Formatez et validez vos donnees JSON",
    category: "dev",
    url: "https://jsonformatter.org/",
    icon: "braces",
  },
  {
    name: "CSS Gradient",
    desc: "Generateur de gradients CSS",
    category: "dev",
    url: "https://cssgradient.io/",
    icon: "layout",
  },
  {
    name: "Color Palette",
    desc: "Generez des palettes de couleurs",
    category: "dev",
    url: "https://coolors.co/",
    icon: "sparkles",
  },
  {
    name: "Font Awesome",
    desc: "Bibliotheque d'icones gratuite",
    category: "dev",
    url: "https://fontawesome.com/",
    icon: "star",
  },
  {
    name: "Can I Use",
    desc: "Compatibilite des fonctionnalites web",
    category: "dev",
    url: "https://caniuse.com/",
    icon: "check",
  },
  {
    name: "Replit",
    desc: "IDE collaboratif en ligne",
    category: "dev",
    url: "https://replit.com/",
    icon: "code",
  },

  // Securite
  {
    name: "Have I Been Pwned",
    desc: "Verifiez si vos donnees ont fuite",
    category: "security",
    url: "https://haveibeenpwned.com/",
    icon: "shield",
  },
  {
    name: "VirusTotal",
    desc: "Analysez fichiers et URLs suspects",
    category: "security",
    url: "https://www.virustotal.com/",
    icon: "shield",
  },
  {
    name: "SSL Checker",
    desc: "Verifiez le certificat SSL de votre site",
    category: "security",
    url: "https://www.sslshopper.com/ssl-checker.html",
    icon: "lock",
  },
  {
    name: "Privacy Tools",
    desc: "Outils pour proteger votre vie privee",
    category: "security",
    url: "https://www.privacyguides.org/",
    icon: "shield",
  },
  {
    name: "2FA Authenticator",
    desc: "Generateur de codes 2FA en ligne",
    category: "security",
    url: "https://2fa.live/",
    icon: "key",
  },
  {
    name: "Email Checker",
    desc: "Verifiez la validite d'une adresse email",
    category: "security",
    url: "https://hunter.io/email-verifier",
    icon: "mail",
  },

  // SEO & Marketing
  {
    name: "Google PageSpeed",
    desc: "Analysez la vitesse de votre site",
    category: "seo",
    url: "https://pagespeed.web.dev/",
    icon: "zap",
  },
  {
    name: "GTmetrix",
    desc: "Testez les performances de votre site",
    category: "seo",
    url: "https://gtmetrix.com/",
    icon: "zap",
  },
  {
    name: "Ubersuggest",
    desc: "Recherche de mots-cles gratuite",
    category: "seo",
    url: "https://neilpatel.com/ubersuggest/",
    icon: "search",
  },
  {
    name: "Answer The Public",
    desc: "Trouvez les questions de votre audience",
    category: "seo",
    url: "https://answerthepublic.com/",
    icon: "search",
  },
  {
    name: "Meta Tags Generator",
    desc: "Generez des meta tags optimises",
    category: "seo",
    url: "https://metatags.io/",
    icon: "code",
  },
  {
    name: "Schema Markup",
    desc: "Generateur de donnees structurees",
    category: "seo",
    url: "https://technicalseo.com/tools/schema-markup-generator/",
    icon: "braces",
  },
  {
    name: "Broken Link Checker",
    desc: "Detectez les liens casses",
    category: "seo",
    url: "https://www.brokenlinkcheck.com/",
    icon: "link",
  },
  {
    name: "XML Sitemap",
    desc: "Generez un sitemap pour votre site",
    category: "seo",
    url: "https://www.xml-sitemaps.com/",
    icon: "layers",
  },
]

// SVG Icons
const icons = {
  image:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  sparkles:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M8.757 15.243l-2.121 2.121m12.728 0l-2.121-2.121M8.757 8.757L6.636 6.636"/></svg>',
  minimize:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>',
  refresh:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6M3 12a9 9 0 0115-6.7L21 8M3 22v-6h6M21 12a9 9 0 01-15 6.7L3 16"/></svg>',
  expand:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  file: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  layers:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 2,7 12,12 22,7"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/></svg>',
  archive:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21,8 21,21 3,21 3,8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
  scan: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>',
  edit: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  video:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',
  music:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  mic: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
  brain:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 014 4c0 1.95-1.4 3.58-3.25 3.93M12 2a4 4 0 00-4 4c0 1.95 1.4 3.58 3.25 3.93M12 2v8M8 10a4 4 0 00-4 4c0 1.95 1.4 3.58 3.25 3.93M16 10a4 4 0 014 4c0 1.95-1.4 3.58-3.25 3.93M12 18v4M8 14h8"/></svg>',
  check:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20,6 9,17 4,12"/></svg>',
  list: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  globe:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>',
  code: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></svg>',
  layout:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
  lock: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>',
  key: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
  shield:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  search:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  zap: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>',
  star: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>',
  mail: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  link: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
  monitor:
    '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
}

// Render tools
function renderTools(filteredTools) {
  const grid = document.getElementById("toolsGrid")
  if (!grid) return

  const counter = document.getElementById("toolsCount")
  if (counter) {
    counter.textContent = filteredTools.length
  }

  grid.innerHTML = filteredTools
    .map(
      (tool, index) => `
        <div class="tool-card" data-category="${tool.category}" style="animation-delay: ${index * 0.05}s">
            <div class="tool-card-header">
                <div class="tool-icon">${icons[tool.icon]}</div>
                <span class="tool-badge">Gratuit</span>
            </div>
            <h3>${tool.name}</h3>
            <p>${tool.desc}</p>
            <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="tool-btn">
                Acceder
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M7 7l7-7M14 0v6M14 0H8"></path>
                </svg>
            </a>
        </div>
    `,
    )
    .join("")
}

// Search functionality
const searchInput = document.getElementById("searchInput")
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase()
    const filtered = tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.desc.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query),
    )
    renderTools(filtered)

    // Reset active filter to "all"
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active")
      if (btn.dataset.category === "all") {
        btn.classList.add("active")
      }
    })
  })
}

// Filter functionality
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
    const category = btn.dataset.category
    if (category === "all") {
      renderTools(tools)
    } else {
      renderTools(tools.filter((tool) => tool.category === category))
    }
    // Clear search input
    if (searchInput) {
      searchInput.value = ""
    }
  })
})

function handleUrlParams() {
  const urlParams = new URLSearchParams(window.location.search)
  const cat = urlParams.get("cat")
  if (cat) {
    const filterBtn = document.querySelector(`.filter-btn[data-category="${cat}"]`)
    if (filterBtn) {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"))
      filterBtn.classList.add("active")
      renderTools(tools.filter((tool) => tool.category === cat))
      return
    }
  }
  // Default: show all tools
  renderTools(tools)
}

// Initialize
handleUrlParams()
