import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Tier = { title: string; price?: string; period?: string; description?: string; features?: string[]; button?: { text: string; href: string } };

type PricingGlassTiersProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Tier[];
  ariaLabel?: string;
  className?: string;
};

const PricingGlassTiers = ({
  tag = "Pricing",
  title = "Plans that grow with your data",
  description,
  items = [
    { title: "Starter", price: "$900", period: "per month", description: "One model on one data source.", features: ["One forecast model", "Daily refresh", "Email support"], button: { text: "Start now", href: "#" } },
    { title: "Team", price: "$2,800", period: "per month", description: "Models across your whole stack.", features: ["Up to five models", "Hourly refresh", "Plain-words search"], button: { text: "Start now", href: "#" } },
    { title: "Enterprise", price: "Custom", period: "per year", description: "Private deployment and a team on call.", features: ["Unlimited models", "Runs in your cloud", "Named engineer"], button: { text: "Talk to us", href: "#" } },
  ],
  ariaLabel,
  className,
}: PricingGlassTiersProps) => (
  <section data-drift="galaxy" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
      <div className="flex flex-col gap-4">
        {tag && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {tag}
          </BlurReveal>
        )}
        <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        {description && (
          <BlurReveal as="p" delay={0.15} className="max-w-[22.5rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            {description}
          </BlurReveal>
        )}
      </div>
      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
        {items.map((item, index) => (
          <BlurReveal
            key={index}
            as="article"
            delay={(index % 4) * 0.1}
            className="flex h-full flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="min-w-0 text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">{item.title}</h3>
              <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
            </div>
            {item.price && (
              <div className="flex flex-col gap-1.5 border-l border-muted-foreground pl-3.5">
                <p className="whitespace-nowrap text-[length:var(--text-h2)] font-light leading-[1] tracking-[-0.035em] tabular-nums">{item.price}</p>
                {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{item.period}</p>}
              </div>
            )}
            {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>}
            {item.features && item.features.length > 0 && (
              <ul className="flex flex-col border-t border-border">
                {item.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3 border-b border-border py-3 text-[length:var(--text-small)] leading-[1.45]">
                    <svg viewBox="0 0 22 22" aria-hidden="true" className="mt-[0.2em] size-3 shrink-0">
                      <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4" stroke="currentColor" strokeWidth="1.4" fill="none" />
                    </svg>
                    <p className="min-w-0">{feature}</p>
                  </li>
                ))}
              </ul>
            )}
            {item.button && (
              <a href={item.button.href} className="btn-primary mt-auto w-full justify-center">
                {item.button.text}
              </a>
            )}
          </BlurReveal>
        ))}
      </div>
    </div>
  </section>
);

export default PricingGlassTiers;
