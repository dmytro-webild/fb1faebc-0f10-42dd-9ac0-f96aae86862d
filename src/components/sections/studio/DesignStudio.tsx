import { useState, useEffect, useRef, useCallback, type ChangeEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import {
  Sparkles,
  Wand2,
  ImageIcon,
  Palette,
  Layout,
  Box,
  Sliders,
  Video,
  Download,
  Bookmark,
  Copy,
  Check,
  Zap,
  RefreshCw,
  Maximize2,
  X,
  Upload,
  BookOpen,
  Trash2,
  Sun,
  Contrast,
  SlidersHorizontal,
  Eye,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  Grid,
  Pipette,
  RotateCcw,
  Layers,
  Sparkle
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type StudioTab =
  | "gerador-imagem"
  | "gerador-logo"
  | "design-publicitario"
  | "arte-3d"
  | "gerador-capas"
  | "editor-imagem"
  | "gerador-video";

export interface PresetItem {
  id: string;
  prompt: string;
  style: string;
  aspectRatio: string;
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  tag: string;
  resolution?: string;
  colors?: string[];
}

const STORAGE_KEY = "pixora_ai_studio_gallery_v1";

const TOOL_PRESETS: Record<StudioTab, PresetItem[]> = {
  "gerador-imagem": [
    {
      id: "img-1",
      prompt: "Fotografia hyper-realista de um leão majestoso banhado em luzes neon futuristas na savana à noite",
      style: "Fotorrealista",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/neon-hologram-tiger_23-2151558685.jpg",
      alt: "Neon hologram of tiger",
      tag: "Imagem AI",
      colors: ["#050B14", "#4FE895", "#38BDF8", "#F43F5E", "#A855F7"]
    },
    {
      id: "img-2",
      prompt: "Paisagem surrealista de ilhas flutuantes com vegetação luminosa, rios de cristal e arquitetura quântica",
      style: "Cyberpunk Neon",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/view-rock-formations-with-nature-landscape_23-2151723190.jpg",
      alt: "View of rock formations with nature landscape",
      tag: "Imagem AI",
      colors: ["#020617", "#38BDF8", "#818CF8", "#C084FC", "#F472B6"]
    },
    {
      id: "img-3",
      prompt: "Retrato cinemático de modelo angolana com maquilhagem dourada e iluminação de estúdio profissional",
      style: "Estúdio de Moda",
      aspectRatio: "4:3",
      imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-posing-with-gold-body-painting_23-2150466346.jpg",
      alt: "Side view woman posing with gold body painting",
      tag: "Imagem AI",
      colors: ["#09090B", "#F59E0B", "#4FE895", "#06B6D4", "#EC4899"]
    }
  ],
  "gerador-logo": [
    {
      id: "logo-1",
      prompt: "Logótipo minimalista e geométrico para startup de energia renovável 'Solis Energy', linhas limpas em verde e ciano",
      style: "Vetor Minimalista",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-vector/ecology-concept-paper-style_23-2148427432.jpg",
      alt: "Ecology concept in paper style",
      tag: "Logótipo",
      colors: ["#064E3B", "#10B981", "#34D399", "#06B6D4", "#F8FAFC"]
    },
    {
      id: "logo-2",
      prompt: "Emblema 3D futurista para estúdio de inovação tecnológica com acabamento em crómio, titânio e vidro fosco",
      style: "Emblema 3D",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-psd/sale-object-3d-render-isolated-illustration_47987-27692.jpg",
      alt: "Sale Object 3d Render Isolated Illustration",
      tag: "Logótipo 3D",
      colors: ["#0F172A", "#64748B", "#94A3B8", "#E2E8F0", "#38BDF8"]
    },
    {
      id: "logo-3",
      prompt: "Símbolo vetorial premium para marca de café gourmet africano com grão de café estilizado e folha dourada",
      style: "Monograma Elegante",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-vector/gold-frame-wedding-monogram-logo-templates-collection_384344-1907.jpg",
      alt: "Gold frame Wedding monogram logo templates collection",
      tag: "Logótipo",
      colors: ["#451A03", "#D97706", "#F59E0B", "#FCD34D", "#FFFFFF"]
    }
  ],
  "design-publicitario": [
    {
      id: "pub-1",
      prompt: "Cartaz publicitário de grande impacto para festival de música em Luanda com tipografia audaz e efeito de luz neon",
      style: "Cartaz de Evento",
      aspectRatio: "9:16",
      imageSrc: "https://img.b2bpic.net/free-psd/y2k-fest-poster_23-2152006888.jpg",
      alt: "Y2k fest poster",
      tag: "Publicidade",
      colors: ["#0D0221", "#FF007F", "#00F0FF", "#7F00FF", "#FFFFFF"]
    },
    {
      id: "pub-2",
      prompt: "Banner promocional de e-commerce para lançamento de smartphone dobrável premium com profundidade 3D",
      style: "Banner E-commerce",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/bright-lion-studio_23-2150852523.jpg?_wi=1",
      alt: "ecommerce banner advertisement premium foldable smartphone product mockup 3d",
      tag: "Publicidade",
      colors: ["#0F172A", "#3B82F6", "#60A5FA", "#93C5FD", "#F8FAFC"]
    },
    {
      id: "pub-3",
      prompt: "Anúncio para redes sociais de agência imobiliária de luxo apresentando vila moderna em ilha tropical",
      style: "Anúncio Social Media",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694053.jpg",
      alt: "Luxurious villa with modern architectural design",
      tag: "Publicidade",
      colors: ["#0C4A6E", "#0284C7", "#38BDF8", "#F59E0B", "#FFFFFF"]
    }
  ],
  "arte-3d": [
    {
      id: "3d-1",
      prompt: "Render 3D de esfera holográfica com reflexos quânticos e partículas cintilantes em ambiente de laboratório escuro",
      style: "Arte Tridimensional",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-background-with-light-purple-blue-sphere_23-2148235897.jpg",
      alt: "Abstract background with light purple and blue sphere",
      tag: "Arte 3D",
      colors: ["#030712", "#4FE895", "#06B6D4", "#3B82F6", "#8B5CF6"]
    },
    {
      id: "3d-2",
      prompt: "Composição 3D surrealista de líquido ferromagnético metálico suspenso com iluminação dramática de estúdio",
      style: "Mockup de Estúdio",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1927.jpg",
      alt: "abstract formed by color dissolving in water",
      tag: "Arte 3D",
      colors: ["#052E16", "#15803D", "#4FE895", "#A7F3D0", "#FFFFFF"]
    }
  ],
  "gerador-capas": [
    {
      id: "capa-1",
      prompt: "Capa de e-book inovadora sobre Inteligência Artificial, economia digital e transformação tecnológica em África",
      style: "Capa E-book",
      aspectRatio: "4:3",
      imageSrc: "https://img.b2bpic.net/free-photo/futurism-perspective-digital-nomads-lifestyle_23-2151252481.jpg",
      alt: "Futurism perspective of digital nomads lifestyle",
      tag: "Capa E-book",
      colors: ["#0F172A", "#1E293B", "#38BDF8", "#4FE895", "#F8FAFC"]
    },
    {
      id: "capa-2",
      prompt: "Capa de álbum musical com iluminação neon cyberpunk, tons violeta e tipografia futurista",
      style: "Capa de Álbum",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/bright-lion-studio_23-2150852523.jpg?_wi=2",
      alt: "music album cover cyberpunk neon lighting violet aesthetic futuristic typography",
      tag: "Capa de Álbum",
      colors: ["#2E1065", "#7E22CE", "#C084FC", "#F472B6", "#06B6D4"]
    }
  ],
  "editor-imagem": [
    {
      id: "edit-1",
      prompt: "Upscale 4K Ultra HD com nitidez extrema, correção de iluminação de estúdio e remoção de ruído",
      style: "Upscale 4K & Retoque",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/glamour-female-model-with-short-brown-hair-black-dress-posing-near-light-wall_613910-7036.jpg",
      alt: "Glamour female model with short brown hair in black dress posing near light wall.",
      tag: "Edição 4K",
      colors: ["#18181B", "#27272A", "#A1A1AA", "#F43F5E", "#FFFFFF"]
    },
    {
      id: "edit-2",
      prompt: "Remoção de fundo com recorte cirúrgico de cabelo e substituição por ambiente de estúdio moderno com luz suave",
      style: "Remover Fundo AI",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/half-naked-model-white-trousers-stands-before-white-wall-studio_8353-5480.jpg",
      alt: "Half-naked model in white trousers stands before a white wall in the studio",
      tag: "Edição AI",
      colors: ["#0F172A", "#38BDF8", "#818CF8", "#F472B6", "#FFFFFF"]
    }
  ],
  "gerador-video": [
    {
      id: "vid-1",
      prompt: "Vídeo cinemático em movimento lento de cidade futurista iluminada à noite sob chuva neon 8K",
      style: "Cinemático AI",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/city-night-view_1417-1618.jpg",
      videoSrc: "https://videos.pexels.com/video-files/27985966/12281487_1280_720_30fps.mp4",
      alt: "Animação de vídeo cinemático de cidade futurista",
      tag: "Vídeo AI",
      colors: ["#030712", "#0284C7", "#38BDF8", "#F43F5E", "#A855F7"]
    },
    {
      id: "vid-2",
      prompt: "Animação 3D fluida de partículas de luz em rotação suave e transformação holográfica",
      style: "Animação 3D Loop",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-smooth-elegant-blue-background_1017-46759.jpg",
      videoSrc: "https://videos.pexels.com/video-files/41194931/17644985_1280_720_24fps.mp4#_wi=2",
      alt: "Animação 3D de partículas de luz em loop",
      tag: "Vídeo AI",
      colors: ["#451A03", "#B45309", "#F59E0B", "#FCD34D", "#FFFFFF"]
    }
  ]
};

const SUGGESTIONS: Record<StudioTab, string[]> = {
  "gerador-imagem": [
    "Retrato de astronauta em estilo pintura a óleo cinemática com cores vibrantes",
    "Carro desportivo futurista a percorrer avenida cyberpunk à chuva em Luanda",
    "Ilustração minimalista de arquitetura moderna africana sob luz do pôr do sol"
  ],
  "gerador-logo": [
    "Monograma minimalista com as letras 'P' e 'X' interligadas em gradiente dourado",
    "Logótipo de marca de café gourmet com símbolo folha e grão estilizado",
    "Mascote 3D amigável de robô para agência de automação e tecnologia"
  ],
  "design-publicitario": [
    "Banner para campanha de moda urbana com tipografia audaz e fundo vibrante",
    "Anúncio para redes sociais de agência imobiliária de luxo em Luanda",
    "Cartaz para conferência internacional de inovação e inteligência artificial"
  ],
  "arte-3d": [
    "Mockup 3D de garrafa de perfume em pedestal de mármore preto com luz dramática",
    "Composição geométrica 3D com texturas metálicas, vidro fosco e néon",
    "Escultura abstrata holográfica flutuante em espaço de galeria moderna"
  ],
  "gerador-capas": [
    "Capa de e-book sobre 'O Poder do Marketing Digital em Angola'",
    "Capa de livro de ficção científica com órbita planetária e portais de luz",
    "Design de capa de produto digital para curso online de design 3D"
  ],
  "editor-imagem": [
    "Aumentar resolução para 4K Ultra HD e realçar nitidez dos olhos e pele",
    "Remover fundo mantendo detalhes de transparência e substituir por estúdio",
    "Transformar foto diurna em cena noturna iluminada por luzes de neon"
  ],
  "gerador-video": [
    "Vídeo de 5s com zoom suave em paisagem de dunas de areia ao anoitecer",
    "Animação em loop de logo 3D giratório com reflexos metálicos e brilho",
    "Travelling cinemático por interior de galeria de arte contemporânea"
  ]
};

const PROMPT_MODIFIERS = [
  "+ 8K Ultra HD",
  "+ Octane Render",
  "+ Iluminação de Estúdio",
  "+ Cyberpunk Neon",
  "+ Vetor Minimalista",
  "+ Capa Editorial",
  "+ Fundo Transparente",
  "+ Motion 60fps"
];

const FILTER_PRESETS = [
  { name: "Original", brightness: 100, contrast: 100, saturate: 100, hueRotate: 0, blur: 0 },
  { name: "Vibrante AI", brightness: 110, contrast: 115, saturate: 140, hueRotate: 0, blur: 0 },
  { name: "Preto & Branco", brightness: 105, contrast: 125, saturate: 0, hueRotate: 0, blur: 0 },
  { name: "Cinema Warm", brightness: 100, contrast: 110, saturate: 110, hueRotate: 15, blur: 0 },
  { name: "Cyber Neon", brightness: 115, contrast: 130, saturate: 160, hueRotate: 280, blur: 0 },
  { name: "Suave / Soft", brightness: 105, contrast: 90, saturate: 95, hueRotate: 0, blur: 0.5 },
  { name: "Ultra Sharp 4K", brightness: 105, contrast: 120, saturate: 115, hueRotate: 0, blur: 0 }
];

export default function DesignStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>("gerador-imagem");
  const [prompt, setPrompt] = useState(SUGGESTIONS["gerador-imagem"][0]);
  const [negativePrompt, setNegativePrompt] = useState("desfocado, baixa resolução, ruído, distorções");
  const [selectedStyle, setSelectedStyle] = useState("Fotorrealista");
  const [selectedRatio, setSelectedRatio] = useState("1:1");
  const [selectedRes, setSelectedRes] = useState("4K Ultra");
  const [selectedLighting, setSelectedLighting] = useState("Luz de Estúdio");
  const [exportFormat, setExportFormat] = useState("PNG");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStepIndex, setGenStepIndex] = useState(0);

  const [currentResult, setCurrentResult] = useState<PresetItem>(TOOL_PRESETS["gerador-imagem"][0]);
  const [savedGallery, setSavedGallery] = useState<PresetItem[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(STORAGE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // fallback
      }
    }
    return [
      TOOL_PRESETS["gerador-imagem"][0],
      TOOL_PRESETS["gerador-logo"][0],
      TOOL_PRESETS["design-publicitario"][0]
    ];
  });

  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customImageUpload, setCustomImageUpload] = useState<string | null>(null);

  // Live Canvas View Controls
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showGrid, setShowGrid] = useState(false);
  const [showWatermark, setShowWatermark] = useState(false);

  // Live Image Filter State
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [hueRotate, setHueRotate] = useState(0);
  const [blur, setBlur] = useState(0);
  const [activeFilterName, setActiveFilterName] = useState("Original");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    try {
      localStorage.getItem(STORAGE_KEY);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedGallery));
    } catch {
      // ignore
    }
  }, [savedGallery]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const steps = [
    `A analisar o prompt do utilizador: "${(prompt || "").slice(0, 32)}${(prompt || "").length > 32 ? "..." : ""}"`,
    `A interpretar especificações visuais para ${selectedStyle} (${selectedRatio})...`,
    `A sintetizar ${activeTab === "gerador-logo" ? "logótipo exclusivo" : activeTab === "design-publicitario" ? "cartaz publicitário" : activeTab === "arte-3d" ? "modelo 3D" : activeTab === "gerador-capas" ? "capa personalizada" : "design personalizado"}...`,
    `A aplicar acabamento com iluminação (${selectedLighting}) e qualidade (${selectedRes})...`
  ];

  const generateImageSrcFromPrompt = useCallback((userPrompt: string, style: string, tab: StudioTab, customUpload: string | null): string => {
    if (customUpload && tab === "editor-imagem") {
      return customUpload;
    }
    
    const cleanPrompt = userPrompt
      .replace(/[^\w\s\u00C0-\u024F]/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    const tabKeywordMap: Record<StudioTab, string> = {
      "gerador-imagem": "photo digital art illustration",
      "gerador-logo": "logo symbol vector branding icon design",
      "design-publicitario": "poster banner advertisement graphic design",
      "arte-3d": "3d render 3d graphic artwork octane",
      "gerador-capas": "book cover album cover graphic design",
      "editor-imagem": "4k high quality portrait photo retouch",
      "gerador-video": "cinematic scene video preview"
    };

    const categoryTerm = tabKeywordMap[tab] || "design";
    const searchPhrase = `${cleanPrompt} ${style} ${categoryTerm}`.trim();

    return `https://img.b2bpic.net/free-photo/close-up-person-using-computer-make-use-text-video-with-ai_482257-119684.jpg`;
  }, []);

  const generateColorsFromPrompt = useCallback((userPrompt: string, style: string): string[] => {
    const text = (userPrompt + " " + style).toLowerCase();
    if (text.includes("gold") || text.includes("dourad") || text.includes("café") || text.includes("sol")) {
      return ["#451A03", "#D97706", "#F59E0B", "#FCD34D", "#FFFFFF"];
    }
    if (text.includes("neon") || text.includes("cyber") || text.includes("elétr") || text.includes("luzes")) {
      return ["#0D0221", "#FF007F", "#00F0FF", "#7F00FF", "#38BDF8"];
    }
    if (text.includes("verde") || text.includes("ecolog") || text.includes("solis") || text.includes("renov") || text.includes("florest")) {
      return ["#064E3B", "#10B981", "#34D399", "#06B6D4", "#F8FAFC"];
    }
    if (text.includes("3d") || text.includes("hologr") || text.includes("quântic") || text.includes("esfera")) {
      return ["#030712", "#4FE895", "#06B6D4", "#3B82F6", "#8B5CF6"];
    }
    if (text.includes("azul") || text.includes("tecnolog") || text.includes("smart") || text.includes("banner")) {
      return ["#0F172A", "#3B82F6", "#60A5FA", "#93C5FD", "#F8FAFC"];
    }
    return ["#09090B", "#F59E0B", "#4FE895", "#06B6D4", "#EC4899"];
  }, []);

  const applyFilterPreset = useCallback((preset: typeof FILTER_PRESETS[0]) => {
    setActiveFilterName(preset.name);
    setBrightness(preset.brightness);
    setContrast(preset.contrast);
    setSaturate(preset.saturate);
    setHueRotate(preset.hueRotate);
    setBlur(preset.blur);
  }, []);

  const resetFilters = useCallback(() => {
    applyFilterPreset(FILTER_PRESETS[0]);
    setZoomLevel(100);
    setShowGrid(false);
    setShowWatermark(false);
  }, [applyFilterPreset]);

  const handleTabChange = useCallback((tab: StudioTab) => {
    setActiveTab(tab);
    setPrompt(SUGGESTIONS[tab][0]);
    const presets = TOOL_PRESETS[tab];
    if (presets && presets.length > 0) {
      setCurrentResult(presets[0]);
      setSelectedStyle(presets[0].style);
    }
    resetFilters();
  }, [resetFilters]);

  // Sync with Hash Navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (!hash) return;

      let matchedTab: StudioTab | null = null;
      if (hash.includes("gerador-logo") || hash.includes("logo")) {
        matchedTab = "gerador-logo";
      } else if (hash.includes("design-publicitario") || hash.includes("publicidade")) {
        matchedTab = "design-publicitario";
      } else if (hash.includes("arte-3d") || hash.includes("3d")) {
        matchedTab = "arte-3d";
      } else if (hash.includes("gerador-capas") || hash.includes("capas")) {
        matchedTab = "gerador-capas";
      } else if (hash.includes("editor-imagem") || hash.includes("editor")) {
        matchedTab = "editor-imagem";
      } else if (hash.includes("gerador-video") || hash.includes("video")) {
        matchedTab = "gerador-video";
      } else if (hash.includes("gerador-imagem") || hash.includes("imagem")) {
        matchedTab = "gerador-imagem";
      }

      if (matchedTab) {
        handleTabChange(matchedTab);
      }

      if (hash.includes("pro") || hash.includes("fullscreen")) {
        setIsModalOpen(true);
      }

      if (hash.includes("studio") || matchedTab) {
        const studioEl = document.getElementById("studio");
        if (studioEl) {
          studioEl.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [handleTabChange]);

  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    const enhancements = [
      ", masterclass 8K, iluminação de estúdio volumétrica, texturas ultra-detalhadas, composição cinematográfica perfeccionista",
      ", renderizado em Octane Engine 3D, reflexos realistas de crómio e vidro, profundidade de campo dramática",
      ", vetor minimalista elegante, proporções áureas, acabamento fosco e paleta cromática sofisticada"
    ];
    const picked = enhancements[Math.floor(Math.random() * enhancements.length)];
    setPrompt((prev) => prev.trim() + picked);
    showToast("✨ Prompt aprimorado com inteligência artificial!");
  };

  const appendModifierTag = (tag: string) => {
    if (prompt.includes(tag)) return;
    setPrompt((prev) => (prev.trim() ? `${prev.trim()}, ${tag}` : tag));
    showToast(`🪄 Tag '${tag}' adicionada ao prompt!`);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setCustomImageUpload(dataUrl);
      const customItem: PresetItem = {
        id: `upload-${Date.now()}`,
        prompt: `Imagem carregada pelo utilizador: ${file.name}`,
        style: "Foto Própria",
        aspectRatio: "Personalizado",
        imageSrc: dataUrl,
        alt: file.name,
        tag: "Upload Próprio",
        colors: ["#1E293B", "#38BDF8", "#4FE895", "#F59E0B", "#FFFFFF"]
      };
      setCurrentResult(customItem);
      showToast("📷 Imagem carregada com sucesso no Editor!");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = () => {
    if (isGenerating) return;
    const currentPromptText = prompt.trim() || SUGGESTIONS[activeTab][0];

    setIsGenerating(true);
    setGenStepIndex(0);

    const interval = setInterval(() => {
      setGenStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 450);

    setTimeout(() => {
      setIsGenerating(false);

      const newImageSrc = generateImageSrcFromPrompt(currentPromptText, selectedStyle, activeTab, customImageUpload);
      const generatedColors = generateColorsFromPrompt(currentPromptText, selectedStyle);

      const tabTagMap: Record<StudioTab, string> = {
        "gerador-imagem": "Imagem AI",
        "gerador-logo": selectedStyle.includes("3D") ? "Logótipo 3D" : "Logótipo",
        "design-publicitario": "Publicidade",
        "arte-3d": "Arte 3D",
        "gerador-capas": "Capa",
        "editor-imagem": "Edição AI",
        "gerador-video": "Vídeo AI"
      };

      const newGenItem: PresetItem = {
        id: `gen-${Date.now()}`,
        prompt: currentPromptText,
        style: selectedStyle,
        aspectRatio: selectedRatio,
        resolution: selectedRes,
        imageSrc: newImageSrc,
        videoSrc: activeTab === "gerador-video" ? (currentResult.videoSrc || "https://videos.pexels.com/video-files/27985966/12281487_1280_720_30fps.mp4") : undefined,
        alt: `Design personalizado criado a partir do prompt: ${currentPromptText}`,
        tag: tabTagMap[activeTab] || "Design AI",
        colors: generatedColors
      };

      setCurrentResult(newGenItem);
      showToast("🎉 Design gerado com base na sua descrição textual!");
    }, 1800);
  };

  const handleSaveToGallery = () => {
    if (savedGallery.some((item) => item.id === currentResult.id || (item.prompt === currentResult.prompt && item.imageSrc === currentResult.imageSrc))) {
      showToast("ℹ️ Esta criação já se encontra na sua Galeria Pessoal.");
      return;
    }
    setSavedGallery([currentResult, ...savedGallery]);
    showToast("✓ Ficheiro guardado com sucesso na Galeria!");
  };

  const handleRemoveFromGallery = (id: string) => {
    setSavedGallery(savedGallery.filter((item) => item.id !== id));
    showToast("🗑️ Item removido da Galeria Pessoal.");
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(currentResult.prompt || prompt);
    setCopied(true);
    showToast("📋 Prompt copiado para a área de transferência!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyHexColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    showToast(`🎨 Código de cor ${hex} copiado!`);
  };

  const handleRealDownload = () => {
    if (currentResult.videoSrc && activeTab === "gerador-video") {
      const a = document.createElement("a");
      a.href = currentResult.videoSrc;
      a.download = `pixora-ai-${activeTab}-${Date.now()}.mp4`;
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast("📥 Transferência do vídeo iniciada!");
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = currentResult.imageSrc;
    img.onload = () => {
      const canvas = canvasRef.current || document.createElement("canvas");
      canvas.width = img.naturalWidth || 1024;
      canvas.height = img.naturalHeight || 1024;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg) blur(${blur}px)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        if (showWatermark) {
          ctx.font = "bold 24px monospace";
          ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
          ctx.fillText("PIXORA PRO 8K", canvas.width - 220, canvas.height - 30);
        }

        try {
          const mimeType = exportFormat === "JPG" ? "image/jpeg" : exportFormat === "WEBP" ? "image/webp" : "image/png";
          const dataUrl = canvas.toDataURL(mimeType, 0.95);
          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = `pixora-design-${activeTab}-${Date.now()}.${exportFormat.toLowerCase()}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast(`📥 Ficheiro descarregado em formato ${exportFormat}!`);
        } catch {
          window.open(currentResult.imageSrc, "_blank");
          showToast("📥 A abrir imagem original em nova janela!");
        }
      }
    };
    img.onerror = () => {
      window.open(currentResult.imageSrc, "_blank");
      showToast("📥 A abrir imagem original para download!");
    };
  };

  const getMediaFilterStyle = () => {
    return {
      filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg) blur(${blur}px)`,
      transform: `scale(${zoomLevel / 100})`,
      transformOrigin: "center center"
    };
  };

  const currentColors = currentResult.colors || ["#0F172A", "#38BDF8", "#4FE895", "#F59E0B", "#EC4899"];

  return (
    <section id="studio" aria-label="Estúdio de Criação PIXORA AI" className="relative py-[var(--section-space)] text-foreground">
      <canvas ref={canvasRef} className="hidden" />

      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Header Block matching site aesthetic */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Estúdio de Criação IA Profissional
              </BlurReveal>
              <BlurReveal as="h2" words="Crie imagens, logótipos, anúncios e vídeos em segundos" delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light mt-1" />
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
            >
              <Maximize2 className="size-4" />
              <span>Modo Estúdio Imersivo Pro (Ecrã Inteiro)</span>
            </button>
          </div>

          <BlurReveal as="p" delay={0.15} className="max-w-[38rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Escreva as suas instruções em texto ou carregue as suas próprias fotos para gerar conteúdos visuais de nível profissional. Ferramentas totalmente otimizadas para o mercado angolano e internacional.
          </BlurReveal>

          {/* Tab Navigation Bar (All 7 Tools) */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-6">
            <button
              onClick={() => handleTabChange("gerador-imagem")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-imagem"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <ImageIcon className="size-4" />
              <span>Gerador de Imagens</span>
            </button>

            <button
              onClick={() => handleTabChange("gerador-logo")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-logo"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Palette className="size-4" />
              <span>Criador de Logótipos</span>
            </button>

            <button
              onClick={() => handleTabChange("design-publicitario")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "design-publicitario"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Layout className="size-4" />
              <span>Design Publicitário</span>
            </button>

            <button
              onClick={() => handleTabChange("arte-3d")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "arte-3d"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Box className="size-4" />
              <span>Arte & Renders 3D</span>
            </button>

            <button
              onClick={() => handleTabChange("gerador-capas")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-capas"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <BookOpen className="size-4" />
              <span>Gerador de Capas</span>
            </button>

            <button
              onClick={() => handleTabChange("editor-imagem")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "editor-imagem"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Sliders className="size-4" />
              <span>Editor 4K & Retoque</span>
            </button>

            <button
              onClick={() => handleTabChange("gerador-video")}
              className={cn(
                "flex items-center gap-2 border px-3.5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-video"
                  ? "border-foreground bg-foreground text-background font-medium shadow-md"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Video className="size-4" />
              <span>Gerador de Vídeos</span>
            </button>
          </div>
        </div>

        {/* Toast Notification Floating Banner */}
        {toastMessage && (
          <div className="fixed top-20 right-6 z-50 flex items-center gap-3 border border-foreground bg-background p-4 text-foreground shadow-2xl animate-fade-in font-mono text-[length:var(--text-small)]">
            <CheckCircle2 className="size-4 text-foreground shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Interactive Workstation (2 Column Grid) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column (Left) */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-5 lg:p-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Wand2 className="size-4 text-foreground" />
                  <span>Painel de Comando</span>
                </div>
                <span className="font-mono text-[length:var(--text-label)] border border-border px-2 py-0.5 text-muted-foreground">PIXORA PRO v4.2</span>
              </div>

              {/* Upload Input for Image Editor */}
              {activeTab === "editor-imagem" && (
                <div className="flex flex-col gap-2 border border-dashed border-border p-3.5 bg-background/40">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1.5">
                    <Upload className="size-3.5" />
                    <span>Carregar Imagem Própria para Editar:</span>
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="font-mono text-[length:var(--text-label)] text-muted-foreground file:mr-3 file:border file:border-border file:bg-background file:px-3 file:py-1 file:font-mono file:text-[length:var(--text-label)] file:text-foreground hover:file:bg-foreground hover:file:text-background file:cursor-pointer"
                  />
                  {customImageUpload && (
                    <span className="font-mono text-[length:var(--text-label)] text-foreground">
                      ✓ Imagem personalizada carregada no canvas.
                    </span>
                  )}
                </div>
              )}

              {/* Prompt Text Input */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="prompt-input" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Descreva a sua ideia (Prompt):
                  </label>
                  <button
                    onClick={handleEnhancePrompt}
                    className="flex items-center gap-1 font-mono text-[length:var(--text-label)] text-foreground hover:underline cursor-pointer"
                    title="Adicionar detalhes técnicos e artísticos automaticamente"
                  >
                    <Sparkles className="size-3" />
                    <span>Aprimorar com IA</span>
                  </button>
                </div>
                <textarea
                  id="prompt-input"
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: Fotografia profissional em alta definição de..."
                  className="w-full resize-none border border-border bg-background/80 p-3 font-mono text-[length:var(--text-small)] leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
                />
              </div>

              {/* Modifier Tags Pills */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1">
                  <Sparkle className="size-3" /> Tags Rápidas de Estilo:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROMPT_MODIFIERS.map((mod) => (
                    <button
                      key={mod}
                      onClick={() => appendModifierTag(mod)}
                      className="border border-border bg-background/60 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-muted-foreground hover:border-foreground hover:text-foreground transition-all cursor-pointer"
                    >
                      {mod}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Prompt Suggestions */}
              <div className="flex flex-col gap-2 border-t border-border pt-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Exemplos rápidos:</span>
                <div className="flex flex-col gap-1.5">
                  {SUGGESTIONS[activeTab].map((sug, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPrompt(sug)}
                      className="text-left font-mono text-[length:var(--text-label)] text-muted-foreground transition-colors hover:text-foreground line-clamp-1 cursor-pointer"
                    >
                      • {sug}
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Parameter Controls */}
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                {/* Estilo Visual */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Estilo Visual:</span>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="Fotorrealista">Fotorrealista</option>
                    <option value="Cyberpunk Neon">Cyberpunk Neon</option>
                    <option value="Vetor Minimalista">Vetor Minimalista</option>
                    <option value="Arte 3D">Render 3D</option>
                    <option value="Ilustração Digital">Ilustração Digital</option>
                    <option value="Cinemático AI">Cinemático 8K</option>
                    <option value="Capa Editorial">Capa Editorial</option>
                    <option value="Aquarela">Aquarela Artística</option>
                  </select>
                </div>

                {/* Proporção / Aspect Ratio */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Proporção:</span>
                  <select
                    value={selectedRatio}
                    onChange={(e) => setSelectedRatio(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="1:1">1:1 (Quadrado)</option>
                    <option value="16:9">16:9 (Landscape / TV)</option>
                    <option value="9:16">9:16 (Stories / Reels)</option>
                    <option value="4:3">4:3 (Banner / Capa)</option>
                    <option value="3:2">3:2 (Fotografia)</option>
                    <option value="21:9">21:9 (Ultrawide)</option>
                  </select>
                </div>

                {/* Qualidade / Resolução */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Qualidade:</span>
                  <select
                    value={selectedRes}
                    onChange={(e) => setSelectedRes(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="HD 1080p">HD 1080p</option>
                    <option value="4K Ultra">4K Ultra HD</option>
                    <option value="8K Master">8K Master Render</option>
                  </select>
                </div>

                {/* Iluminação */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Iluminação:</span>
                  <select
                    value={selectedLighting}
                    onChange={(e) => setSelectedLighting(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="Luz de Estúdio">Luz de Estúdio</option>
                    <option value="Neon Cyberpunk">Neon Cyberpunk</option>
                    <option value="Pôr do Sol">Pôr do Sol Dourado</option>
                    <option value="Luz Dramática">Luz Dramática</option>
                    <option value="Luz Natural">Luz Natural Soft</option>
                  </select>
                </div>
              </div>

              {/* Negative Prompt */}
              <div className="flex flex-col gap-1 border-t border-border pt-3">
                <label htmlFor="neg-prompt" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  O que evitar (Prompt Negativo):
                </label>
                <input
                  id="neg-prompt"
                  type="text"
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none"
                />
              </div>
            </div>

            {/* Action Trigger Button */}
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={cn(
                  "btn-primary w-full justify-center transition-all cursor-pointer py-3",
                  isGenerating && "opacity-75 cursor-not-allowed"
                )}
              >
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="size-4 animate-spin text-background" />
                    <span>A sintetizar com IA...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4" />
                    <span>Gerar com PIXORA AI</span>
                  </div>
                )}
              </button>

              <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                <span>Créditos ilimitados de teste</span>
                <span className="text-foreground">Modo Ativo</span>
              </div>
            </div>
          </div>

          {/* Canvas & Result Preview Column (Right) */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-7 lg:p-8">
            <div className="flex flex-col gap-4">
              {/* Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Eye className="size-4 text-foreground" />
                  <span>Resultado & Canvas Interativo</span>
                </div>

                {/* Zoom & Grid Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(50, z - 25))}
                    className="border border-border p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    title="Zoom Out (-25%)"
                  >
                    <ZoomOut className="size-3.5" />
                  </button>
                  <span className="font-mono text-[length:var(--text-label)] text-foreground">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(200, z + 25))}
                    className="border border-border p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    title="Zoom In (+25%)"
                  >
                    <ZoomIn className="size-3.5" />
                  </button>

                  <button
                    onClick={() => setShowGrid((g) => !g)}
                    className={cn(
                      "border p-1 transition-colors cursor-pointer ml-1",
                      showGrid ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                    title="Alternar Grelha de Enquadramento"
                  >
                    <Grid className="size-3.5" />
                  </button>

                  <button
                    onClick={() => setShowWatermark((w) => !w)}
                    className={cn(
                      "border p-1 transition-colors cursor-pointer",
                      showWatermark ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                    title="Marca d'Água PIXORA 8K"
                  >
                    <Layers className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* Canvas Image Container with Filters and Overlays */}
              <div className="relative isolate aspect-[16/10] w-full overflow-hidden border border-border bg-black/50 shadow-inner flex items-center justify-center">
                {/* Rule of Thirds Grid Overlay */}
                {showGrid && (
                  <div className="absolute inset-0 z-20 pointer-events-none border border-foreground/30 grid grid-cols-3 grid-rows-3">
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                    <div className="border border-foreground/20" />
                  </div>
                )}

                {/* Watermark Overlay */}
                {showWatermark && (
                  <div className="absolute top-4 left-4 z-20 pointer-events-none border border-foreground/40 bg-black/70 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-foreground backdrop-blur-md">
                    PIXORA 8K PRO MASTER
                  </div>
                )}

                {isGenerating ? (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center z-10">
                    <div className="relative flex size-16 items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
                      <Sparkles className="size-6 text-foreground animate-pulse" />
                    </div>
                    <p className="mt-4 font-mono text-[length:var(--text-small)] text-foreground animate-pulse">
                      {steps[genStepIndex]}
                    </p>
                    <div className="mt-4 w-48 h-1 overflow-hidden bg-border rounded-full">
                      <div
                        className="h-full bg-foreground transition-all duration-300"
                        style={{ width: `${((genStepIndex + 1) / steps.length) * 100}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="group relative size-full flex items-center justify-center overflow-hidden">
                    {currentResult.videoSrc && activeTab === "gerador-video" ? (
                      <video
                        src={currentResult.videoSrc}
                        poster={currentResult.imageSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        style={getMediaFilterStyle()}
                        className="size-full object-cover transition-all duration-300"
                      />
                    ) : (
                      <Media
                        src={currentResult.imageSrc}
                        alt={currentResult.alt}
                        style={getMediaFilterStyle()}
                        className="size-full object-cover transition-all duration-300"
                      />
                    )}

                    {/* Overlay Prompt */}
                    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 transition-opacity duration-300">
                      <p className="font-mono text-[length:var(--text-label)] text-foreground/90 line-clamp-2">
                        "{currentResult.prompt}"
                      </p>
                    </div>

                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="absolute top-3 right-3 z-10 border border-border bg-black/70 p-2 text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Abrir em Ecrã Inteiro"
                    >
                      <Maximize2 className="size-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Color Palette Extractor Bar */}
              <div className="flex items-center justify-between border border-border bg-background/40 p-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1.5">
                  <Pipette className="size-3.5 text-foreground" />
                  <span>Paleta de Cores Extraída da Arte:</span>
                </span>
                <div className="flex items-center gap-2">
                  {currentColors.map((hex, i) => (
                    <button
                      key={i}
                      onClick={() => handleCopyHexColor(hex)}
                      className="size-6 border border-border transition-transform hover:scale-110 cursor-pointer shadow-sm relative group"
                      style={{ backgroundColor: hex }}
                      title={`Copiar ${hex}`}
                    >
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block border border-border bg-black px-1.5 py-0.5 font-mono text-[10px] text-white whitespace-nowrap z-30">
                        {hex}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Canvas Image Filters Panel */}
              <div className="flex flex-col gap-3 border border-border bg-background/40 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1.5">
                    <SlidersHorizontal className="size-3.5" />
                    <span>Filtros & Ajustes de Cor ao Vivo:</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[length:var(--text-label)] text-foreground">Filtro: {activeFilterName}</span>
                    <button
                      onClick={resetFilters}
                      className="font-mono text-[length:var(--text-label)] text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
                      title="Resetar Ajustes"
                    >
                      <RotateCcw className="size-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Preset Filters Buttons */}
                <div className="flex flex-wrap gap-1.5">
                  {FILTER_PRESETS.map((fp) => (
                    <button
                      key={fp.name}
                      onClick={() => applyFilterPreset(fp)}
                      className={cn(
                        "border px-2.5 py-1 font-mono text-[length:var(--text-label)] transition-all cursor-pointer",
                        activeFilterName === fp.name
                          ? "border-foreground bg-foreground text-background font-medium"
                          : "border-border bg-background/70 text-muted-foreground hover:border-foreground/40"
                      )}
                    >
                      {fp.name}
                    </button>
                  ))}
                </div>

                {/* Fine Control Sliders */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 border-t border-border">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                      <span className="flex items-center gap-1"><Sun className="size-3" /> Brilho</span>
                      <span>{brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={brightness}
                      onChange={(e) => { setBrightness(Number(e.target.value)); setActiveFilterName("Personalizado"); }}
                      className="w-full accent-foreground cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                      <span className="flex items-center gap-1"><Contrast className="size-3" /> Contraste</span>
                      <span>{contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={contrast}
                      onChange={(e) => { setContrast(Number(e.target.value)); setActiveFilterName("Personalizado"); }}
                      className="w-full accent-foreground cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                      <span className="flex items-center gap-1"><Sliders className="size-3" /> Saturação</span>
                      <span>{saturate}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={saturate}
                      onChange={(e) => { setSaturate(Number(e.target.value)); setActiveFilterName("Personalizado"); }}
                      className="w-full accent-foreground cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                      <span className="flex items-center gap-1"><Palette className="size-3" /> Matiz</span>
                      <span>{hueRotate}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={hueRotate}
                      onChange={(e) => { setHueRotate(Number(e.target.value)); setActiveFilterName("Personalizado"); }}
                      className="w-full accent-foreground cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Toolbar & Export Options */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleSaveToGallery}
                    className="flex items-center gap-1.5 border border-border bg-background/70 px-3 py-1.5 font-mono text-[length:var(--text-label)] text-foreground hover:border-foreground transition-colors cursor-pointer"
                  >
                    <Bookmark className="size-3.5" />
                    <span>Guardar na Galeria</span>
                  </button>

                  <button
                    onClick={handleCopyPrompt}
                    className="flex items-center gap-1.5 border border-border bg-background/70 px-3 py-1.5 font-mono text-[length:var(--text-label)] text-foreground hover:border-foreground transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="size-3.5 text-foreground" /> : <Copy className="size-3.5" />}
                    <span>{copied ? "Copiado!" : "Copiar Prompt"}</span>
                  </button>
                </div>

                {/* Export Format Selector & Download Trigger */}
                <div className="flex items-center gap-2">
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="border border-border bg-background px-2 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="PNG">PNG (Alta Resolução)</option>
                    <option value="JPG">JPG (Compacto)</option>
                    <option value="WEBP">WEBP (Web Otimizado)</option>
                    <option value="SVG">SVG (Estrutura Vetorial)</option>
                  </select>

                  <button
                    onClick={handleRealDownload}
                    className="btn-primary flex items-center gap-2 py-1.5 text-[length:var(--text-label)] cursor-pointer"
                  >
                    <Download className="size-3.5" />
                    <span>Exportar Ficheiro</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Personal Gallery Section with Persistence */}
        {savedGallery.length > 0 && (
          <div className="kit-card p-[1.375rem] lg:p-8">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <Bookmark className="size-4 text-foreground" />
                <span>Minha Galeria Pessoal de Criações ({savedGallery.length})</span>
              </div>
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Sessão Guardada</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {savedGallery.map((item) => (
                <div key={item.id} className="border border-border bg-background/50 flex flex-col gap-2 p-3 group">
                  <div className="relative aspect-square overflow-hidden bg-black/50">
                    <Media src={item.imageSrc} alt={item.alt} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 border border-border bg-black/80 px-2 py-0.5 font-mono text-[length:var(--text-label)] text-foreground">
                      {item.tag}
                    </span>
                    <button
                      onClick={() => handleRemoveFromGallery(item.id)}
                      className="absolute top-2 right-2 border border-border bg-black/80 p-1.5 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Remover da Galeria"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground line-clamp-2 mt-1">
                    "{item.prompt}"
                  </p>
                  <div className="flex items-center justify-between border-t border-border pt-2 mt-auto">
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{item.style}</span>
                    <button
                      onClick={() => {
                        setCurrentResult(item);
                        setPrompt(item.prompt);
                        window.scrollTo({ top: document.getElementById("studio")?.offsetTop || 0, behavior: "smooth" });
                      }}
                      className="btn-link text-[length:var(--text-label)] cursor-pointer"
                    >
                      Carregar no Estúdio
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Studio Workspace Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground overflow-hidden animate-fade-in">
          {/* Modal Header Bar */}
          <div className="flex items-center justify-between border-b border-border bg-background/90 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <Zap className="size-5 text-foreground" />
              <span className="font-mono text-[length:var(--text-body)] font-medium">PIXORA AI — Estúdio Profissional Imersivo</span>
              <span className="border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[length:var(--text-label)] text-muted-foreground">
                Modo Ecrã Inteiro
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleRealDownload}
                className="btn-primary flex items-center gap-2 py-1.5 text-[length:var(--text-small)]"
              >
                <Download className="size-4" />
                <span>Exportar {exportFormat}</span>
              </button>

              <button
                onClick={() => setIsModalOpen(false)}
                className="border border-border p-2 text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                title="Fechar Modo Ecrã Inteiro (Esc)"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Modal Body: 3 Drawer Layout */}
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-hidden">
            {/* Left Control Drawer */}
            <div className="lg:col-span-4 border-r border-border p-6 overflow-y-auto flex flex-col gap-6 bg-background/50">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Ferramenta Selecionada:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleTabChange("gerador-imagem")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-imagem" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Imagens AI
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-logo")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-logo" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Logótipos
                  </button>
                  <button
                    onClick={() => handleTabChange("design-publicitario")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "design-publicitario" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Publicidade
                  </button>
                  <button
                    onClick={() => handleTabChange("arte-3d")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "arte-3d" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Renders 3D
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-capas")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-capas" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Capas E-book
                  </button>
                  <button
                    onClick={() => handleTabChange("editor-imagem")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "editor-imagem" ? "border-foreground bg-foreground text-background" : "border-border"
                    )}
                  >
                    Editor 4K
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-video")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-video" ? "border-foreground bg-foreground text-background" : "border-border col-span-2"
                    )}
                  >
                    Vídeos AI
                  </button>
                </div>
              </div>

              {/* Textarea */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                  Prompt de Criação:
                </label>
                <textarea
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full border border-border bg-background p-3 font-mono text-[length:var(--text-small)] text-foreground focus:outline-none"
                />
              </div>

              {/* Options */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Estilo:</span>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="border border-border bg-background p-2 font-mono text-[length:var(--text-label)]"
                  >
                    <option value="Fotorrealista">Fotorrealista</option>
                    <option value="Cyberpunk Neon">Cyberpunk Neon</option>
                    <option value="Vetor Minimalista">Vetor Minimalista</option>
                    <option value="Arte 3D">Arte 3D</option>
                    <option value="Cinemático AI">Cinemático AI</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Proporção:</span>
                  <select
                    value={selectedRatio}
                    onChange={(e) => setSelectedRatio(e.target.value)}
                    className="border border-border bg-background p-2 font-mono text-[length:var(--text-label)]"
                  >
                    <option value="1:1">1:1</option>
                    <option value="16:9">16:9</option>
                    <option value="9:16">9:16</option>
                    <option value="4:3">4:3</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="btn-primary w-full justify-center py-3 mt-auto cursor-pointer"
              >
                {isGenerating ? "A sintetizar..." : "Sintetizar com PIXORA AI"}
              </button>
            </div>

            {/* Center Canvas */}
            <div className="lg:col-span-8 p-6 flex flex-col justify-between items-center bg-black/40 overflow-hidden">
              <div className="relative isolate flex-1 w-full max-w-4xl flex items-center justify-center overflow-hidden border border-border">
                {isGenerating ? (
                  <div className="flex flex-col items-center gap-4">
                    <RefreshCw className="size-8 text-foreground animate-spin" />
                    <span className="font-mono text-[length:var(--text-small)]">{steps[genStepIndex]}</span>
                  </div>
                ) : (
                  <Media
                    src={currentResult.imageSrc}
                    alt={currentResult.alt}
                    style={getMediaFilterStyle()}
                    className="max-h-[75vh] w-full object-contain"
                  />
                )}
              </div>

              <div className="flex items-center gap-4 border-t border-border pt-4 w-full max-w-4xl justify-between">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                  Prompt: "{currentResult.prompt}"
                </span>
                <div className="flex items-center gap-2">
                  <button onClick={handleSaveToGallery} className="btn-secondary py-1 text-[length:var(--text-label)]">
                    Guardar
                  </button>
                  <button onClick={() => setIsModalOpen(false)} className="btn-primary py-1 text-[length:var(--text-label)]">
                    Concluído
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
