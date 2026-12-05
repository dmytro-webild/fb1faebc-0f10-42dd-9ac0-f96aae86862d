import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="PIXORA AI"
          navItems={[
            {
              name: "Início",
              href: "#home"
            },
            {
              name: "Estúdio AI",
              href: "#studio"
            },
            {
              name: "Ferramentas",
              href: "#services"
            },
            {
              name: "Galeria",
              href: "#gallery"
            },
            {
              name: "Planos e Preços",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contacto",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Abrir Estúdio",
            href: "#studio"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="PIXORA AI"
          note="O seu estúdio criativo de inteligência artificial. Transforme ideias em artes visuais extraordinárias para Angola e o mundo."
          columns={[
            {
              title: "Ferramentas AI",
              links: [
                {
                  text: "Gerador de Imagens",
                  href: "#studio-gerador-imagem"
                },
                {
                  text: "Criador de Logótipos",
                  href: "#studio-gerador-logo"
                },
                {
                  text: "Design Publicitário",
                  href: "#studio-design-publicitario"
                },
                {
                  text: "Arte 3D & Capas",
                  href: "#studio-arte-3d"
                },
                {
                  text: "Editor de Imagens",
                  href: "#studio-editor-imagem"
                },
                {
                  text: "Gerador de Vídeos",
                  href: "#studio-gerador-video"
                }
              ]
            },
            {
              title: "Plataforma",
              links: [
                {
                  text: "Estúdio de Criação",
                  href: "#studio"
                },
                {
                  text: "Galeria de Comunidade",
                  href: "#gallery"
                },
                {
                  text: "Planos e Preços",
                  href: "#pricing"
                },
                {
                  text: "Perguntas Frequentes",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Empresa & Suporte",
              links: [
                {
                  text: "Sobre Nós",
                  href: "#home"
                },
                {
                  text: "Depoimentos",
                  href: "#testimonial"
                },
                {
                  text: "Contacto & Suporte",
                  href: "#contact"
                },
                {
                  text: "Luanda, Angola (Multicaixa / Global)",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 PIXORA AI. Todos os direitos reservados."
        />
      </footer>
    </div>
  );
}
