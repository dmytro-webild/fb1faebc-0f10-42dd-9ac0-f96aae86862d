import HeroDrift from "@/components/sections/hero/HeroDrift";
import DesignStudio from "@/components/sections/studio/DesignStudio";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import CommunityGallery from "@/components/sections/gallery/CommunityGallery";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="prism" />

      <LoaderParticleCount
        brand="PIXORA AI"
        label="A inicializar o estúdio de IA"
        introDelay={1.4}
      />

      {/* Hero Section */}
      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          badge="PIXORA AI v4.2 PRO — Estúdio de Alta Performance (Angola & Global 🌍)"
          title="Estúdio Criativo com Inteligência Artificial"
          description="Transforme ideias em imagens, logótipos, anúncios, capas e vídeos extraordinários. O seu estúdio de criação em Angola e no mundo."
          tags={[
            "Gerador de imagens",
            "Criador de logótipos",
            "Design publicitário",
            "Arte 3D",
            "Editor 4K",
            "Gerador de vídeos"
          ]}
          primaryButton={{
            text: "Abrir Estúdio AI",
            href: "#studio"
          }}
          secondaryButton={{
            text: "Ver Ferramentas",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      {/* Interactive AI Design Studio Section */}
      <div id="studio" data-webild-section="DesignStudio" data-webild-section-id="DesignStudio-1" data-section="studio">
        <DesignStudio />
      </div>

      {/* Services / Features Section (All 8 core tools) */}
      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Ecossistema Criativo"
          title="Tudo o que precisa num único estúdio inteligente"
          description="Explore todas as funcionalidades disponíveis no PIXORA AI para alavancar a sua marca ou projetos pessoais."
          items={[
            {
              title: "Gerador de Imagens",
              description: "Texto para imagem em alta resolução. Converta descrições em artes visuais e fotos hyper-realistas.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-man-with-uv-paint_23-2148410146.jpg?_wi=2",
              imageAlt: "Portrait of man with uv paint",
              href: "#studio-gerador-imagem",
              linkText: "Gerar Imagem"
            },
            {
              title: "Criador de Logótipos",
              description: "Desenvolva conceitos de marca, símbolos vetoriais modernos e emblemas 3D corporativos.",
              imageSrc: "https://img.b2bpic.net/free-vector/house-home-apartment-logo-collection-vector-illustration_384344-1706.jpg",
              imageAlt: "House home apartment logo collection vector illustration",
              href: "#studio-gerador-logo",
              linkText: "Criar Logótipo"
            },
            {
              title: "Design Publicitário",
              description: "Monte cartazes de eventos, banners para redes sociais e anúncios para campanhas de marketing.",
              imageSrc: "https://img.b2bpic.net/free-psd/designer-template-design_23-2151802980.jpg",
              imageAlt: "Designer template design",
              href: "#studio-design-publicitario",
              linkText: "Criar Anúncio"
            },
            {
              title: "Arte 3D Tridimensional",
              description: "Gere objetos 3D, composições holográficas e mockups de estúdio com iluminação realista.",
              imageSrc: "https://img.b2bpic.net/free-photo/aesthetic-background-with-abstract-sunset-projector-lamp_53876-103697.jpg",
              imageAlt: "Aesthetic background with abstract sunset projector lamp",
              href: "#studio-arte-3d",
              linkText: "Renderizar 3D"
            },
            {
              title: "Gerador de Capas",
              description: "Crie capas marcantes para e-books, livros digitais, apresentações e embalagens de produtos.",
              imageSrc: "https://img.b2bpic.net/free-photo/graphic-2d-colorful-wallpaper-with-grainy-gradients_23-2151001668.jpg",
              imageAlt: "Graphic 2d colorful wallpaper with grainy gradients",
              href: "#studio-gerador-capas",
              linkText: "Criar Capa"
            },
            {
              title: "Editor de Imagens AI",
              description: "Upscale para 4K, remoção automática de fundo, retoques de iluminação e mudança de estilos.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-photographers-photo-art-concept_23-2148565561.jpg",
              imageAlt: "Woman and photographers photo art concept",
              href: "#studio-editor-imagem",
              linkText: "Editar Imagem"
            },
            {
              title: "Gerador de Vídeos AI",
              description: "Crie vídeos curtos cinemáticos, clips animados e motion graphics a partir de prompts de texto.",
              imageSrc: "https://img.b2bpic.net/free-photo/door-leading-magical-world_23-2151038207.jpg",
              imageAlt: "Door leading to magical world",
              href: "#studio-gerador-video",
              linkText: "Gerar Vídeo"
            },
            {
              title: "Galeria Pessoal & Exportação",
              description: "Guarde as suas produções numa biblioteca pessoal e exporte em PNG, SVG, PDF e MP4.",
              imageSrc: "https://img.b2bpic.net/free-photo/tablet-near-camera-paper-biscuits-bowl-felt-pens_23-2148036866.jpg",
              imageAlt: "Tablet near camera, paper, biscuits in bowl and felt pens",
              href: "#studio-pro",
              linkText: "Ver Galeria"
            }
          ]}
          linkText="Explorar no Estúdio"
        />
      </div>

      {/* Community & Inspiration Gallery */}
      <div id="gallery" data-webild-section="CommunityGallery" data-webild-section-id="CommunityGallery-1" data-section="gallery">
        <CommunityGallery />
      </div>

      {/* Statement Section */}
      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Estúdio Inteligente Angola & Global"
          title="Tecnologia criativa de padrão internacional desenvolvida para dar asas à imaginação"
        />
      </div>

      {/* Pricing Tiers Section */}
      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Planos & Investimento"
          title="Escolha o plano ideal para a sua produção visual"
          description="Modelo Freemium flexível com opção de pagamento em Kwanzas (Multicaixa Express) e moedas internacionais."
          items={[
            {
              title: "Gratuito",
              price: "$0",
              period: "para sempre",
              description: "Ideal para conhecer as ferramentas e fazer os primeiros testes.",
              features: [
                "10 créditos mensais",
                "Gerador de imagem e logótipo",
                "Resolução padrão HD",
                "Licença para uso pessoal"
              ],
              button: {
                text: "Começar Grátis",
                href: "#studio"
              }
            },
            {
              title: "Starter",
              price: "$5",
              period: "por mês",
              description: "Perfeito para criadores individuais que precisam de mais frequência.",
              features: [
                "100 créditos mensais",
                "Todas as ferramentas de imagem",
                "Exportação rápida em HD",
                "Galeria pessoal ilimitada",
                "Suporte por e-mail"
              ],
              button: {
                text: "Assinar Starter",
                href: "#contact"
              }
            },
            {
              title: "Pro",
              price: "$15",
              period: "por mês",
              description: "A escolha favorita de designers, agências e profissionais.",
              features: [
                "500 créditos mensais",
                "Resolução 4K Ultra HD",
                "Editor de imagens & Vídeos AI",
                "Uso comercial liberado",
                "Venda de créditos extra"
              ],
              button: {
                text: "Assinar Pro",
                href: "#contact"
              }
            },
            {
              title: "Business",
              price: "$39",
              period: "por mês",
              description: "Para grandes marcas, equipas e produção em larga escala.",
              features: [
                "Créditos ilimitados",
                "Licenciamento empresarial total",
                "Renders 8K Master & Capas",
                "Suporte prioritário 24/7",
                "Contas de equipa partilhadas"
              ],
              button: {
                text: "Assinar Business",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      {/* Testimonials */}
      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Depoimentos"
          title="O que dizem os nossos utilizadores"
          items={[
            {
              quote: "O PIXORA AI facilitou imenso a criação de cartazes e conceitos de marca para as nossas campanhas em Luanda.",
              name: "Rafael Souza",
              role: "Empreendedor, Luanda",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-man-posing-studio-with-office-stuff_613910-823.jpg",
              imageAlt: "Retrato de empreendedor em estúdio"
            },
            {
              quote: "A rapidez na geração de logótipos 3D e capas de e-book transformou a produtividade do meu estúdio.",
              name: "Fernanda Ferreira",
              role: "Designer Visual, Luanda",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-standing-with-coffee-cup-office_23-2148042666.jpg",
              imageAlt: "Retrato de designer visual no escritório"
            },
            {
              quote: "Geramos anúncios para redes sociais e vídeos em minutos. A facilidade de pagamento local em Angola é excelente.",
              name: "Gabriel Martins",
              role: "Especialista em Marketing",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-freelancer-solving-daily-tasks-with-music-headset_482257-120847.jpg",
              imageAlt: "Retrato de especialista de marketing"
            },
            {
              quote: "Ferramenta fantástica para explorar ideias, arte 3D e materiais de publicidade de altíssima definição.",
              name: "Larissa Costa",
              role: "Diretora Criativa",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-beautiful-smiling-hipster-girl-trendy-summer-jeans-shorts-clothes-sexy-carefree-woman-posing-near-yellow-wall-positive-model-having-fun_158538-6425.jpg",
              imageAlt: "Retrato de diretora criativa"
            }
          ]}
        />
      </div>

      {/* FAQ Accordion */}
      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Perguntas frequentes"
          items={[
            {
              title: "Posso usar as imagens e vídeos comercialmente?",
              description: "Sim! Os planos Pro e Business incluem licença comercial total para usar todas as criações em anúncios, produtos, clientes, redes sociais e capas."
            },
            {
              title: "Como funcionam os pagamentos em Angola e no mundo?",
              description: "Aceitamos pagamentos locais em Angola via Multicaixa Express / Kwanza (AOA), bem como cartões Visa, MasterCard e PayPal (USD) para utilizadores internacionais."
            },
            {
              title: "Como funcionam as ferramentas de Vídeo e Arte 3D?",
              description: "O Gerador de Vídeos cria clips cinemáticos e animações curtas a partir de instruções em texto. A Arte 3D gera modelos, capas de e-book e renders tridimensionais em alta definição."
            },
            {
              title: "Quais são os planos e como comprar mais créditos?",
              description: "Disponibilizamos o plano Gratuito ($0), Starter ($5/mês), Pro ($15/mês) e Business ($39/mês). Se necessitar de mais gerações, é possível comprar pacotes adicionais de créditos a qualquer momento."
            },
            {
              title: "Como guardar e descarregar as minhas criações?",
              description: "No Estúdio de Criação pode guardar qualquer arte na sua Galeria Pessoal e exportar os ficheiros em formato PNG, SVG, PDF ou MP4 em resolução até 8K."
            }
          ]}
        />
      </div>

      {/* Contact & Onboarding */}
      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Experimente o PIXORA AI hoje mesmo"
          namePlaceholder="Seu nome"
          emailPlaceholder="Seu e-mail"
          buttonText="Abrir Estúdio"
          successText="Obrigado! A sua conta de teste foi ativada. Pode aceder ao estúdio."
          errorText="Por favor, introduza um e-mail válido."
          sendingText="A criar conta..."
          sendErrorText="Não foi possível processar. Tente novamente."
        />
      </div>
    </>
  );
}
