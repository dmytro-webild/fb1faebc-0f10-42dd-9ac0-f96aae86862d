import { useState, useEffect, useRef, useCallback, type ChangeEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import CyberpunkBackground from "@/components/effects/CyberpunkBackground";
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
  Sparkle,
  Globe,
  Gauge,
  FlipHorizontal,
  Shuffle,
  ShieldCheck,
  Command,
  History,
  Cpu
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
  negativePrompt?: string;
  style: string;
  aspectRatio: string;
  resolution?: string;
  lighting?: string;
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  tag: string;
  colors?: string[];
  renderTime?: string;
  cfgScale?: number;
  seed?: number;
  timestamp?: string;
}

const STORAGE_KEY = "pixora_ai_studio_gallery_v2";

const TOOL_PRESETS: Record<StudioTab, PresetItem[]> = {
  "gerador-imagem": [
    {
      id: "img-1",
      prompt: "Fotografia hyper-realista de um leão majestoso banhado em luzes neon futuristas na savana à noite, 8K Ultra HD",
      negativePrompt: "desfocado, baixa resolução, ruído, distorções",
      style: "Fotorrealista",
      aspectRatio: "1:1",
      resolution: "8K Master",
      lighting: "Neon Cyberpunk",
      imageSrc: "https://img.b2bpic.net/free-photo/neon-hologram-tiger_23-2151558685.jpg",
      alt: "Neon hologram of tiger in dark hyper-realistic studio",
      tag: "Imagem 8K",
      colors: ["#050B14", "#4FE895", "#38BDF8", "#F43F5E", "#A855F7"],
      renderTime: "0.38s",
      cfgScale: 7.5,
      seed: 8492041
    },
    {
      id: "img-2",
      prompt: "Paisagem surrealista de ilhas flutuantes com vegetação luminosa, rios de cristal e arquitetura quântica",
      negativePrompt: "pouco detalhe, desfocado, marca d'água",
      style: "Cyberpunk Neon",
      aspectRatio: "16:9",
      resolution: "4K Ultra",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/view-rock-formations-with-nature-landscape_23-2151723190.jpg",
      alt: "View of rock formations with nature landscape and glowing crystals",
      tag: "Imagem AI",
      colors: ["#020617", "#38BDF8", "#818CF8", "#C084FC", "#F472B6"],
      renderTime: "0.42s",
      cfgScale: 8.0,
      seed: 1948201
    },
    {
      id: "img-3",
      prompt: "Retrato cinemático de modelo elegante com maquilhagem dourada e iluminação de estúdio profissional 85mm",
      negativePrompt: "distorções faciais, iluminação fraca",
      style: "Estúdio de Moda",
      aspectRatio: "4:3",
      resolution: "8K Master",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-posing-with-gold-body-painting_23-2150466346.jpg",
      alt: "Side view woman posing with gold body painting in luxury setup",
      tag: "Moda & Estúdio",
      colors: ["#09090B", "#F59E0B", "#4FE895", "#06B6D4", "#EC4899"],
      renderTime: "0.35s",
      cfgScale: 7.0,
      seed: 7392019
    }
  ],
  "gerador-logo": [
    {
      id: "logo-1",
      prompt: "Logótipo minimalista e geométrico para startup de energia renovável 'Solis Energy', linhas limpas em verde e ciano",
      negativePrompt: "muitos detalhes, texto ilegível, sombras sujas",
      style: "Vetor Minimalista",
      aspectRatio: "1:1",
      resolution: "4K Ultra",
      lighting: "Luz Natural",
      imageSrc: "https://img.b2bpic.net/free-vector/ecology-concept-paper-style_23-2148427432.jpg",
      alt: "Ecology concept logo design in modern paper style",
      tag: "Logótipo Vetor",
      colors: ["#064E3B", "#10B981", "#34D399", "#06B6D4", "#F8FAFC"],
      renderTime: "0.29s",
      cfgScale: 9.0,
      seed: 5820193
    },
    {
      id: "logo-2",
      prompt: "Emblema 3D futurista para estúdio de inovação tecnológica com acabamento em crómio, titânio e vidro fosco",
      negativePrompt: "textura fosca simples, baixa qualidade",
      style: "Emblema 3D",
      aspectRatio: "1:1",
      resolution: "8K Master",
      lighting: "Neon Cyberpunk",
      imageSrc: "https://img.b2bpic.net/free-psd/sale-object-3d-render-isolated-illustration_47987-27692.jpg",
      alt: "Sale Object 3d Render Isolated Illustration premium chrome emblem",
      tag: "Logótipo 3D",
      colors: ["#0F172A", "#64748B", "#94A3B8", "#E2E8F0", "#38BDF8"],
      renderTime: "0.44s",
      cfgScale: 8.5,
      seed: 3910294
    },
    {
      id: "logo-3",
      prompt: "Símbolo vetorial premium para marca de café gourmet com grão de café estilizado e folha dourada",
      negativePrompt: "desenho infantil, linhas grossas",
      style: "Monograma Elegante",
      aspectRatio: "1:1",
      resolution: "4K Ultra",
      lighting: "Pôr do Sol",
      imageSrc: "https://img.b2bpic.net/free-vector/gold-frame-wedding-monogram-logo-templates-collection_384344-1907.jpg",
      alt: "Gold frame monogram logo template high end vector",
      tag: "Monograma",
      colors: ["#451A03", "#D97706", "#F59E0B", "#FCD34D", "#FFFFFF"],
      renderTime: "0.31s",
      cfgScale: 8.0,
      seed: 4920194
    }
  ],
  "design-publicitario": [
    {
      id: "pub-1",
      prompt: "Cartaz publicitário de grande impacto para festival de música com tipografia audaz e efeito de luz neon",
      negativePrompt: "poluição visual, texto cortado",
      style: "Cartaz de Evento",
      aspectRatio: "9:16",
      resolution: "8K Master",
      lighting: "Neon Cyberpunk",
      imageSrc: "https://img.b2bpic.net/free-psd/y2k-fest-poster_23-2152006888.jpg",
      alt: "Y2k fest poster bold typography event banner",
      tag: "Publicidade Eventos",
      colors: ["#0D0221", "#FF007F", "#00F0FF", "#7F00FF", "#FFFFFF"],
      renderTime: "0.48s",
      cfgScale: 7.5,
      seed: 9204918
    },
    {
      id: "pub-2",
      prompt: "Banner promocional de e-commerce para lançamento de smartphone dobrável premium com profundidade 3D",
      negativePrompt: "reflexo excessivo, fundo confuso",
      style: "Banner E-commerce",
      aspectRatio: "16:9",
      resolution: "4K Ultra",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/bright-lion-studio_23-2150852523.jpg?_wi=1",
      alt: "Ecommerce banner advertisement premium foldable smartphone product mockup 3d",
      tag: "Banner 3D",
      colors: ["#0F172A", "#3B82F6", "#60A5FA", "#93C5FD", "#F8FAFC"],
      renderTime: "0.40s",
      cfgScale: 8.0,
      seed: 1093847
    },
    {
      id: "pub-3",
      prompt: "Anúncio para redes sociais de agência imobiliária de luxo apresentando vila moderna em ilha tropical",
      negativePrompt: "arquitetura antiga, cores baças",
      style: "Anúncio Social Media",
      aspectRatio: "1:1",
      resolution: "4K Ultra",
      lighting: "Pôr do Sol",
      imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694053.jpg",
      alt: "Luxurious villa with modern architectural design advertisement",
      tag: "Imobiliária Luxo",
      colors: ["#0C4A6E", "#0284C7", "#38BDF8", "#F59E0B", "#FFFFFF"],
      renderTime: "0.36s",
      cfgScale: 7.0,
      seed: 6729104
    }
  ],
  "arte-3d": [
    {
      id: "3d-1",
      prompt: "Render 3D de esfera holográfica com reflexos quânticos e partículas cintilantes em ambiente de laboratório escuro",
      negativePrompt: "texturas lisas sem detalhe, ruído digital",
      style: "Arte Tridimensional",
      aspectRatio: "1:1",
      resolution: "8K Master",
      lighting: "Luz Dramática",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-background-with-light-purple-blue-sphere_23-2148235897.jpg",
      alt: "Abstract background with light purple and blue holographic 3D sphere",
      tag: "Arte 3D Render",
      colors: ["#030712", "#4FE895", "#06B6D4", "#3B82F6", "#8B5CF6"],
      renderTime: "0.52s",
      cfgScale: 8.5,
      seed: 9812034
    },
    {
      id: "3d-2",
      prompt: "Composição 3D surrealista de líquido ferromagnético metálico suspenso com iluminação dramática de estúdio",
      negativePrompt: "iluminação baça, reflexo fosco",
      style: "Mockup de Estúdio",
      aspectRatio: "16:9",
      resolution: "8K Master",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1927.jpg",
      alt: "Abstract formed by color dissolving in water futuristic liquid sculpture 3D",
      tag: "Escultura 3D",
      colors: ["#052E16", "#15803D", "#4FE895", "#A7F3D0", "#FFFFFF"],
      renderTime: "0.49s",
      cfgScale: 8.0,
      seed: 2840192
    }
  ],
  "gerador-capas": [
    {
      id: "capa-1",
      prompt: "Capa de e-book inovadora sobre Inteligência Artificial, economia digital e transformação tecnológica global",
      negativePrompt: "estilo ultrapassado, texto desfocado",
      style: "Capa E-book",
      aspectRatio: "4:3",
      resolution: "4K Ultra",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/futurism-perspective-digital-nomads-lifestyle_23-2151252481.jpg",
      alt: "Futurism perspective of digital nomads lifestyle e-book cover design",
      tag: "Capa E-Book",
      colors: ["#0F172A", "#1E293B", "#38BDF8", "#4FE895", "#F8FAFC"],
      renderTime: "0.33s",
      cfgScale: 7.5,
      seed: 4810293
    },
    {
      id: "capa-2",
      prompt: "Capa de álbum musical com iluminação neon cyberpunk, tons violeta e tipografia futurista",
      negativePrompt: "imagem pixelizada, cores desbotadas",
      style: "Capa de Álbum",
      aspectRatio: "1:1",
      resolution: "8K Master",
      lighting: "Neon Cyberpunk",
      imageSrc: "https://img.b2bpic.net/free-photo/bright-lion-studio_23-2150852523.jpg?_wi=2",
      alt: "Music album cover cyberpunk neon lighting violet aesthetic futuristic typography",
      tag: "Capa de Álbum",
      colors: ["#2E1065", "#7E22CE", "#C084FC", "#F472B6", "#06B6D4"],
      renderTime: "0.41s",
      cfgScale: 8.0,
      seed: 8392019
    }
  ],
  "editor-imagem": [
    {
      id: "edit-1",
      prompt: "Upscale 4K Ultra HD com nitidez extrema, correção de iluminação de estúdio e remoção de ruído",
      negativePrompt: "ruído, bordas suaves",
      style: "Upscale 4K & Retoque",
      aspectRatio: "16:9",
      resolution: "8K Master",
      lighting: "Luz de Estúdio",
      imageSrc: "https://img.b2bpic.net/free-photo/glamour-female-model-with-short-brown-hair-black-dress-posing-near-light-wall_613910-7036.jpg",
      alt: "Glamour female model with short brown hair in black dress posing near light wall upscale 4K edit",
      tag: "Edição 4K",
      colors: ["#18181B", "#27272A", "#A1A1AA", "#F43F5E", "#FFFFFF"],
      renderTime: "0.27s",
      cfgScale: 6.5,
      seed: 1940294
    },
    {
      id: "edit-2",
      prompt: "Remoção de fundo com recorte cirúrgico de cabelo e substituição por ambiente de estúdio moderno com luz suave",
      negativePrompt: "recorte imperfeito, resíduos de fundo",
      style: "Remover Fundo AI",
      aspectRatio: "1:1",
      resolution: "4K Ultra",
      lighting: "Luz Natural",
      imageSrc: "https://img.b2bpic.net/free-photo/half-naked-model-white-trousers-stands-before-white-wall-studio_8353-5480.jpg",
      alt: "Half-naked model in white trousers stands before a white wall in studio transparent background cut",
      tag: "Recorte AI",
      colors: ["#0F172A", "#38BDF8", "#818CF8", "#F472B6", "#FFFFFF"],
      renderTime: "0.30s",
      cfgScale: 7.0,
      seed: 5019283
    }
  ],
  "gerador-video": [
    {
      id: "vid-1",
      prompt: "Vídeo cinemático em movimento lento de cidade futurista iluminada à noite sob chuva neon 8K",
      negativePrompt: "flicker, baixa taxa de quadros, borrão",
      style: "Cinemático AI",
      aspectRatio: "16:9",
      resolution: "8K Master",
      lighting: "Neon Cyberpunk",
      imageSrc: "https://img.b2bpic.net/free-photo/city-night-view_1417-1618.jpg",
      videoSrc: "https://videos.pexels.com/video-files/27985966/12281487_1280_720_30fps.mp4",
      alt: "Animação de vídeo cinemático de cidade futurista 60fps",
      tag: "Vídeo AI MP4",
      colors: ["#030712", "#0284C7", "#38BDF8", "#F43F5E", "#A855F7"],
      renderTime: "1.42s",
      cfgScale: 8.5,
      seed: 9482019
    },
    {
      id: "vid-2",
      prompt: "Animação 3D fluida de partículas de luz em rotação suave e transformação holográfica",
      negativePrompt: "saltos na animação, artefactos",
      style: "Animação 3D Loop",
      aspectRatio: "1:1",
      resolution: "4K Ultra",
      lighting: "Luz Dramática",
      imageSrc: "https://img.b2bpic.net/free-photo/abstract-smooth-elegant-blue-background_1017-46759.jpg",
      videoSrc: "https://videos.pexels.com/video-files/41194931/17644985_1280_720_24fps.mp4#_wi=2",
      alt: "Animação 3D de partículas de luz em loop 4K",
      tag: "Vídeo Loop 3D",
      colors: ["#451A03", "#B45309", "#F59E0B", "#FCD34D", "#FFFFFF"],
      renderTime: "1.18s",
      cfgScale: 8.0,
      seed: 7392018
    }
  ]
};

const SUGGESTIONS: Record<StudioTab, string[]> = {
  "gerador-imagem": [
    "Retrato de astronauta em estilo pintura a óleo cinemática com iluminação de estúdio 8K",
    "Carro desportivo futurista a percorrer avenida cyberpunk à chuva sob luzes neon",
    "Ilustração minimalista de arquitetura moderna sob luz do pôr do sol em resolução 4K"
  ],
  "gerador-logo": [
    "Monograma minimalista com as letras 'P' e 'X' interligadas em gradiente dourado e ciano",
    "Logótipo de marca de café gourmet com símbolo folha e grão estilizado em vetor",
    "Mascote 3D amigável de robô para agência de automação e tecnologia com acabamento cromado"
  ],
  "design-publicitario": [
    "Banner para campanha de moda urbana com tipografia audaz e fundo vibrante em 8K",
    "Anúncio para redes sociais de agência imobiliária de luxo com mansão futurista",
    "Cartaz para conferência internacional de inovação e inteligência artificial"
  ],
  "arte-3d": [
    "Mockup 3D de garrafa de perfume em pedestal de mármore preto com luz dramática",
    "Composição geométrica 3D com texturas metálicas, vidro fosco e néon holográfico",
    "Escultura abstrata holográfica flutuante em espaço de galeria moderna em Octane Engine"
  ],
  "gerador-capas": [
    "Capa de e-book sobre 'O Poder do Marketing Digital Global e Inteligência Artificial'",
    "Capa de livro de ficção científica com órbita planetária e portais de luz azul",
    "Design de capa de produto digital para curso online de design 3D e renderização"
  ],
  "editor-imagem": [
    "Aumentar resolução para 4K Ultra HD e realçar nitidez dos olhos e pele com retoque AI",
    "Remover fundo mantendo detalhes de transparência e substituir por estúdio com softbox",
    "Transformar foto diurna em cena noturna iluminada por luzes de neon e reflexos na água"
  ],
  "gerador-video": [
    "Vídeo de 5s com zoom suave em paisagem de dunas de areia ao anoitecer em 60fps",
    "Animação em loop de logo 3D giratório com reflexos metálicos e brilho holográfico",
    "Travelling cinemático por interior de galeria de arte contemporânea com iluminação suave"
  ]
};

const PROMPT_TAG_CATEGORIES = [
  {
    category: "Estilo Artístico",
    tags: ["+ 8K Ultra HD", "+ Octane Render 3D", "+ Cyberpunk Neon", "+ Vetor Minimalista", "+ Fotorrealismo 85mm", "+ Capa Editorial"]
  },
  {
    category: "Iluminação",
    tags: ["+ Luz de Estúdio", "+ Softbox Volumétrica", "+ Pôr do Sol Dourado", "+ Neon RGB", "+ Luz Dramática", "+ Raio-X Holográfico"]
  },
  {
    category: "Detalhes & Textura",
    tags: ["+ Textura Mármore", "+ Vidro Fosco", "+ Folha Dourada", "+ Crómio Líquido", "+ Fundo Transparente", "+ Motion 60fps"]
  }
];

const FILTER_PRESETS = [
  { name: "Original", brightness: 100, contrast: 100, saturate: 100, hueRotate: 0, blur: 0, sepia: 0 },
  { name: "Vibrante AI", brightness: 110, contrast: 115, saturate: 140, hueRotate: 0, blur: 0, sepia: 0 },
  { name: "Preto & Branco", brightness: 105, contrast: 130, saturate: 0, hueRotate: 0, blur: 0, sepia: 0 },
  { name: "Cinema Gold", brightness: 100, contrast: 110, saturate: 115, hueRotate: 15, blur: 0, sepia: 20 },
  { name: "Cyber Neon", brightness: 115, contrast: 130, saturate: 165, hueRotate: 280, blur: 0, sepia: 0 },
  { name: "Retro Vintage", brightness: 105, contrast: 95, saturate: 110, hueRotate: 340, blur: 0, sepia: 40 },
  { name: "Ultra Sharp 4K", brightness: 105, contrast: 125, saturate: 110, hueRotate: 0, blur: 0, sepia: 0 },
  { name: "Soft Studio Glow", brightness: 108, contrast: 92, saturate: 95, hueRotate: 0, blur: 0.4, sepia: 5 }
];

export default function DesignStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>("gerador-imagem");
  const [prompt, setPrompt] = useState(SUGGESTIONS["gerador-imagem"][0]);
  const [negativePrompt, setNegativePrompt] = useState("desfocado, baixa resolução, ruído, distorções, marca d'água");
  const [selectedStyle, setSelectedStyle] = useState("Fotorrealista");
  const [selectedRatio, setSelectedRatio] = useState("1:1");
  const [selectedRes, setSelectedRes] = useState("8K Master");
  const [selectedLighting, setSelectedLighting] = useState("Luz de Estúdio");
  const [exportFormat, setExportFormat] = useState("PNG");
  const [exportDpi, setExportDpi] = useState("300 DPI (Impressão)");

  // Advanced Engine Controls
  const [cfgScale, setCfgScale] = useState(7.5);
  const [samplerSteps, setSamplerSteps] = useState(50);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 9000000) + 1000000);
  const [isSeedRandom, setIsSeedRandom] = useState(true);

  // Global Server Mesh Status
  const [selectedRegion, setSelectedRegion] = useState("Global Mesh (Automático)");
  const [serverLatency, setServerLatency] = useState("14ms");

  const [isGenerating, setIsGenerating] = useState(false);
  const [genStepIndex, setGenStepIndex] = useState(0);

  const [currentResult, setCurrentResult] = useState<PresetItem>(TOOL_PRESETS["gerador-imagem"][0]);
  
  // History and Saved Gallery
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

  const [generationHistory, setGenerationHistory] = useState<PresetItem[]>([
    TOOL_PRESETS["gerador-imagem"][0],
    TOOL_PRESETS["gerador-logo"][0],
    TOOL_PRESETS["design-publicitario"][0],
    TOOL_PRESETS["arte-3d"][0]
  ]);

  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [customImageUpload, setCustomImageUpload] = useState<string | null>(null);

  // Live Canvas View Controls
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showGrid, setShowGrid] = useState(false);
  const [showWatermark, setShowWatermark] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // Live Image Filter State
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [hueRotate, setHueRotate] = useState(0);
  const [blur, setBlur] = useState(0);
  const [sepia, setSepia] = useState(0);
  const [activeFilterName, setActiveFilterName] = useState("Original");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    try {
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
    `A interpretar prompt de utilizador: "${(prompt || "").slice(0, 36)}${(prompt || "").length > 36 ? "..." : ""}"`,
    `A otimizar parâmetros no servidor neural [${selectedRegion}] (${selectedRes})...`,
    `A sintetizar ${activeTab === "gerador-logo" ? "emblema vetorial 3D" : activeTab === "design-publicitario" ? "arte publicitária" : activeTab === "arte-3d" ? "modelo holográfico 3D" : activeTab === "gerador-capas" ? "capa de alta definição" : activeTab === "gerador-video" ? "clip cinemático MP4" : "imagem 8K Master"}...`,
    `A aplicar acabamento com iluminação (${selectedLighting}) e pós-processamento (${samplerSteps} steps, CFG ${cfgScale})...`
  ];

  const generateImageSrcFromPrompt = useCallback((_userPrompt: string, _style: string, tab: StudioTab, customUpload: string | null): string => {
    if (customUpload && tab === "editor-imagem") {
      return customUpload;
    }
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
    if (text.includes("verde") || text.includes("ecolog") || text.includes("solis") || text.includes("renov")) {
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
    setSepia(preset.sepia || 0);
  }, []);

  const resetFilters = useCallback(() => {
    applyFilterPreset(FILTER_PRESETS[0]);
    setZoomLevel(100);
    setShowGrid(false);
    setShowWatermark(false);
    setIsFlipped(false);
  }, [applyFilterPreset]);

  const handleTabChange = useCallback((tab: StudioTab) => {
    setActiveTab(tab);
    setPrompt(SUGGESTIONS[tab][0]);
    const presets = TOOL_PRESETS[tab];
    if (presets && presets.length > 0) {
      setCurrentResult(presets[0]);
      setSelectedStyle(presets[0].style);
      if (presets[0].negativePrompt) setNegativePrompt(presets[0].negativePrompt);
    }
    resetFilters();
  }, [resetFilters]);

  const handleGenerate = useCallback(() => {
    if (isGenerating) return;
    const currentPromptText = prompt.trim() || SUGGESTIONS[activeTab][0];
    const nextSeed = isSeedRandom ? Math.floor(Math.random() * 9000000) + 1000000 : seed;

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
    }, 420);

    setTimeout(() => {
      setIsGenerating(false);

      const newImageSrc = generateImageSrcFromPrompt(currentPromptText, selectedStyle, activeTab, customImageUpload);
      const generatedColors = generateColorsFromPrompt(currentPromptText, selectedStyle);

      const tabTagMap: Record<StudioTab, string> = {
        "gerador-imagem": "Imagem 8K",
        "gerador-logo": selectedStyle.includes("3D") ? "Logótipo 3D" : "Logótipo Vetor",
        "design-publicitario": "Publicidade",
        "arte-3d": "Arte 3D",
        "gerador-capas": "Capa",
        "editor-imagem": "Edição AI",
        "gerador-video": "Vídeo MP4"
      };

      const newGenItem: PresetItem = {
        id: `gen-${Date.now()}`,
        prompt: currentPromptText,
        negativePrompt,
        style: selectedStyle,
        aspectRatio: selectedRatio,
        resolution: selectedRes,
        lighting: selectedLighting,
        imageSrc: newImageSrc,
        videoSrc: activeTab === "gerador-video" ? (currentResult.videoSrc || "https://videos.pexels.com/video-files/27985966/12281487_1280_720_30fps.mp4") : undefined,
        alt: `Design personalizado gerado por PIXORA AI: ${currentPromptText}`,
        tag: tabTagMap[activeTab] || "Design AI",
        colors: generatedColors,
        renderTime: activeTab === "gerador-video" ? "1.24s" : "0.36s",
        cfgScale,
        seed: nextSeed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setCurrentResult(newGenItem);
      setGenerationHistory((prev) => [newGenItem, ...prev.slice(0, 15)]);
      showToast("🎉 Novo design sintetizado em alta performance!");
    }, 1700);
  }, [isGenerating, prompt, activeTab, isSeedRandom, seed, steps.length, generateImageSrcFromPrompt, selectedStyle, customImageUpload, generateColorsFromPrompt, negativePrompt, selectedRatio, selectedRes, selectedLighting, currentResult.videoSrc, cfgScale, showToast]);

  // Sync with Hash Navigation & Hotkeys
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

  // Global Keyboard Shortcuts (Ctrl+Enter to generate, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleGenerate();
      } else if (e.key === "Escape") {
        if (isModalOpen) setIsModalOpen(false);
        if (isShortcutsOpen) setIsShortcutsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleGenerate, isModalOpen, isShortcutsOpen]);

  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    const enhancements = [
      ", masterclass 8K, iluminação de estúdio volumétrica, texturas ultra-detalhadas, composição cinematográfica perfeccionista",
      ", renderizado em Octane Engine 3D, reflexos realistas de crómio e vidro, profundidade de campo dramática 85mm",
      ", vetor minimalista elegante, proporções áureas, acabamento fosco e paleta cromática de alto impacto"
    ];
    const picked = enhancements[Math.floor(Math.random() * enhancements.length)];
    setPrompt((prev) => prev.trim() + picked);
    showToast("✨ Prompt otimizado com Inteligência Artificial Neural!");
  };

  const handleRandomizePrompt = () => {
    const currentList = SUGGESTIONS[activeTab];
    const picked = currentList[Math.floor(Math.random() * currentList.length)];
    setPrompt(picked);
    showToast("🎲 Prompt aleatório carregado com sucesso!");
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
        prompt: `Ficheiro carregado: ${file.name}`,
        style: "Foto Própria",
        aspectRatio: "Personalizado",
        resolution: "Original",
        imageSrc: dataUrl,
        alt: file.name,
        tag: "Upload Próprio",
        colors: ["#1E293B", "#38BDF8", "#4FE895", "#F59E0B", "#FFFFFF"],
        renderTime: "Instantâneo",
        cfgScale: 7.0,
        seed: 1000000
      };
      setCurrentResult(customItem);
      showToast("📷 Imagem importada para o canvas com sucesso!");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveToGallery = () => {
    if (savedGallery.some((item) => item.id === currentResult.id || (item.prompt === currentResult.prompt && item.imageSrc === currentResult.imageSrc))) {
      showToast("ℹ️ Esta criação já se encontra guardada na sua Galeria.");
      return;
    }
    setSavedGallery([currentResult, ...savedGallery]);
    showToast("✓ Design guardado com sucesso na Galeria!");
  };

  const handleRemoveFromGallery = (id: string) => {
    setSavedGallery(savedGallery.filter((item) => item.id !== id));
    showToast("🗑️ Item removido da Galeria.");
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
      showToast("📥 Transferência do vídeo MP4 iniciada!");
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = currentResult.imageSrc;
    img.onload = () => {
      const canvas = canvasRef.current || document.createElement("canvas");
      canvas.width = img.naturalWidth || 1920;
      canvas.height = img.naturalHeight || 1080;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.save();
        if (isFlipped) {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg) blur(${blur}px) sepia(${sepia}%)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.restore();
        
        if (showWatermark) {
          ctx.font = "bold 28px monospace";
          ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
          ctx.fillText("PIXORA AI 8K MASTER", canvas.width - 280, canvas.height - 35);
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
          showToast(`📥 Ficheiro exportado (${exportFormat} - ${exportDpi})!`);
        } catch {
          window.open(currentResult.imageSrc, "_blank");
          showToast("📥 A abrir imagem original em alta resolução!");
        }
      }
    };
    img.onerror = () => {
      window.open(currentResult.imageSrc, "_blank");
      showToast("📥 A abrir imagem original para transferência!");
    };
  };

  const getMediaFilterStyle = () => {
    return {
      filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg) blur(${blur}px) sepia(${sepia}%)`,
      transform: `scale(${zoomLevel / 100}) ${isFlipped ? "scaleX(-1)" : ""}`,
      transformOrigin: "center center"
    };
  };

  const currentColors = currentResult.colors || ["#0F172A", "#38BDF8", "#4FE895", "#F59E0B", "#EC4899"];

  return (
    <section id="studio" aria-label="Estúdio de Criação PIXORA AI" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
      <CyberpunkBackground aestheticRef="84" />
      <canvas ref={canvasRef} className="hidden" />

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Top Professional Engine Diagnostics Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border border-border bg-background/80 px-4 py-2.5 backdrop-blur-md font-mono text-[length:var(--text-label)] text-muted-foreground shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-foreground font-medium">
              <Cpu className="size-4 text-foreground" />
              <span>PIXORA Neural Core v4.5</span>
            </span>

            <span className="flex items-center gap-1 text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30 text-xs shadow-[0_0_8px_rgba(0,243,255,0.2)]">
              <Zap className="size-3 text-cyan-400 animate-pulse" />
              <span>CYBERPUNK // LOOP REF 84</span>
            </span>

            <span className="flex items-center gap-1">
              <Globe className="size-3.5" />
              <span>Servidor:</span>
              <select
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setServerLatency(e.target.value.includes("US") ? "12ms" : e.target.value.includes("EU") ? "18ms" : "14ms");
                  showToast(`🌐 Conetado ao nó: ${e.target.value}`);
                }}
                className="bg-transparent text-foreground border-b border-border focus:outline-none cursor-pointer"
              >
                <option value="Global Mesh (Automático)" className="bg-background text-foreground">Global Mesh (Automático)</option>
                <option value="US-East (Virgínia)" className="bg-background text-foreground">US-East (Virgínia)</option>
                <option value="EU-West (Frankfurt)" className="bg-background text-foreground">EU-West (Frankfurt)</option>
                <option value="Asia-East (Tóquio)" className="bg-background text-foreground">Asia-East (Tóquio)</option>
              </select>
            </span>

            <span className="flex items-center gap-1 text-foreground">
              <Gauge className="size-3.5" />
              <span>Latência: {serverLatency}</span>
            </span>

            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="size-3.5" />
              <span>GPU Ultra Fast (99.9% Uptime)</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsShortcutsOpen(true)}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="Ver Atalhos de Teclado"
            >
              <Command className="size-3.5" />
              <span>Atalhos [?]</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary py-1 px-3 text-[length:var(--text-label)] flex items-center gap-1.5 cursor-pointer"
            >
              <Maximize2 className="size-3.5" />
              <span>Modo Pro Imersivo</span>
            </button>
          </div>
        </div>

        {/* Header Block matching site aesthetic */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Estúdio de Criação IA de Alta Performance
              </BlurReveal>
              <BlurReveal as="h2" words="Crie arte, logótipos, publicidade e vídeos em tempo real" delay={0.05} className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light mt-1" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleRandomizePrompt}
                className="border border-border bg-background/60 px-3.5 py-2 font-mono text-[length:var(--text-label)] text-foreground hover:border-foreground transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Shuffle className="size-4" />
                <span>Inspirar Prompt</span>
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
              >
                <Maximize2 className="size-4" />
                <span>Modo Estúdio Imersivo (Ecrã Inteiro)</span>
              </button>
            </div>
          </div>

          <BlurReveal as="p" delay={0.15} className="max-w-[42rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Descreva detalhadamente a sua visão em texto ou carregue imagens próprias. O motor PIXORA AI processa as suas especificações em milissegundos com renderização fotográfica de padrão global.
          </BlurReveal>

          {/* Tab Navigation Bar (All 7 Specialized Tools) */}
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

        {/* Floating Toast Alert Banner */}
        {toastMessage && (
          <div className="fixed top-20 right-6 z-50 flex items-center gap-3 border border-foreground bg-background p-4 text-foreground shadow-2xl animate-fade-in font-mono text-[length:var(--text-small)]">
            <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Workstation 2-Column Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column (Left) */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-5 lg:p-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Wand2 className="size-4 text-foreground" />
                  <span>Painel de Engenharia de Prompt</span>
                </div>
                <span className="font-mono text-[length:var(--text-label)] border border-border px-2 py-0.5 text-muted-foreground">PIXORA PRO v4.5</span>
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
                      ✓ Imagem personalizada pronta no estúdio.
                    </span>
                  )}
                </div>
              )}

              {/* Main Prompt Input Area */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="prompt-input" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Descreva a sua ideia (Prompt):
                  </label>
                  <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)]">
                    <button
                      onClick={handleEnhancePrompt}
                      className="flex items-center gap-1 text-foreground hover:underline cursor-pointer"
                      title="Adicionar automaticamente especificações artísticas e técnicas"
                    >
                      <Sparkles className="size-3 text-amber-400" />
                      <span>Otimizar IA</span>
                    </button>
                    <span className="text-muted-foreground">{(prompt || "").length}/500</span>
                  </div>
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

              {/* Categorized Prompt Modifier Tags */}
              <div className="flex flex-col gap-3">
                {PROMPT_TAG_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1">
                      <Sparkle className="size-3 text-foreground" /> {cat.category}:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => appendModifierTag(tag)}
                          className="border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[length:var(--text-label)] text-muted-foreground hover:border-foreground hover:text-foreground transition-all cursor-pointer"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prompt Suggestions */}
              <div className="flex flex-col gap-2 border-t border-border pt-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Exemplos para esta ferramenta:</span>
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

              {/* Advanced Parameter Selectors Grid */}
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                {/* Estilo Visual */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Estilo Visual:</span>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="Fotorrealista">Fotorrealista (Camera Raw)</option>
                    <option value="Cyberpunk Neon">Cyberpunk Neon</option>
                    <option value="Vetor Minimalista">Vetor Minimalista</option>
                    <option value="Arte 3D">Render 3D (Octane)</option>
                    <option value="Ilustração Digital">Ilustração Digital</option>
                    <option value="Cinemático AI">Cinemático 8K</option>
                    <option value="Capa Editorial">Capa Editorial</option>
                    <option value="Aquarela Artística">Aquarela Artística</option>
                  </select>
                </div>

                {/* Proporção / Aspect Ratio */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Proporção (Ratio):</span>
                  <select
                    value={selectedRatio}
                    onChange={(e) => setSelectedRatio(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="1:1">1:1 (Quadrado Social)</option>
                    <option value="16:9">16:9 (Widescreen TV)</option>
                    <option value="9:16">9:16 (Vertical Stories/Reels)</option>
                    <option value="4:3">4:3 (Banner / E-book)</option>
                    <option value="3:2">3:2 (Fotografia)</option>
                    <option value="21:9">21:9 (Ultrawide Cinema)</option>
                  </select>
                </div>

                {/* Resolução */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Resolução Render:</span>
                  <select
                    value={selectedRes}
                    onChange={(e) => setSelectedRes(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="HD 1080p">HD 1080p</option>
                    <option value="4K Ultra">4K Ultra HD</option>
                    <option value="8K Master">8K Master Studio</option>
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
                    <option value="Luz de Estúdio">Luz de Estúdio (Softbox)</option>
                    <option value="Neon Cyberpunk">Neon RGB Cyberpunk</option>
                    <option value="Pôr do Sol">Pôr do Sol Dourado</option>
                    <option value="Luz Dramática">Luz Dramática Contrastada</option>
                    <option value="Luz Natural">Luz Natural Difusa</option>
                  </select>
                </div>
              </div>

              {/* CFG Scale & Denoising Controls */}
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                    <span>CFG Guidance:</span>
                    <span className="text-foreground">{cfgScale}</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="20.0"
                    step="0.5"
                    value={cfgScale}
                    onChange={(e) => setCfgScale(Number(e.target.value))}
                    className="w-full accent-foreground cursor-pointer"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                    <span>Sampler Steps:</span>
                    <span className="text-foreground">{samplerSteps}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="5"
                    value={samplerSteps}
                    onChange={(e) => setSamplerSteps(Number(e.target.value))}
                    className="w-full accent-foreground cursor-pointer"
                  />
                </div>
              </div>

              {/* Seed Control */}
              <div className="flex flex-col gap-1 border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="seed-input" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Semente (Seed):
                  </label>
                  <button
                    onClick={() => {
                      const r = Math.floor(Math.random() * 9000000) + 1000000;
                      setSeed(r);
                      setIsSeedRandom(true);
                      showToast(`🎲 Nova semente definida: ${r}`);
                    }}
                    className="font-mono text-[length:var(--text-label)] text-foreground hover:underline cursor-pointer"
                  >
                    🎲 Nova Semente
                  </button>
                </div>
                <input
                  id="seed-input"
                  type="number"
                  value={seed}
                  onChange={(e) => {
                    setSeed(Number(e.target.value));
                    setIsSeedRandom(false);
                  }}
                  className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none"
                />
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

            {/* Action Trigger Button & Status */}
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={cn(
                  "btn-primary w-full justify-center transition-all cursor-pointer py-3.5 text-[length:var(--text-body)] font-medium tracking-wide",
                  isGenerating && "opacity-80 cursor-not-allowed"
                )}
              >
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="size-5 animate-spin text-background" />
                    <span>A sintetizar no servidor...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-5" />
                    <span>Sintetizar com PIXORA AI (Ctrl+Enter)</span>
                  </div>
                )}
              </button>

              <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                <span className="flex items-center gap-1"><Zap className="size-3 text-emerald-400" /> Créditos ilimitados ativos</span>
                <span className="text-foreground">Semente: {seed}</span>
              </div>
            </div>
          </div>

          {/* Canvas & Result Preview Column (Right) */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-7 lg:p-8">
            <div className="flex flex-col gap-4">
              {/* Status & Viewport Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Eye className="size-4 text-foreground" />
                  <span>Canvas Interativo (Tempo de Render: {currentResult.renderTime || "0.36s"})</span>
                </div>

                {/* Zoom, Grid & Canvas Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(50, z - 25))}
                    className="border border-border p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    title="Diminuir Zoom (-25%)"
                  >
                    <ZoomOut className="size-3.5" />
                  </button>
                  <span className="font-mono text-[length:var(--text-label)] text-foreground">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(300, z + 25))}
                    className="border border-border p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    title="Aumentar Zoom (+25%)"
                  >
                    <ZoomIn className="size-3.5" />
                  </button>

                  <button
                    onClick={() => setIsFlipped((f) => !f)}
                    className={cn(
                      "border p-1 transition-colors cursor-pointer ml-1",
                      isFlipped ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                    title="Inverter Horizontalmente (Mirror)"
                  >
                    <FlipHorizontal className="size-3.5" />
                  </button>

                  <button
                    onClick={() => setShowGrid((g) => !g)}
                    className={cn(
                      "border p-1 transition-colors cursor-pointer",
                      showGrid ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                    title="Grelha de Enquadramento 3x3"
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

              {/* Viewport Canvas Frame */}
              <div className="relative isolate aspect-[16/10] w-full overflow-hidden border border-border bg-black/60 shadow-2xl flex items-center justify-center">
                {/* Grid Overlay */}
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

                {/* Watermark Tag */}
                {showWatermark && (
                  <div className="absolute top-4 left-4 z-20 pointer-events-none border border-foreground/40 bg-black/80 px-3 py-1 font-mono text-[length:var(--text-label)] text-foreground backdrop-blur-md">
                    PIXORA AI 8K MASTER
                  </div>
                )}

                {isGenerating ? (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center z-10">
                    <div className="relative flex size-16 items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
                      <Sparkles className="size-6 text-amber-400 animate-pulse" />
                    </div>
                    <p className="mt-4 font-mono text-[length:var(--text-small)] text-foreground animate-pulse">
                      {steps[genStepIndex]}
                    </p>
                    <div className="mt-4 w-56 h-1.5 overflow-hidden bg-border rounded-full">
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

                    {/* Bottom Prompt Caption Bar */}
                    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 transition-opacity duration-300">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[length:var(--text-label)] text-foreground/90 line-clamp-2">
                          "{currentResult.prompt}"
                        </p>
                        <span className="font-mono text-[10px] border border-border bg-black/80 px-2 py-0.5 text-muted-foreground shrink-0">
                          {currentResult.resolution || "8K Master"}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="absolute top-3 right-3 z-10 border border-border bg-black/80 p-2 text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Abrir em Ecrã Inteiro"
                    >
                      <Maximize2 className="size-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Color Palette Bar */}
              <div className="flex items-center justify-between border border-border bg-background/40 p-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1.5">
                  <Pipette className="size-3.5 text-foreground" />
                  <span>Paleta de Cores Extraída:</span>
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
                    <span>Filtros & Tratamento de Imagem ao Vivo:</span>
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

                {/* Filter Preset Pills */}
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

                {/* Live Controls Sliders */}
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

              {/* Export Toolbar */}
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

                {/* Export Options */}
                <div className="flex items-center gap-2">
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="border border-border bg-background px-2 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="PNG">PNG 4K (Ultra)</option>
                    <option value="JPG">JPG HD (Compacto)</option>
                    <option value="WEBP">WEBP (Web Speed)</option>
                    <option value="SVG">SVG Vetor</option>
                  </select>

                  <select
                    value={exportDpi}
                    onChange={(e) => setExportDpi(e.target.value)}
                    className="border border-border bg-background px-2 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:outline-none cursor-pointer hidden sm:block"
                  >
                    <option value="300 DPI (Impressão)">300 DPI (Print)</option>
                    <option value="72 DPI (Digital)">72 DPI (Screen)</option>
                  </select>

                  <button
                    onClick={handleRealDownload}
                    className="btn-primary flex items-center gap-2 py-1.5 text-[length:var(--text-label)] cursor-pointer"
                  >
                    <Download className="size-3.5" />
                    <span>Exportar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Gallery & Generation History Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Saved Gallery Card */}
          <div className="kit-card p-[1.375rem] lg:p-8 lg:col-span-8">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <Bookmark className="size-4 text-foreground" />
                <span>Minha Galeria Pessoal ({savedGallery.length})</span>
              </div>
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Guardado em LocalStorage</span>
            </div>

            {savedGallery.length === 0 ? (
              <p className="font-mono text-[length:var(--text-small)] text-muted-foreground py-6 text-center">
                Ainda não guardou nenhum design na galeria. Clique em "Guardar na Galeria" para guardar as suas criações favoritas.
              </p>
            ) : (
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
                    <div className="flex items-center justify-between border-t border-border pt-2 mt-auto font-mono text-[length:var(--text-label)]">
                      <span className="text-muted-foreground">{item.style}</span>
                      <button
                        onClick={() => {
                          setCurrentResult(item);
                          setPrompt(item.prompt);
                          window.scrollTo({ top: document.getElementById("studio")?.offsetTop || 0, behavior: "smooth" });
                        }}
                        className="btn-link text-[length:var(--text-label)] cursor-pointer"
                      >
                        Carregar no Canvas
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Generations Feed */}
          <div className="kit-card p-[1.375rem] lg:p-8 lg:col-span-4 flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <History className="size-4 text-foreground" />
                  <span>Histórico Recente</span>
                </div>
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Últimas 5 criações</span>
              </div>

              <div className="flex flex-col gap-3">
                {generationHistory.slice(0, 4).map((hist) => (
                  <div
                    key={hist.id}
                    onClick={() => {
                      setCurrentResult(hist);
                      setPrompt(hist.prompt);
                    }}
                    className="flex items-center gap-3 border border-border p-2 bg-background/40 hover:border-foreground transition-colors cursor-pointer group"
                  >
                    <div className="size-12 overflow-hidden bg-black shrink-0 relative">
                      <Media src={hist.imageSrc} alt={hist.alt} className="size-full object-cover" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="font-mono text-[length:var(--text-label)] text-foreground truncate group-hover:underline">
                        {hist.prompt}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                        <span>{hist.tag}</span>
                        <span>•</span>
                        <span>{hist.renderTime || "0.36s"}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4 mt-4 font-mono text-[length:var(--text-label)] text-muted-foreground">
              ⚡ Motor neural ativo e otimizado para utilizadores globais.
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Interactive Studio Workspace Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground overflow-hidden animate-fade-in">
          {/* Modal Top Bar */}
          <div className="flex items-center justify-between border-b border-border bg-background/95 px-6 py-3.5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <Zap className="size-5 text-amber-400" />
              <span className="font-mono text-[length:var(--text-body)] font-medium">PIXORA AI — Estúdio Profissional Imersivo</span>
              <span className="border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[length:var(--text-label)] text-muted-foreground">
                Modo Ecrã Inteiro 8K
              </span>
            </div>

            <div className="flex items-center gap-4 font-mono text-[length:var(--text-label)]">
              <button
                onClick={handleRealDownload}
                className="btn-primary flex items-center gap-2 py-1.5 px-4 text-[length:var(--text-small)]"
              >
                <Download className="size-4" />
                <span>Exportar {exportFormat}</span>
              </button>

              <button
                onClick={() => setIsModalOpen(false)}
                className="border border-border p-2 text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                title="Fechar (Esc)"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Modal Workstation Main Layout */}
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-hidden">
            {/* Left Control Drawer */}
            <div className="lg:col-span-4 border-r border-border p-6 overflow-y-auto flex flex-col gap-6 bg-background/60">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Selecione a Ferramenta:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleTabChange("gerador-imagem")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-imagem" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Gerador Imagens
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-logo")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-logo" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Criador Logótipos
                  </button>
                  <button
                    onClick={() => handleTabChange("design-publicitario")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "design-publicitario" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Design Publicitário
                  </button>
                  <button
                    onClick={() => handleTabChange("arte-3d")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "arte-3d" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Arte & Renders 3D
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-capas")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "gerador-capas" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Gerador Capas
                  </button>
                  <button
                    onClick={() => handleTabChange("editor-imagem")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer",
                      activeTab === "editor-imagem" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Editor 4K AI
                  </button>
                  <button
                    onClick={() => handleTabChange("gerador-video")}
                    className={cn(
                      "p-2 border font-mono text-[length:var(--text-label)] text-left cursor-pointer col-span-2",
                      activeTab === "gerador-video" ? "border-foreground bg-foreground text-background font-medium" : "border-border"
                    )}
                  >
                    Gerador de Vídeos MP4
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
              <div className="grid grid-cols-2 gap-3 font-mono text-[length:var(--text-label)]">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Estilo Visual:</span>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="border border-border bg-background p-2"
                  >
                    <option value="Fotorrealista">Fotorrealista</option>
                    <option value="Cyberpunk Neon">Cyberpunk Neon</option>
                    <option value="Vetor Minimalista">Vetor Minimalista</option>
                    <option value="Arte 3D">Arte 3D Render</option>
                    <option value="Cinemático AI">Cinemático 8K</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Proporção:</span>
                  <select
                    value={selectedRatio}
                    onChange={(e) => setSelectedRatio(e.target.value)}
                    className="border border-border bg-background p-2"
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
                className="btn-primary w-full justify-center py-3.5 mt-auto cursor-pointer"
              >
                {isGenerating ? "A sintetizar no servidor..." : "Sintetizar com PIXORA AI"}
              </button>
            </div>

            {/* Center Canvas */}
            <div className="lg:col-span-8 p-6 flex flex-col justify-between items-center bg-black/70 overflow-hidden">
              <div className="relative isolate flex-1 w-full max-w-5xl flex items-center justify-center overflow-hidden border border-border bg-black/90">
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

              <div className="flex items-center gap-4 border-t border-border pt-4 w-full max-w-5xl justify-between font-mono text-[length:var(--text-label)]">
                <span className="text-muted-foreground truncate max-w-md">
                  Prompt: "{currentResult.prompt}"
                </span>
                <div className="flex items-center gap-2">
                  <button onClick={handleSaveToGallery} className="btn-secondary py-1.5 px-3 text-[length:var(--text-label)]">
                    Guardar
                  </button>
                  <button onClick={() => setIsModalOpen(false)} className="btn-primary py-1.5 px-4 text-[length:var(--text-label)]">
                    Concluído
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Cheatsheet Modal */}
      {isShortcutsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-in">
          <div className="border border-border bg-background p-6 max-w-md w-full flex flex-col gap-4 font-mono">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <Command className="size-4" />
                <span>Atalhos de Teclado PIXORA AI</span>
              </div>
              <button onClick={() => setIsShortcutsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-[length:var(--text-small)]">
              <div className="flex justify-between border-b border-border/50 pb-1.5">
                <span className="text-muted-foreground">Sintetizar Design</span>
                <kbd className="border border-border bg-background/80 px-2 py-0.5 text-foreground">Ctrl + Enter</kbd>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-1.5">
                <span className="text-muted-foreground">Fechar Modais</span>
                <kbd className="border border-border bg-background/80 px-2 py-0.5 text-foreground">Esc</kbd>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-1.5">
                <span className="text-muted-foreground">Grelha de Enquadramento</span>
                <kbd className="border border-border bg-background/80 px-2 py-0.5 text-foreground">Grelha Button</kbd>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-1.5">
                <span className="text-muted-foreground">Modo Ecrã Inteiro Pro</span>
                <kbd className="border border-border bg-background/80 px-2 py-0.5 text-foreground">Modo Pro</kbd>
              </div>
            </div>

            <button
              onClick={() => setIsShortcutsOpen(false)}
              className="btn-primary w-full justify-center py-2 mt-2 text-[length:var(--text-label)] cursor-pointer"
            >
              Compreendido
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
