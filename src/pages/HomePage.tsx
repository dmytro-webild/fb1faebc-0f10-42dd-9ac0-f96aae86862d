import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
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
      <ParticleDriftStage
        variant="prism"
      />

      <LoaderParticleCount
        brand="PIXORA AI"
        label="A inicializar o estúdio de IA"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Estúdio Criativo com IA"
          description="Transforme ideias em artes e imagens incríveis. O seu estúdio de criação inteligente em Angola e no mundo."
          tags={[
            "Texto para imagem",
            "Criador de logótipos",
            "Design publicitário"
          ]}
          primaryButton={{
            text: "Ver funcionalidades",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Ferramentas"
          title="Do conceito ao design em segundos"
          items={[
            {
              title: "Gerador de imagens",
              description: "Converta descrições em ilustrações e fotos de alta resolução.",
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-designer-using-3d-printer_23-2151019894.jpg",
              imageAlt: "Lifestyle of designer using a 3d printer",
              href: "#contact",
              linkText: "Explorar gerador"
            },
            {
              title: "Criador de logótipos",
              description: "Desenvolva conceitos de marcas e símbolos para novas empresas.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345421.jpg",
              imageAlt: "Still life of graphic design office",
              href: "#contact",
              linkText: "Criar logótipo"
            },
            {
              title: "Design publicitário",
              description: "Monte cartazes e banners prontos para campanhas digitais e impressas.",
              imageSrc: "https://img.b2bpic.net/free-photo/illustrators-tools-arrangement-still-life_23-2150163117.jpg",
              imageAlt: "illustrator tools and tablet on desk",
              href: "#contact",
              linkText: "Criar cartaz"
            }
          ]}
          linkText="Ver ferramentas"
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Estúdio inteligente"
          title="Criatividade sem fronteiras para Angola e o mundo"
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Planos"
          title="Investimento certo para a sua produção visual"
          items={[
            {
              title: "Gratuito",
              price: "$0",
              period: "por mês",
              description: "Para conhecer a ferramenta e fazer testes.",
              features: [
                "Criações limitadas",
                "Acesso básico ao estúdio"
              ],
              button: {
                text: "Começar grátis",
                href: "#contact"
              }
            },
            {
              title: "Starter",
              price: "$5",
              period: "por mês",
              description: "Para quem precisa de mais gerações mensais.",
              features: [
                "Mais créditos de criação",
                "Exportação rápida"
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
              description: "Ideal para profissionais e designers.",
              features: [
                "Imagens em alta resolução",
                "Uso comercial liberado",
                "Mais créditos mensais"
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
              description: "Para agências e equipas de marketing.",
              features: [
                "Licenciamento comercial total",
                "Ferramentas avançadas",
                "Atendimento prioritário"
              ],
              button: {
                text: "Assinar Business",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Depoimentos"
          title="O que dizem os nossos criativos"
          items={[
            {
              quote: "O PIXORA AI facilitou imenso a criação de banners e conceitos de marca para os nossos lançamentos regionais.",
              name: "Rafael Souza",
              role: "Empreendedor, Luanda",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-man-posing-studio-with-office-stuff_613910-823.jpg",
              imageAlt: "Portrait of handsome man posing in studio with office stuff"
            },
            {
              quote: "A rapidez na geração de arte visual e capas transformou completamente a rotina da nossa agência.",
              name: "Fernanda Ferreira",
              role: "Designer Visual",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-standing-with-coffee-cup-office_23-2148042666.jpg",
              imageAlt: "Young woman standing with coffee cup in office "
            },
            {
              quote: "Geramos anúncios criativos em minutos com excelente definição para campanhas locais e internacionais.",
              name: "Gabriel Martins",
              role: "Especialista em Marketing",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-freelancer-solving-daily-tasks-with-music-headset_482257-120847.jpg",
              imageAlt: "African american freelancer solving daily tasks with music on headset"
            },
            {
              quote: "Uma ferramenta indispensável para explorar ideias e identidades visuais de alta qualidade.",
              name: "Larissa Costa",
              role: "Diretora Criativa",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-beautiful-smiling-hipster-girl-trendy-summer-jeans-shorts-clothes-sexy-carefree-woman-posing-near-yellow-wall-positive-model-having-fun_158538-6425.jpg",
              imageAlt: "Portrait of young beautiful smiling hipster girl in trendy summer jeans shorts clothes. Sexy carefree woman posing near yellow wall. Positive model having fun"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Perguntas frequentes"
          items={[
            {
              title: "Posso usar as imagens comercialmente?",
              description: "Sim. Os planos Pro e Business incluem licença para uso comercial em campanhas e produtos."
            },
            {
              title: "Como funcionam os pagamentos?",
              description: "Disponibilizamos opções adequadas para utilizadores em Angola e pagamentos internacionais para outros mercados."
            },
            {
              title: "Preciso de conhecimento prévio de design?",
              description: "Não. Basta escrever a sua ideia em texto e a inteligência artificial gera as opções visuais."
            },
            {
              title: "Quais são os planos disponíveis?",
              description: "Disponibilizamos o plano Gratuito ($0), Starter ($5/mês), Pro ($15/mês) e Business ($39/mês)."
            },
            {
              title: "Como entrar em contacto com o suporte?",
              description: "Pode contactar a nossa equipa pelo e-mail contacto@pixora.ai de segunda a sexta, das 08h às 18h."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Comece a criar"
          namePlaceholder="Seu nome"
          emailPlaceholder="Seu e-mail"
          buttonText="Abrir estúdio"
          successText="Obrigado! Entraremos em contacto muito em breve."
          errorText="Por favor, introduza um e-mail válido."
          sendingText="A enviar..."
          sendErrorText="Não foi possível enviar. Tente novamente."
        />
      </div>
    </>
  );
}
