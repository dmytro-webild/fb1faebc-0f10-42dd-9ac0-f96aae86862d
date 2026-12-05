import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Tier = { title: string; price?: string; priceAoa?: string; period?: string; description?: string; features?: string[]; button?: { text: string; href: string } };

type PricingGlassTiersProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Tier[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Tier[] = [
  {
    title: "Gratuito",
    price: "$0",
    priceAoa: "0 Kz",
    period: "para sempre",
    description: "Ideal para conhecer as ferramentas e fazer os primeiros testes.",
    features: [
      "10 créditos mensais",
      "Gerador de imagem e logótipo",
      "Resolução padrão HD",
      "Licença para uso pessoal"
    ],
    button: { text: "Começar Grátis", href: "#studio" }
  },
  {
    title: "Starter",
    price: "$5",
    priceAoa: "4.500 Kz",
    period: "por mês",
    description: "Perfeito para criadores individuais que precisam de mais frequência.",
    features: [
      "100 créditos mensais",
      "Todas as ferramentas de imagem",
      "Exportação rápida em HD",
      "Galeria pessoal ilimitada",
      "Suporte por e-mail"
    ],
    button: { text: "Assinar Starter", href: "#contact" }
  },
  {
    title: "Pro",
    price: "$15",
    priceAoa: "13.500 Kz",
    period: "por mês",
    description: "A escolha favorita de designers, agências e profissionais.",
    features: [
      "500 créditos mensais",
      "Resolução 4K Ultra HD",
      "Editor de imagens & Vídeos AI",
      "Uso comercial liberado",
      "Venda de créditos extra"
    ],
    button: { text: "Assinar Pro", href: "#contact" }
  },
  {
    title: "Business",
    price: "$39",
    priceAoa: "35.000 Kz",
    period: "por mês",
    description: "Para grandes marcas, equipas e produção em larga escala.",
    features: [
      "Créditos ilimitados",
      "Licenciamento empresarial total",
      "Renders 8K Master & Capas",
      "Suporte prioritário 24/7",
      "Contas de equipa partilhadas"
    ],
    button: { text: "Assinar Business", href: "#contact" }
  }
];

export default function PricingGlassTiers({
  tag = "Planos & Investimento",
  title = "Escolha o plano ideal para a sua produção visual",
  description = "Modelo Freemium flexível com suporte a Multicaixa Express (Kwanza) e cartões internacionais (USD).",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: PricingGlassTiersProps) {
  const [currency, setCurrency] = useState<"USD" | "AOA">("AOA");

  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-3">
            {tag && (
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {tag}
              </BlurReveal>
            )}
            <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
            {description && (
              <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
          </div>

          {/* Currency Toggle Pills */}
          <div className="flex items-center gap-2 border border-border bg-background/60 p-1.5 font-mono text-[length:var(--text-label)]">
            <span className="text-muted-foreground px-2">Moeda:</span>
            <button
              onClick={() => setCurrency("AOA")}
              className={cn(
                "px-3 py-1 transition-all cursor-pointer",
                currency === "AOA" ? "bg-foreground text-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              🇦🇴 Kwanza (AOA - Multicaixa)
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={cn(
                "px-3 py-1 transition-all cursor-pointer",
                currency === "USD" ? "bg-foreground text-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              🌐 USD ($ - Visa/MC)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
          {items.map((item, index) => {
            const displayPrice = currency === "AOA" && item.priceAoa ? item.priceAoa : item.price;
            return (
              <BlurReveal
                key={index}
                as="article"
                delay={(index % 4) * 0.1}
                className={cn(
                  "flex h-full flex-col gap-6 border p-[1.375rem] lg:p-8 transition-all",
                  item.title === "Pro"
                    ? "border-foreground bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] shadow-lg relative"
                    : "border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)]"
                )}
              >
                {item.title === "Pro" && (
                  <span className="absolute -top-3 left-6 border border-foreground bg-foreground px-2.5 py-0.5 font-mono text-[10px] text-background uppercase tracking-widest font-bold">
                    Mais Popular
                  </span>
                )}

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="min-w-0 text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">{item.title}</h3>
                  <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
                </div>
                {displayPrice && (
                  <div className="flex flex-col gap-1.5 border-l border-muted-foreground pl-3.5">
                    <p className="whitespace-nowrap text-[length:var(--text-h2)] font-light leading-[1] tracking-[-0.035em] tabular-nums">{displayPrice}</p>
                    {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{item.period}</p>}
                  </div>
                )}
                {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>}
                {item.features && item.features.length > 0 && (
                  <ul className="flex flex-col border-t border-border mt-auto">
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 border-b border-border py-3 text-[length:var(--text-small)] leading-[1.45]">
                        <svg viewBox="0 0 22 22" aria-hidden="true" className="mt-[0.2em] size-3 shrink-0 text-foreground">
                          <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4" stroke="currentColor" strokeWidth="1.4" fill="none" />
                        </svg>
                        <p className="min-w-0">{feature}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {item.button && (
                  <a href={item.button.href} className="btn-primary mt-4 w-full justify-center">
                    {item.button.text}
                  </a>
                )}
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
