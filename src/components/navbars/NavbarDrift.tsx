"use client";

import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavbarDriftProps = {
  brand?: string;
  navItems?: { name: string; href: string }[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

export default function NavbarDrift({
  brand = "PIXORA AI",
  navItems = [
    { name: "Início", href: "#home" },
    { name: "Estúdio AI", href: "#studio" },
    { name: "Ferramentas", href: "#services" },
    { name: "Galeria", href: "#gallery" },
    { name: "Planos", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contacto", href: "#contact" },
  ],
  primaryButton = { text: "Abrir Estúdio", href: "#studio" },
  className,
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[var(--container)] -translate-x-1/2 ${className ?? ""}`}>
      <div ref={panelRef} className="relative border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] text-foreground backdrop-blur-[14px]">
        <div className="flex h-[3.25rem] items-center justify-between gap-4 py-[7px] pl-4 pr-[7px]">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium transition-opacity hover:opacity-90">
            <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[18px] text-foreground">
              <g fill="currentColor">
                <circle cx="9" cy="2.2" r="1.3" />
                <circle cx="15.8" cy="9" r="1.3" />
                <circle cx="9" cy="15.8" r="1.3" />
                <circle cx="2.2" cy="9" r="1.3" />
                <circle cx="13.8" cy="4.2" r=".9" />
                <circle cx="13.8" cy="13.8" r=".9" />
                <circle cx="4.2" cy="13.8" r=".9" />
                <circle cx="4.2" cy="4.2" r=".9" />
                <circle cx="9" cy="9" r="1.6" />
              </g>
            </svg>
            <span className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] font-medium">{brand}</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href + item.name}
                href={item.href}
                className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex h-full items-center gap-2">
            <a href={primaryButton.href} className="btn-primary flex h-full min-h-0 items-center gap-2 px-3.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
              <span>{primaryButton.text}</span>
            </a>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full items-center justify-center border border-border bg-background/50 text-foreground lg:hidden"
            >
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!open}>
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col border-t border-border px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <a key={item.href + item.name} href={item.href} onClick={() => setOpen(false)} className="border-b border-border py-3 font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] text-muted-foreground hover:text-foreground transition-colors">
                  {item.name}
                </a>
              ))}
              <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full justify-center">
                <p className="btn-label font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">{primaryButton.text}</p>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
