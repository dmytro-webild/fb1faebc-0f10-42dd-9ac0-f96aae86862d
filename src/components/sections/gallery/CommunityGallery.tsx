import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import { Filter, Download, ExternalLink } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface GalleryItem {
  id: string;
  category: "Imagens AI" | "Logótipos" | "Design Publicitário" | "Arte 3D" | "Capas E-book" | "Vídeos AI";
  title: string;
  prompt: string;
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  author: string;
  likes: number;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    category: "Imagens AI",
    title: "Retrato Futurista Luanda 2099",
    prompt: "Visão futurista da baía de Luanda em 2099 com arranha-céus flutuantes e arquitetura biomórfica",
    imageSrc: "photo://futuristic metropolis skyline sunset golden hour cyberpunk architectural marvel",
    alt: "Visão futurista de cidade costeira com iluminação dourada",
    author: "Kiala M.",
    likes: 342
  },
  {
    id: "2",
    category: "Logótipos",
    title: "Identidade 'Solis Energy'",
    prompt: "Símbolo vetorial minimalista para empresa de tecnologia sustentável, gradiente verde e azul",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-colorful-decorative-frame_23-2148209980.jpg",
    alt: "Top view colorful decorative frame",
    author: "Ana S.",
    likes: 519
  },
  {
    id: "3",
    category: "Design Publicitário",
    title: "Cartaz Festival Sonangol Sound",
    prompt: "Cartaz de evento musical de grande escala com cores elétricas e tipografia em destaque",
    imageSrc: "https://img.b2bpic.net/free-vector/music-festival-poster-template-neon-lights-style_23-2148229980.jpg",
    alt: "Music festival poster template neon lights style",
    author: "Mateus D.",
    likes: 289
  },
  {
    id: "4",
    category: "Arte 3D",
    title: "Escultura Holográfica 3D",
    prompt: "Arte tridimensional abstrata com acabamento metálico, vidro fosco e dispersão de luz",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-ferromagnetic-fluid-phenomenon_23-2148253652.jpg",
    alt: "Front view ferromagnetic fluid phenomenon",
    author: "Carlos P.",
    likes: 412
  },
  {
    id: "5",
    category: "Capas E-book",
    title: "Capa 'O Futuro da IA em África'",
    prompt: "Design de capa de livro futurista com padrões abstratos de dados e iluminação cinemática",
    imageSrc: "https://img.b2bpic.net/free-vector/colorful-technology-brochure-collection_23-2148156121.jpg",
    alt: "Colorful technology brochure collection",
    author: "Helena G.",
    likes: 195
  },
  {
    id: "6",
    category: "Vídeos AI",
    title: "Animação Cyberpunk Loop 4K",
    prompt: "Animação de vídeo cinemático de veículo autónomo em túnel de luz neon",
    imageSrc: "https://img.b2bpic.net/free-photo/guy-girl-kiss-tram-misted-glass_1153-4730.jpg",
    videoSrc: "https://videos.pexels.com/video-files/41194931/17644985_1280_720_24fps.mp4#_wi=1",
    alt: "Animação de veículo futurista num túnel de luz neon",
    author: "PIXORA Lab",
    likes: 620
  }
];

export default function CommunityGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("Todas");

  const categories = ["Todas", "Imagens AI", "Logótipos", "Design Publicitário", "Arte 3D", "Capas E-book", "Vídeos AI"];

  const filteredItems = activeCategory === "Todas"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" aria-label="Galeria de Inspiração PIXORA AI" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Title Header matching ServicesTiltCards style */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Galeria de Produção & Comunidade
          </BlurReveal>
          <BlurReveal as="h2" words="Explore o que é possível criar com o PIXORA AI" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Milhares de criadores em Angola e no mundo utilizam as nossas ferramentas para dar vida a marcas, campanhas publicitárias e projetos artísticos.
          </BlurReveal>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-6">
            <span className="flex items-center gap-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mr-2">
              <Filter className="size-3.5 text-foreground" /> Categorias:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "border px-3.5 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
                  activeCategory === cat
                    ? "border-foreground bg-foreground text-background font-medium"
                    : "border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <BlurReveal key={item.id} delay={(idx % 3) * 0.1} className="kit-card flex flex-col gap-4 p-4 lg:p-6 group h-full">
              {/* Media Display */}
              <div className="relative isolate aspect-[4/3] w-full overflow-hidden border border-border bg-black/40">
                {item.videoSrc ? (
                  <video
                    src={item.videoSrc}
                    poster={item.imageSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <Media
                    src={item.imageSrc}
                    alt={item.alt}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                )}

                <span className="absolute top-3 left-3 border border-border bg-black/80 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-foreground backdrop-blur-md">
                  {item.category}
                </span>

                <div className="absolute top-3 right-3 border border-border bg-black/80 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-muted-foreground backdrop-blur-md">
                  ♥ {item.likes}
                </div>
              </div>

              {/* Text Info */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[length:var(--text-h3)] font-light text-foreground">{item.title}</h3>
                  <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">por {item.author}</span>
                </div>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground line-clamp-2">
                  "{item.prompt}"
                </p>
              </div>

              {/* Action Links */}
              <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                <a
                  href="#studio"
                  className="btn-link text-[length:var(--text-small)] flex items-center gap-1"
                >
                  <span>Testar este estilo</span>
                  <ExternalLink className="size-3" />
                </a>

                <a
                  href="#contact"
                  className="font-mono text-[length:var(--text-label)] text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                >
                  <Download className="size-3" />
                  <span>Baixar HD</span>
                </a>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
