import { useState } from "react";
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
  Maximize2
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type StudioTab =
  | "gerador-imagem"
  | "gerador-logo"
  | "design-publicitario"
  | "arte-3d"
  | "editor-imagem"
  | "gerador-video";

interface PresetItem {
  prompt: string;
  style: string;
  aspectRatio: string;
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  tag: string;
}

const TOOL_PRESETS: Record<StudioTab, PresetItem[]> = {
  "gerador-imagem": [
    {
      prompt: "Fotografia hyper-realista de um leão majestoso banhado em luzes neon futuristas",
      style: "Fotorrealista",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/bright-lion-studio_23-2150852523.jpg",
      alt: "Bright lion in studio",
      tag: "Imagem AI"
    },
    {
      prompt: "Paisagem surrealista de ilhas flutuantes com vegetação luminosa e cascatas de cristal",
      style: "Cyberpunk",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/lamp-with-fantasy-futuristic-design_23-2151101588.jpg",
      alt: "Lamp with fantasy futuristic design",
      tag: "Imagem AI"
    }
  ],
  "gerador-logo": [
    {
      prompt: "Logótipo minimalista e geométrico para startup de energia renovável 'Solis', vetor elegante",
      style: "Vetor Minimalista",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-vector/minimal-line-logos-concept-set_1017-33242.jpg",
      alt: "Minimal line logos concept set",
      tag: "Logótipo"
    },
    {
      prompt: "Emblema 3D futurista para estúdio de inovação tecnológica com acabamento em crómio e vidro",
      style: "Emblema 3D",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-vector/realistic-silver-frame-template_23-2149246932.jpg",
      alt: "Realistic silver frame template",
      tag: "Logótipo 3D"
    }
  ],
  "design-publicitario": [
    {
      prompt: "Cartaz publicitário de evento de música eletrónica em Luanda com tipografia arrojada e brilho neon",
      style: "Cartaz de Evento",
      aspectRatio: "9:16",
      imageSrc: "https://img.b2bpic.net/free-photo/cyberpunk-boy-illustration_23-2151728183.jpg",
      alt: "Cyberpunk boy illustration",
      tag: "Publicidade"
    },
    {
      prompt: "Banner promocional para lançamento de smartphone dobrável premium com efeito tridimensional",
      style: "Banner E-commerce",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/smartphone-with-id-card-mockup-floating-white-surface_187299-48091.jpg",
      alt: "Smartphone with ID card mockup floating on a white surface",
      tag: "Publicidade"
    }
  ],
  "arte-3d": [
    {
      prompt: "Render 3D de esfera holográfica com reflexos dinâmicos e partículas flutuantes em estúdio escuro",
      style: "Arte Tridimensional",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893410.jpg",
      alt: "Future visions business and technology concept",
      tag: "Arte 3D"
    },
    {
      prompt: "Capa de e-book sobre inteligência artificial e o futuro dos negócios digitais",
      style: "Capa E-book",
      aspectRatio: "4:3",
      imageSrc: "https://img.b2bpic.net/free-photo/person-wearing-high-tech-vr-glasses-while-surrounded-by-bright-blue-neon-colors_23-2151255089.jpg",
      alt: "Person wearing high-tech vr glasses while surrounded by bright blue neon colors",
      tag: "Capa E-book"
    }
  ],
  "editor-imagem": [
    {
      prompt: "Upscale 4K e melhoramento de nitidez com remoção automática de ruído e iluminação de estúdio",
      style: "Upscale 4K & Retoque",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/beautiful-female-model-photography-umbrella_23-2148424402.jpg",
      alt: "Beautiful female model and photography umbrella",
      tag: "Edição"
    },
    {
      prompt: "Remoção de fundo com recorte preciso de cabelo e substituição por ambiente futurista",
      style: "Remover Fundo",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/attractive-caucasian-blonde-female-white-shirt-posing-brown-wall_181624-46170.jpg",
      alt: "Attractive caucasian blonde female in a white shirt posing on a brown wall",
      tag: "Edição"
    }
  ],
  "gerador-video": [
    {
      prompt: "Vídeo cinemático em movimento lento de cidade futurista iluminada à noite sob chuva",
      style: "Cinemático AI",
      aspectRatio: "16:9",
      imageSrc: "https://img.b2bpic.net/free-photo/beautiful-city-view_23-2151002675.jpg",
      videoSrc: "https://videos.pexels.com/video-files/27985966/12281487_1280_720_30fps.mp4",
      alt: "Animação de vídeo cinemático de cidade futurista",
      tag: "Vídeo AI"
    },
    {
      prompt: "Animação 3D fluida de partículas de luz em rotação suave e transformação holográfica",
      style: "Animação 3D",
      aspectRatio: "1:1",
      imageSrc: "https://img.b2bpic.net/free-photo/scattered-golden-glitter-particles-background_1017-32774.jpg",
      videoSrc: "https://videos.pexels.com/video-files/41194931/17644985_1280_720_24fps.mp4",
      alt: "Animação 3D de partículas de luz em loop",
      tag: "Vídeo AI"
    }
  ]
};

const SUGGESTIONS: Record<StudioTab, string[]> = {
  "gerador-imagem": [
    "Retrato de astronauta em estilo pintura a óleo com cores vibrantes",
    "Carro desportivo futurista a percorrer avenida cyberpunk à chuva",
    "Ilustração minimalista de arquitetura moderna sob luz do pôr do sol"
  ],
  "gerador-logo": [
    "Monograma minimalista com as letras 'P' e 'X' interligadas",
    "Logótipo de marca de café gourmet com símbolo folha e grão",
    "Mascote 3D amigável de robô para agência de automação"
  ],
  "design-publicitario": [
    "Banner para campanha de moda urbana com tipografia audaz",
    "Anúncio para redes sociais de agência imobiliária de luxo",
    "Cartaz para conferência internacional de inovação tecnológica"
  ],
  "arte-3d": [
    "Mockup 3D de garrafa de perfume em pedestal de mármore preto",
    "Capa de livro de ficção científica com órbita planetária",
    "Composição geométrica 3D com texturas metálicas e de vidro"
  ],
  "editor-imagem": [
    "Aumentar resolução para 4K e nitidez facial",
    "Remover fundo mantendo detalhes finos",
    "Transformar foto diurna em noite iluminada por neon"
  ],
  "gerador-video": [
    "Vídeo de 5s com zoom suave em paisagem de dunas de areia",
    "Animação em loop de logo 3D giratório com reflexos metálicos",
    "Travelling cinemático por interior de galeria de arte contemporânea"
  ]
};

export default function DesignStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>("gerador-imagem");
  const [prompt, setPrompt] = useState(SUGGESTIONS["gerador-imagem"][0]);
  const [selectedStyle, setSelectedStyle] = useState("Fotorrealista");
  const [selectedRatio, setSelectedRatio] = useState("1:1");
  const [selectedRes, setSelectedRes] = useState("4K Ultra");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStepIndex, setGenStepIndex] = useState(0);

  const [currentResult, setCurrentResult] = useState<PresetItem>(TOOL_PRESETS["gerador-imagem"][0]);
  const [savedGallery, setSavedGallery] = useState<PresetItem[]>([
    TOOL_PRESETS["gerador-imagem"][0],
    TOOL_PRESETS["gerador-logo"][0],
    TOOL_PRESETS["design-publicitario"][0]
  ]);
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const steps = [
    "A analisar prompt e vetorização de parâmetros...",
    "A carregar rede neural PIXORA Engine v4.2...",
    "A sintetizar detalhes visuais e texturas em 4K...",
    "A aplicar pós-processamento de luz e cor..."
  ];

  const handleTabChange = (tab: StudioTab) => {
    setActiveTab(tab);
    setPrompt(SUGGESTIONS[tab][0]);
    const presets = TOOL_PRESETS[tab];
    if (presets && presets.length > 0) {
      setCurrentResult(presets[0]);
      setSelectedStyle(presets[0].style);
    }
  };

  const handleGenerate = () => {
    if (isGenerating) return;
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
      const presets = TOOL_PRESETS[activeTab];
      const selected = presets[Math.floor(Math.random() * presets.length)] || presets[0];
      setCurrentResult({
        ...selected,
        prompt: prompt || selected.prompt,
        style: selectedStyle || selected.style,
        aspectRatio: selectedRatio
      });
    }, 2000);
  };

  const handleSaveToGallery = () => {
    if (savedGallery.some((item) => item.prompt === currentResult.prompt && item.imageSrc === currentResult.imageSrc)) {
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2000);
      return;
    }
    setSavedGallery([currentResult, ...savedGallery]);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(currentResult.prompt || prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="studio" aria-label="Estúdio de Criação PIXORA AI" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Header Block matching ServicesTiltCards & site rhythm */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Estúdio de Criação Inteligente
          </BlurReveal>
          <BlurReveal as="h2" words="Crie imagens, logótipos e vídeos em segundos" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Escreva as suas instruções e utilize o motor de inteligência artificial da PIXORA AI para gerar artes visuais profissionais, capas, anúncios e materiais de marca para Angola e o mercado internacional.
          </BlurReveal>

          {/* Tab Navigation */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-6">
            <button
              onClick={() => handleTabChange("gerador-imagem")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-imagem"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <ImageIcon className="size-4" />
              <span>Gerador de Imagens</span>
            </button>

            <button
              onClick={() => handleTabChange("gerador-logo")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-logo"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Palette className="size-4" />
              <span>Criador de Logótipos</span>
            </button>

            <button
              onClick={() => handleTabChange("design-publicitario")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "design-publicitario"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Layout className="size-4" />
              <span>Design Publicitário</span>
            </button>

            <button
              onClick={() => handleTabChange("arte-3d")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "arte-3d"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Box className="size-4" />
              <span>Arte 3D & Capas</span>
            </button>

            <button
              onClick={() => handleTabChange("editor-imagem")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "editor-imagem"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Sliders className="size-4" />
              <span>Editor de Imagens</span>
            </button>

            <button
              onClick={() => handleTabChange("gerador-video")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                activeTab === "gerador-video"
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <Video className="size-4" />
              <span>Gerador de Vídeos</span>
            </button>
          </div>
        </div>

        {/* Studio Interactive Area: Grid 2 Columns */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-5 lg:p-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Wand2 className="size-4 text-foreground" />
                  <span>Painel de Comando</span>
                </div>
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">v4.2 PRO</span>
              </div>

              {/* Prompt Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="prompt-input" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Descreva a sua ideia em texto (Prompt):
                </label>
                <div className="relative">
                  <textarea
                    id="prompt-input"
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ex: Fotografia profissional em alta definição de..."
                    className="w-full resize-none border border-border bg-background/80 p-3 font-mono text-[length:var(--text-small)] leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>

              {/* Suggestion Chips */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Sugestões rápidas:</span>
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

              {/* Options Grid */}
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                {/* Estilo */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Estilo Visual:</span>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none"
                  >
                    <option value="Fotorrealista">Fotorrealista</option>
                    <option value="Cyberpunk">Cyberpunk Neon</option>
                    <option value="Arte 3D">Render 3D</option>
                    <option value="Vetor Minimalista">Vetor Minimalista</option>
                    <option value="Ilustração">Ilustração Digital</option>
                    <option value="Cinemático AI">Cinemático 8K</option>
                  </select>
                </div>

                {/* Aspect Ratio */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Proporção:</span>
                  <select
                    value={selectedRatio}
                    onChange={(e) => setSelectedRatio(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none"
                  >
                    <option value="1:1">1:1 (Quadrado)</option>
                    <option value="16:9">16:9 (Landscape / TV)</option>
                    <option value="9:16">9:16 (Stories / Reels)</option>
                    <option value="4:3">4:3 (Banner / Capa)</option>
                  </select>
                </div>

                {/* Resolução */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Qualidade:</span>
                  <select
                    value={selectedRes}
                    onChange={(e) => setSelectedRes(e.target.value)}
                    className="w-full border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-foreground focus:border-foreground focus:outline-none"
                  >
                    <option value="HD 1080p">HD 1080p</option>
                    <option value="4K Ultra">4K Ultra HD</option>
                    <option value="8K Master">8K Master Render</option>
                  </select>
                </div>

                {/* Velocidade / Modelo */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Modelo AI:</span>
                  <div className="flex items-center gap-1.5 border border-border bg-background/80 px-2.5 py-1.5 font-mono text-[length:var(--text-label)] text-muted-foreground">
                    <Zap className="size-3.5 text-foreground shrink-0" />
                    <span className="truncate">PIXORA Turbo 4.2</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={cn(
                  "btn-primary w-full justify-center transition-all cursor-pointer",
                  isGenerating && "opacity-75 cursor-not-allowed"
                )}
              >
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="size-4 animate-spin text-background" />
                    <span>A gerar arte...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4" />
                    <span>Gerar com PIXORA AI</span>
                  </div>
                )}
              </button>
              <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                <span>Créditos de teste restantes: 25</span>
                <span>Modo Freemium</span>
              </div>
            </div>
          </div>

          {/* Canvas & Result Preview Column */}
          <div className="kit-card flex flex-col justify-between gap-6 p-[1.375rem] lg:col-span-7 lg:p-8">
            <div className="flex flex-col gap-4">
              {/* Preview Bar Status */}
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Maximize2 className="size-4 text-foreground" />
                  <span>Resultado da Geração</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)]">
                  <span className="border border-border bg-background/60 px-2 py-0.5 text-foreground">
                    {currentResult.tag}
                  </span>
                  <span className="border border-border bg-background/60 px-2 py-0.5 text-muted-foreground">
                    {selectedRatio}
                  </span>
                </div>
              </div>

              {/* Main Media Canvas */}
              <div className="relative isolate aspect-[16/10] w-full overflow-hidden border border-border bg-black/40">
                {isGenerating ? (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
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
                  <div className="group relative size-full">
                    {currentResult.videoSrc ? (
                      <video
                        src={currentResult.videoSrc}
                        poster={currentResult.imageSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <Media
                        src={currentResult.imageSrc}
                        alt={currentResult.alt}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    )}

                    {/* Overlay Details */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 transition-opacity duration-300">
                      <p className="font-mono text-[length:var(--text-label)] text-foreground/90 line-clamp-2">
                        "{currentResult.prompt}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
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

                <a
                  href="#contact"
                  className="btn-secondary flex items-center gap-2 py-1.5 text-[length:var(--text-label)]"
                >
                  <Download className="size-3.5" />
                  <span>Exportar {selectedRes}</span>
                </a>
              </div>

              {savedToast && (
                <p className="font-mono text-[length:var(--text-label)] text-foreground animate-fade-in">
                  ✓ Ficheiro guardado com sucesso na sua Galeria Pessoal!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Personal Gallery Section */}
        {savedGallery.length > 0 && (
          <div className="kit-card p-[1.375rem] lg:p-8">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <Bookmark className="size-4 text-foreground" />
                <span>Minha Galeria Pessoal de Criações ({savedGallery.length})</span>
              </div>
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">Sessão Ativa</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {savedGallery.map((item, i) => (
                <div key={i} className="border border-border bg-background/50 flex flex-col gap-2 p-3 group">
                  <div className="relative aspect-square overflow-hidden bg-black/50">
                    <Media src={item.imageSrc} alt={item.alt} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 border border-border bg-black/80 px-2 py-0.5 font-mono text-[length:var(--text-label)] text-foreground">
                      {item.tag}
                    </span>
                  </div>
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground line-clamp-2 mt-1">
                    {item.prompt}
                  </p>
                  <div className="flex items-center justify-between border-t border-border pt-2 mt-auto">
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{item.style}</span>
                    <button
                      onClick={() => {
                        setCurrentResult(item);
                        setPrompt(item.prompt);
                      }}
                      className="btn-link text-[length:var(--text-label)] cursor-pointer"
                    >
                      Abrir no Estúdio
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
