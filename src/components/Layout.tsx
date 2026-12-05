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
              name: "Ferramentas",
              href: "#services"
            },
            {
              name: "Sobre",
              href: "#stars"
            },
            {
              name: "Preços",
              href: "#pricing"
            }
          ]}
          primaryButton={{
            text: "Contacto",
            href: "#contact"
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
              title: "Ferramentas",
              links: [
                {
                  text: "Gerador de Imagens",
                  href: "#services"
                },
                {
                  text: "Criador de Logótipos",
                  href: "#services"
                },
                {
                  text: "Design Publicitário",
                  href: "#services"
                },
                {
                  text: "Planos e Preços",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Empresa",
              links: [
                {
                  text: "Sobre Nós",
                  href: "#stars"
                },
                {
                  text: "Depoimentos",
                  href: "#testimonial"
                },
                {
                  text: "Perguntas Frequentes",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contacto",
              links: [
                {
                  text: "Abrir Estúdio",
                  href: "#home"
                },
                {
                  text: "contacto@pixora.ai",
                  href: "mailto:contacto@pixora.ai"
                },
                {
                  text: "Luanda, Angola",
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
