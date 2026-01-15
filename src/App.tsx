import React, { useEffect, ReactNode, useState } from 'react';
import { Phone, CheckCircle2, ArrowRight, Building2, Shield, Clock, Sparkles, Lightbulb, Volume2, Paintbrush, Grid, Layers, MessageCircle, Target, Eye, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    dataLayer: Array<Record<string, any>>;
    gtag?: (...args: any[]) => void;
  }
}

function dlPush(payload: Record<string, any>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/**
 * Chame isto quando o envio do formulário der sucesso de verdade.
 * Exemplo: trackFormSubmitSuccess("orcamento");
 */
export function trackFormSubmitSuccess(formName: string) {
  dlPush({
    event: "form_submit_success",
    form_name: formName,
  });
}

// URLs de imagens locais organizadas por diretório
const IMAGES = {
  logo: "/images/branding/Logo_Gesul_Cor1.svg", // Logo GESUL colorida
  logoWhite: "/images/branding/Logo_Gesul_Branca.svg", // Logo GESUL branca para fundo escuro
  heroSlides: [
    "/images/hero/slide1.jpg", // Mantidos como referência, mas não são mais usados com o vídeo
    "/images/hero/slide2.jpg",
    "/images/hero/slide3.jpg",
    "/images/hero/slide4.jpg"
  ],
  // Imagens de serviços usando arquivos locais
  lixamento: "/images/servicos/drywall/lixamento.jpg",
  isolamento: "/images/servicos/isolamento/isolamento.jpg",
  steelframe: "/images/servicos/steelframe/estrutura.jpg",
  gessoDetalhe: "/images/servicos/drywall/detalhe.jpg",
  drywall: "/images/servicos/forros/PAREDE.png",
  painelGesso: "/images/servicos/drywall/painel.jpg",
  // Novas imagens para serviços
  servicos: {
    steelframe: "/images/servicos/forros/STEEL FRAME.webp",
    lixamento: [
      "/images/servicos/forros/LIXAMENTO.jpg",
      "/images/servicos/forros/LIXAMENTO 2.jpeg",
      "/images/servicos/forros/LIXAMENTO 3.jpg"
    ],
    forro: "/images/servicos/forros/FORRO.jpg",
    parede: "/images/servicos/forros/PAREDE.png",
    sanca: "/images/servicos/forros/Sanca Aberta.jpg",
    moldura: "/images/servicos/forros/Moldura_.jpg",
    nicho: "/images/servicos/forros/Nicho_.jpg",
    shaft: "/images/servicos/forros/Shaft_.jpg",
    visor: "/images/servicos/forros/Visor.jpg",
    divisorias: "/images/servicos/divisorias.jpg",
    closet: "/images/servicos/Closet_.jpg",
    pvc: "/images/servicos/forros/forro-pvc.webp",
    drywall: "/images/servicos/forros/PAREDE.png",
    gessoDetalhe: "/images/servicos/drywall/detalhe.jpg",
    painelGesso: "/images/servicos/drywall/painel.jpg"
  },
  // Imagens de cursos
  cursos: {
    steel: "/images/cursos/STEEL.jpeg",
    enics: "/images/cursos/ENICS.jpg",
    construsul: "/images/cursos/CONSTRUSUL.jpg"
  },
  clients: {
    casaViva: "/images/clientes/clientes (1).png",
    leticia: "/images/clientes/clientes (2).png",
    urah: "/images/clientes/clientes (3).png",
    bellenzier: "/images/clientes/clientes (4).png",
    santaMaria: "/images/clientes/clientes (5).png",
    cliente6: "/images/clientes/clientes (6).png",
    cliente7: "/images/clientes/clientes (7).png",
    cliente8: "/images/clientes/clientes (8).png"
  },
  testimonials: {
    profile1: "https://lh3.googleusercontent.com/a-/ALV-UjUqcv2dBl5eFRIQhw0I_FNLrGOPF5OXMB7vL1I1D7kK6OC-=w60-h60-p-rp-mo-br100",
    profile2: "https://lh3.googleusercontent.com/a-/ALV-UjVZOsowCH74PbqawK7AX2UKPBJCKw2XCcVWYiClN5u75g=w60-h60-p-rp-mo-br100",
    profile3: "https://lh3.googleusercontent.com/a-/ALV-UjUgDaA2c2WrDZRPdnCwVgM4leyLxcalxI8gNxKW_T2RO7I=w60-h60-p-rp-mo-br100",
    profile4: "https://lh3.googleusercontent.com/a-/ALV-UjX8wH3dn95-Vd2OEa-0hzDAlnDSs3WESfTxFydD8xeMDIE=w60-h60-p-rp-mo-br100",
    profile5: "https://lh3.googleusercontent.com/a-/ALV-UjXXwnuoIRybXd7RB4iOGMVXJPQC3fN_4jFhHxaUVH39-Cc=w60-h60-p-rp-mo-br100",
    profile6: "https://lh3.googleusercontent.com/a-/ALV-UjUODRyfSVfJKZJvVSnPLjZvbRYCwLrGdh22KOl43Y1Xf7w=w60-h60-p-rp-mo-br100",
    profile7: "https://lh3.googleusercontent.com/a-/ALV-UjVchh4Y5dR3ULZsGRKrLDHiouMtTYJYE6tgyTVUc9t8Lg=w60-h60-p-rp-mo-br100",
    profile8: "https://lh3.googleusercontent.com/a-/ALV-UjWZJjNPeH5PXUQFp9-OLOEeUIWXFcGQk4R5eVrOfeTaIg=w60-h60-p-rp-mo-br100",
    profile9: "https://lh3.googleusercontent.com/a-/ALV-UjVF-GSlXZ5TkYHK9OXhZuObGAX44gRkP05EUJEh5y2oq85-=w60-h60-p-rp-mo-br100",
    profile10: "https://lh3.googleusercontent.com/a-/ALV-UjXg7_5i_gX2bTFk4dRF4GEsFQw3_TKDyGIkU1qpDR5YhNc=w60-h60-p-rp-mo-br100"
  }
};

// Construindo URL de WhatsApp
const whatsappUrl = "https://api.whatsapp.com/message/ZYHHGDQLVLDRM1?autoload=1&app_absent=0";



function handleOutboundLinkClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.href || "";
  const ctaName = e.currentTarget.getAttribute("data-cta") || "";
  const ctaText = (e.currentTarget.textContent || "").trim().slice(0, 120);

  const isWhatsapp =
    href.includes("wa.me/") ||
    href.includes("api.whatsapp.com/") ||
    href.includes("whatsapp.com/");

  if (!isWhatsapp) return;

  e.preventDefault();

  const openWhatsapp = () => {
    window.open(href, "_blank", "noopener,noreferrer");
  };

  if (typeof window.gtag !== "function") {
    openWhatsapp();
    return;
  }

  window.gtag("event", "whatsapp_click", {
    cta_name: ctaName || "whatsapp",
    cta_text: ctaText,
    cta_href: href,
  });

  // Dispara conversao do Google Ads antes de abrir o WhatsApp.
  window.gtag("event", "conversion", {
    send_to: "AW-11301664123/kZxrCPmoxOIbEPvqho0q",
    value: 1.0,
    currency: "BRL",
    event_callback: openWhatsapp,
    event_timeout: 2000,
  });
}

// Dados dos depoimentos
const testimonials = [
  {
    id: 1,
    name: "Gilberto Martins",
    photo: IMAGES.testimonials.profile1,
    text: "Contratei a Gesul para um projeto em minha casa e fiquei muito satisfeito com o resultado. A equipe é extremamente profissional, os prazos foram cumpridos e o acabamento ficou perfeito. Recomendo sem hesitar!",
    time: "3 meses atrás"
  },
  {
    id: 2,
    name: "Camila Santos",
    photo: IMAGES.testimonials.profile2,
    text: "Excelente trabalho no forro da minha sala! A equipe da Gesul foi muito atenciosa desde o orçamento até a finalização. A limpeza após o serviço também merece destaque. Já estou planejando contratar novamente para outros ambientes.",
    time: "2 meses atrás"
  },
  {
    id: 3,
    name: "Ricardo Lima",
    photo: IMAGES.testimonials.profile3,
    text: "Precisava de uma reforma rápida no meu escritório e a Gesul foi impecável! A agilidade sem perder qualidade foi o diferencial. O isolamento acústico ficou excelente, exatamente como eu precisava.",
    time: "1 mês atrás"
  },
  {
    id: 4,
    name: "Ana Oliveira",
    photo: IMAGES.testimonials.profile4,
    text: "Tive uma experiência fantástica com a Gesul Gesso. Eles transformaram minha casa com soluções em drywall que otimizaram o espaço. A equipe foi pontual e muito organizada. Superou minhas expectativas!",
    time: "2 meses atrás"
  },
  {
    id: 5,
    name: "Fernando Costa",
    photo: IMAGES.testimonials.profile5,
    text: "Projeto executado com perfeição! Desde o primeiro atendimento até a conclusão, tudo foi muito bem explicado. O ambiente ficou lindo, e o melhor: sem sujeira excessiva durante a obra. Parabéns à equipe Gesul!",
    time: "4 meses atrás"
  },
  {
    id: 6,
    name: "Juliana Silveira",
    photo: IMAGES.testimonials.profile6,
    text: "Recomendo a Gesul para quem busca qualidade e comprometimento. Fizeram o forro da minha cozinha com um design personalizado. O resultado foi exatamente o que eu imaginava. Profissionais talentosos!",
    time: "1 mês atrás"
  },
  {
    id: 7,
    name: "Marcelo Rodrigues",
    photo: IMAGES.testimonials.profile7,
    text: "Contratei para instalar divisórias no meu consultório e fiquei muito satisfeito. A obra foi concluída antes do prazo e com acabamento de primeira. A Gesul é referência no mercado, com toda certeza!",
    time: "2 meses atrás"
  },
  {
    id: 8,
    name: "Patrícia Mendes",
    photo: IMAGES.testimonials.profile8,
    text: "Serviço de excelência! A reforma do meu apartamento ficou impecável com as soluções em drywall. O atendimento é personalizado e eles se preocupam com cada detalhe. Não tenho do que reclamar!",
    time: "3 meses atrás"
  },
  {
    id: 9,
    name: "Roberto Almeida",
    photo: IMAGES.testimonials.profile9,
    text: "Trabalho excepcional no steel frame do meu imóvel comercial. A estrutura ficou sólida e com excelente acabamento. A equipe técnica é muito qualificada e o atendimento pós-venda também é ótimo.",
    time: "5 meses atrás"
  },
  {
    id: 10,
    name: "Luiza Machado",
    photo: IMAGES.testimonials.profile10,
    text: "Empresa séria e comprometida. O projeto foi entregue conforme o combinado, sem surpresas no orçamento. Os profissionais são educados e o trabalho é limpo. Com certeza voltarei a contratar a Gesul!",
    time: "2 meses atrás"
  },
  {
    id: 11,
    name: "Eduardo Pereira",
    photo: IMAGES.testimonials.profile1,
    text: "Contratei a Gesul para divisórias no meu escritório e o resultado foi sensacional. Trabalho rápido e limpo, funcionários educados e o resultado final foi além das expectativas. Super recomendo!",
    time: "1 mês atrás"
  },
  {
    id: 12,
    name: "Mariana Silva",
    photo: IMAGES.testimonials.profile2,
    text: "Adorei o trabalho realizado pela Gesul na reforma da minha casa. Acabamento perfeito, profissionais comprometidos e um resultado final que deixou meu ambiente muito mais funcional e bonito.",
    time: "3 meses atrás"
  },
  {
    id: 13,
    name: "Carlos Ferreira",
    photo: IMAGES.testimonials.profile3,
    text: "A equipe da Gesul transformou meu apartamento com gesso e drywall. São profissionais sérios, que cumprem prazos e entregam com qualidade. O acabamento é impecável e a limpeza pós-obra foi excelente.",
    time: "2 meses atrás"
  },
  {
    id: 14,
    name: "Fernanda Oliveira",
    photo: IMAGES.testimonials.profile4,
    text: "Melhor empresa de drywall da região! Contratei para um projeto comercial e fiquei impressionada com a agilidade e precisão. Orçamento justo e o resultado ficou perfeito. Recomendo sem dúvidas.",
    time: "4 meses atrás"
  },
  {
    id: 15,
    name: "Leonardo Mendes",
    photo: IMAGES.testimonials.profile5,
    text: "A Gesul superou minhas expectativas. O forro da minha sala ficou incrível, com iluminação embutida que valorizou todo o ambiente. Profissionais competentes e atenciosos do início ao fim.",
    time: "2 meses atrás"
  },
  {
    id: 16,
    name: "Renata Soares",
    photo: IMAGES.testimonials.profile6,
    text: "Excelente atendimento desde o primeiro contato. O serviço foi realizado com cuidado e atenção aos detalhes. O acabamento ficou perfeito e o ambiente ficou muito mais bonito. Recomendo!",
    time: "3 meses atrás"
  },
  {
    id: 17,
    name: "Paulo Castro",
    photo: IMAGES.testimonials.profile7,
    text: "Contratei a Gesul para o forro de gesso da minha loja e eles me surpreenderam positivamente. Profissionais capacitados, trabalho limpo e o resultado final muito superior ao que eu esperava.",
    time: "1 mês atrás"
  },
  {
    id: 18,
    name: "Cristina Alves",
    photo: IMAGES.testimonials.profile8,
    text: "A reforma com drywall feita pela Gesul em meu consultório ficou perfeita. Ótimo atendimento, pontualidade e o trabalho foi entregue no prazo combinado. Empresa séria e competente.",
    time: "2 meses atrás"
  },
  {
    id: 19,
    name: "Rafael Gomes",
    photo: IMAGES.testimonials.profile9,
    text: "Serviço de qualidade superior! A equipe da Gesul foi muito profissional durante toda a obra. O projeto foi executado conforme planejado e o acabamento é impecável. Já recomendei para vários amigos.",
    time: "4 meses atrás"
  },
  {
    id: 20,
    name: "Natália Santos",
    photo: IMAGES.testimonials.profile10,
    text: "Ótima experiência com a Gesul! Realizaram o serviço no prazo combinado, com profissionais atenciosos e comprometidos. O acabamento ficou perfeito e o preço estava dentro do orçamento inicial.",
    time: "3 meses atrás"
  }
];

// Tipos para os componentes de animação
interface AnimatedSectionProps {
  children: ReactNode;
  className: string;
  id?: string; // Tornando id opcional
}


interface AccordionItemProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  imageUrl: string;
  imageAlt: string;
}

// Componente de animação reutilizável para seções
const AnimatedSection = ({ children, className, id }: AnimatedSectionProps) => {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};

// Componente para o menu de navegação
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  // Detectar scroll para alterar visual do menu
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detectar seção ativa
      const sections = [
        "inicio", "quem-somos", "servicos",
        "certificacoes", "clientes", "depoimentos", "contato"
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { title: "Início", href: "#inicio", id: "inicio" },
    { title: "Quem Somos", href: "#quem-somos", id: "quem-somos" },
    { title: "Serviços", href: "#servicos", id: "servicos" },
    { title: "Certificações", href: "#certificacoes", id: "certificacoes" },
    { title: "Clientes", href: "#clientes", id: "clientes" },
    { title: "Depoimentos", href: "#depoimentos", id: "depoimentos" },
    { title: "Contato", href: "#contato", id: "contato" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300 ${scrolled ? 'bg-gesul-green shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <motion.div
          className="w-40"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={IMAGES.logoWhite}
            alt="GESUL"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                className={`relative text-white font-medium transition-colors ${isActive ? 'text-gesul-orange' : 'hover:text-gesul-orange'}`}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {item.title}
                {isActive && (
                  <motion.div
                    className="absolute bottom-[-8px] left-0 w-full h-[3px] bg-gesul-orange rounded-full"
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </div>

        {/* Botão Menu Mobile */}
        <motion.button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </motion.button>

        {/* Menu Mobile */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden absolute top-full left-0 right-0 bg-gesul-green p-4 shadow-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-4">
                {menuItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      className={`text-white font-medium transition-colors ${isActive ? 'text-gesul-orange' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-center">
                        {isActive && <div className="w-1 h-5 bg-gesul-orange mr-2 rounded-full"></div>}
                        {item.title}
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botão WhatsApp */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="navbar_whatsapp"
          onClick={handleOutboundLinkClick}
          className="bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Phone className="w-4 h-4" />
          Fale Conosco
        </motion.a>
      </div>
    </nav>
  );
};

// Componente HeroSlideshow com Menu de Navegação
const HeroSlideshow: React.FC = () => {
  return (
    <div className="relative w-full h-[90vh] overflow-hidden" id="inicio">
      {/* Imagem estática para mobile em vez de vídeo */}
      <img
        src="/images/hero/slide1.jpg"
        alt="Gesul Gesso"
        className="absolute top-0 left-0 w-full h-full object-cover md:hidden"
      />

      {/* Vídeo apenas para desktop */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover hidden md:block"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero/slide1.jpg"
        preload="none"
      >
        <source src="/images/hero/20250227_1506_Sophisticated Construction Excellence_simple_compose_01jn49daxwft3svpyyn9nrrspa.mp4" type="video/mp4" />
        Seu navegador não suporta vídeos HTML5.
      </video>

      {/* Gradiente de sobreposição */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gesul-green via-black/50 to-black/70 backdrop-blur-[2px]"></div>

      <div className="relative z-10 h-full flex flex-col">
        <Navigation />

        <div className="container mx-auto px-4 flex flex-col justify-center items-start h-full text-white">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Do Básico ao Sofisticado, <br />
            <span className="text-gesul-orange">da Ideia à Obra</span> <br />
            Concluída
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl mb-8 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Soluções inteligentes e ágeis através da construção a seco.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <a
              href={whatsappUrl}
              onClick={handleOutboundLinkClick}
              data-cta="hero_whatsapp"
              className="bg-gesul-orange hover:bg-gesul-orange/90 text-white font-bold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105"
            >
              <FaWhatsapp className="mr-2" /> Solicitar Orçamento
            </a>
          </motion.div>
        </div>
      </div>

      {/* Indicadores de slides (ocultos, podem ser removidos) */}
      <div className="hidden absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
        {[...Array(4)].map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full bg-white bg-opacity-50`}
            aria-label={`Ir para slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};



// Componente para acordeões de serviços
const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon, children, imageUrl, imageAlt }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header do Acordeão (sempre visível) */}
      <div className="p-6">
        <div className="flex items-start">
          <div className="text-gesul-green mr-4">
            {icon}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
            <div className="relative">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="w-full h-48 object-cover rounded-lg"
              />
              {/* Overlay com botão */}
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="bg-gesul-orange text-white px-4 py-2 rounded-lg flex items-center">
                  {isOpen ? 'Ver menos' : 'Ver mais'} {isOpen ?
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg> :
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  }
                </button>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-4 text-gesul-green font-medium flex items-center hover:underline w-full justify-between"
        >
          <span className="flex items-center">
            Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
          </span>
          <span className="text-gray-500">
            {isOpen ?
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg> :
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            }
          </span>
        </button>
      </div>

      {/* Conteúdo Expandido */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-gray-100">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Componente de Formulário de Contato
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulação de envio
    setTimeout(() => {
      trackFormSubmitSuccess('contact_form'); // Dispara evento para o GTM
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
      <h4 className="font-semibold mb-6 flex items-center text-lg text-gesul-green">
        <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
          <Lightbulb className="w-5 h-5 text-gesul-orange mr-2" />
        </motion.div>
        Envie-nos seu projeto
      </h4>

      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center p-8 text-center bg-green-50 rounded-lg border border-green-100 min-h-[300px]"
        >
          <div className="bg-green-100 p-3 rounded-full mb-3">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-green-800 font-bold text-xl mb-2">Mensagem Enviada!</h3>
          <p className="text-green-600">Obrigado pelo contato.<br />Nossa equipe retornará em breve.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-gesul-orange focus:ring-1 focus:ring-gesul-orange outline-none transition-all bg-white"
              placeholder="Seu nome"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-gesul-orange focus:ring-1 focus:ring-gesul-orange outline-none transition-all bg-white"
              placeholder="(DDD) 99999-9999"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-gesul-orange focus:ring-1 focus:ring-gesul-orange outline-none transition-all bg-white"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Como podemos ajudar?</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-gesul-orange focus:ring-1 focus:ring-gesul-orange outline-none transition-all resize-none bg-white"
              placeholder="Descreva brevemente seu projeto ou necessidade..."
            />
          </div>

          <motion.button
            type="submit"
            disabled={status === 'submitting'}
            className={`w-full py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-2 text-white shadow-md transition-all mt-2 ${status === 'submitting' ? 'bg-gray-400 cursor-not-allowed' : 'bg-gesul-orange hover:bg-gesul-orange/90'}`}
            whileHover={status !== 'submitting' ? { scale: 1.02, boxShadow: "0 4px 6px rgba(0,0,0,0.1)" } : {}}
            whileTap={status !== 'submitting' ? { scale: 0.98 } : {}}
          >
            {status === 'submitting' ? (
              <>Enviando...</>
            ) : (
              <>Enviar Solicitação <ArrowRight className="w-5 h-5" /></>
            )}
          </motion.button>
        </form>
      )}
    </div>
  );
};

// Componente principal
function App() {
  const location = useLocation();

  // 1) Pageview SPA: avisa o GTM quando muda a rota
  useEffect(() => {
    dlPush({
      event: "spa_page_view",
      page_path: location.pathname + location.search,
    });
  }, [location.pathname, location.search]);

  // 2) Captura cliques em CTAs e WhatsApp via delegação de evento
  useEffect(() => {
    const onClickCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const el = target.closest("[data-cta], a[href], button") as HTMLElement | null;
      if (!el) return;

      const ctaName = el.getAttribute("data-cta") || "";
      const href = (el.getAttribute("href") || "").trim();
      const text = (el.textContent || "").trim().slice(0, 120);

      // Regra para WhatsApp por URL
      const isWhatsapp =
        href.includes("wa.me/") ||
        href.includes("api.whatsapp.com/") ||
        href.includes("whatsapp.com/");

      // Se for CTA marcado, manda evento genérico de CTA
      if (ctaName) {
        dlPush({
          event: "cta_click",
          cta_name: ctaName,
          cta_text: text,
          cta_href: href,
        });
      }

      // Se for WhatsApp, manda evento específico
      if (isWhatsapp) {
        dlPush({
          event: "whatsapp_click",
          cta_name: ctaName || "whatsapp",
          cta_text: text,
          cta_href: href,
        });
      }
    };

    document.addEventListener("click", onClickCapture, true);
    return () => document.removeEventListener("click", onClickCapture, true);
  }, []);
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section com Vídeo - Ajustado para 90vh */}
      <header id="inicio" className="relative h-[90vh]">
        <HeroSlideshow />
      </header>

      {/* Quem Somos Section */}
      <AnimatedSection id="quem-somos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-4xl font-bold mb-8 text-gesul-green"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              QUEM SOMOS
            </motion.h2>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Gesul Gesso e Pintura</h3>
            <p className="text-gray-600 mb-6">
              Somos especialistas em gesso acartonado, steel frame e pintura, dedicados a oferecer soluções inteligentes e ágeis através da construção a seco. Nosso compromisso é transformar expectativas em resultados com qualidade e transparência.
            </p>

            {/* Missão, Visão e Valores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {/* Card Missão */}
              <motion.div
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-green"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gesul-green/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                    <Target className="w-7 h-7 text-gesul-green" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold mb-3">Missão</h3>
                <p className="text-gray-600">
                  Oferecer soluções inteligentes e de alta qualidade em gesso acartonado e pintura, realizando cada projeto com eficiência e integridade.
                </p>
              </motion.div>

              {/* Card Visão */}
              <motion.div
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-orange"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gesul-orange/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                    <Eye className="w-7 h-7 text-gesul-orange" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold mb-3">Visão</h3>
                <p className="text-gray-600">
                  Ser reconhecida como referência em Santa Maria e região, destacando-se pelo compromisso com a excelência, inovação e satisfação do cliente.
                </p>
              </motion.div>

              {/* Card Valores */}
              <motion.div
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-green"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gesul-green/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                    <Heart className="w-7 h-7 text-gesul-green" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold mb-3">Valores</h3>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    </motion.div>
                    <span>Transparência: Clareza em todos os processos</span>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    </motion.div>
                    <span>Trabalho em Equipe: Esforço colaborativo</span>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    </motion.div>
                    <span>Inovação: Tecnologias avançadas</span>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    </motion.div>
                    <span>Comprometimento: Dedicação em entregar soluções</span>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    </motion.div>
                    <span>Seriedade: Postura ética e profissional</span>
                  </li>
                </ul>
              </motion.div>
            </div>

            <div className="flex flex-wrap gap-4 mb-6 mt-8">
              {['Qualidade', 'Pontualidade', 'Inovação', 'Eficiência'].map((value, index) => (
                <motion.span
                  key={value}
                  className="bg-gray-100 text-gray-800 px-4 py-2 rounded-full flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div whileHover={{ scale: 1.3, rotate: 15 }} transition={{ duration: 0.2 }}>
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </motion.div>
                  {value}
                </motion.span>
              ))}
            </div>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOutboundLinkClick}
              data-cta="quem_somos_whatsapp_btn"
              className="bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-3 rounded-lg text-sm font-semibold inline-block mt-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Solicitar Orçamento
            </motion.a>
          </div>
        </div>
      </AnimatedSection>

      {/* Serviços Section */}
      <AnimatedSection className="py-20 bg-gray-50" id="servicos">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-6">Nossos Serviços</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            Gesso acartonado e drywall são o coração da Gesul. Também entregamos pintura profissional e estruturas em steel frame para completar o ciclo da obra com alta performance.
          </p>

          {/* Serviços Destaque */}
          <div className="mb-16">
            {/* Gesso Acartonado & Drywall Destaque */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-10">
              <div className="flex flex-col lg:flex-row">
                <div className="p-8 lg:p-12 lg:w-1/2 flex flex-col justify-center">
                  <h4 className="text-2xl font-bold text-gesul-green mb-4 flex items-center">
                    <Layers className="w-8 h-8 mr-2" /> Gesso Acartonado & Drywall
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Forros, divisórias e soluções decorativas sob medida para acelerar a entrega da sua obra com acabamento premium e zero dor de cabeça nas campanhas de tráfego.
                  </p>

                  <h5 className="font-semibold text-gesul-green mb-3">Resultados para o seu projeto:</h5>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Acabamentos de alto padrão para ambientes residenciais e corporativos</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Montagem rápida, limpa e perfeita para obras com cronograma apertado</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Shield className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Isolamento termoacústico certificado para conforto e performance</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Target className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Projetos personalizados, com consultoria da equipe Gesul do briefing à entrega</span>
                    </li>
                  </ul>

                  <h5 className="font-semibold text-gesul-green mb-3">Aplicações mais buscadas:</h5>
                  <p className="text-gray-600 mb-6">
                    Forros e sancas iluminadas, divisórias acústicas, nichos, revestimentos 3D e shafts técnicos prontos para inspeção.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 items-center">
                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleOutboundLinkClick}
                      data-cta="servicos_drywall_whatsapp_btn"
                      className="bg-gesul-orange text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaWhatsapp className="mr-2" /> Quero um orçamento rápido
                    </motion.a>
                    <a
                      href="#contato"
                      className="inline-flex items-center text-gesul-green font-semibold"
                    >
                      Conhecer soluções completas
                    </a>
                  </div>
                </div>

                <div className="lg:w-1/2 relative overflow-hidden h-72 lg:h-auto min-h-[320px]">
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={{
                      scale: [1, 1.05, 1],
                      transition: { duration: 18, repeat: Infinity, ease: "linear" }
                    }}
                  >
                    <img
                      src={IMAGES.servicos.drywall}
                      alt="Projeto em gesso acartonado e drywall"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Pintura - Lixamento Zero Pó Destaque */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-10">
              <div className="flex flex-col lg:flex-row-reverse">
                {/* Conteúdo do Lixamento Zero Pó */}
                <div className="p-8 lg:p-10 lg:w-1/2">
                  <h4 className="text-2xl font-bold text-gesul-green mb-4 flex items-center">
                    <Paintbrush className="w-8 h-8 mr-2" /> Pintura – Lixamento Zero Pó
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Diferenciais do método Lixamento Zero Pó — perfeito para destacar nos anúncios um acabamento profissional, sem sujeira e com entrega acelerada.
                  </p>

                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Processo até 7x mais rápido</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Zero poeira, garantindo um ambiente limpo e saudável</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Acabamento impecável e uniforme</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Menos interrupções e maior agilidade na obra</span>
                    </li>
                  </ul>

                  <div className="mt-6">
                    <a href="#contato" className="inline-flex items-center bg-gesul-green text-white py-2 px-4 rounded-md hover:bg-gesul-green/80 transition-colors">
                      <MessageCircle className="w-4 h-4 mr-2" /> Solicitar orçamento
                    </a>
                  </div>
                </div>

                {/* Imagem do Lixamento com efeito keyburn */}
                <div className="lg:w-1/2 relative overflow-hidden h-80 lg:h-auto">
                  <AnimatePresence>
                    {IMAGES.servicos.lixamento.map((src, index) => (
                      <motion.div
                        key={index}
                        className="absolute inset-0 w-full h-full"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 1,
                          scale: [1, 1.05],
                          transition: {
                            opacity: { duration: 1 },
                            scale: { duration: 6, ease: "linear" }
                          }
                        }}
                        exit={{ opacity: 0, transition: { duration: 1 } }}
                        transition={{ duration: 0.5 }}
                      >
                        <img
                          src={src}
                          alt={`Lixamento Zero Pó ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Steel Frame Destaque */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                {/* Conteúdo do Steel Frame */}
                <div className="p-8 lg:w-1/2">
                  <h4 className="text-2xl font-bold text-gesul-green mb-4 flex items-center">
                    <Grid className="w-8 h-8 mr-2" /> Steel Frame
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Estruturas em aço galvanizado para obras escaláveis, com controle de qualidade a cada fase e previsibilidade de custos—perfeito para empreendimentos que precisam de argumento forte nos anúncios.
                  </p>

                  <h5 className="font-semibold text-gesul-green mb-3">Diferenciais:</h5>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Obras até 60% mais rápidas</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Sistema sustentável, com redução de resíduos</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Volume2 className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Excelente isolamento térmico e acústico</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange">
                        <Shield className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700">Estruturas resistentes e de alta precisão técnica</span>
                    </li>
                  </ul>

                  <h5 className="font-semibold text-gesul-green mb-3">Aplicações:</h5>
                  <p className="text-gray-600 mb-6">
                    Casas modulares, ampliações comerciais e fachadas contemporâneas prontos para licenciamento.
                  </p>

                  <div className="mt-6">
                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleOutboundLinkClick}
                      data-cta="servicos_steelframe_whatsapp_btn"
                      className="bg-gesul-orange text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaWhatsapp className="mr-2" /> Agendar uma consultoria técnica
                    </motion.a>
                  </div>
                </div>

                {/* Imagem do Steel Frame com efeito keyburn */}
                <div className="lg:w-1/2 relative overflow-hidden h-80 lg:h-auto">
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={{
                      scale: [1, 1.05, 1],
                      transition: { duration: 20, repeat: Infinity, ease: "linear" }
                    }}
                  >
                    <img
                      src={IMAGES.servicos.steelframe}
                      alt="Steel Frame"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Todos os Serviços - Grid */}
          <h3 className="text-2xl font-bold text-center mb-10">Outros Serviços</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Serviço 1 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={IMAGES.servicos.forro}
                srcSet={`${IMAGES.servicos.forro} 800w, ${IMAGES.servicos.forro.replace('.jpg', '-mobile.jpg') || IMAGES.servicos.forro} 400w`}
                sizes="(max-width: 768px) 400px, 800px"
                alt="Forros"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Forros
                </motion.h3>
                <motion.p
                  className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 px-4 text-center"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                  Acabamentos perfeitos para tetos
                </motion.p>
              </div>
            </motion.div>

            {/* Serviço 2 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={IMAGES.servicos.parede}
                srcSet={`${IMAGES.servicos.parede} 800w, ${IMAGES.servicos.parede.replace('.png', '-mobile.png') || IMAGES.servicos.parede} 400w`}
                sizes="(max-width: 768px) 400px, 800px"
                alt="Paredes"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Paredes
                </motion.h3>
                <motion.p
                  className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 px-4 text-center"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                  Soluções modernas em Drywall
                </motion.p>
              </div>
            </motion.div>

            {/* Serviço 3 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.sanca} alt="Sancas" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Sancas
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 4 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.moldura} alt="Molduras" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Molduras
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 5 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.nicho} alt="Nichos" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Nichos
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 6 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.shaft} alt="Shafts" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Shafts
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 7 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.visor} alt="Visores" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Visores
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 8 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.divisorias} alt="Divisórias" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Divisórias
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 9 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.closet} alt="Closets" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Closets
                </motion.h3>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 bg-white border border-gesul-green/20 rounded-2xl shadow-lg p-8 md:p-10">
            <div className="grid md:grid-cols-[2fr,1fr] gap-8 items-start">
              <div>
                <h3 className="text-2xl font-bold text-gesul-green mb-4">Campanha no ar com resposta imediata</h3>
                <p className="text-gray-600 mb-6">
                  Dispare seus anúncios com a certeza de que a Gesul responde rápido, envia orçamento digital e apresenta portfólio completo de gesso acartonado, pintura e steel frame.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <motion.span className="text-gesul-orange mr-3 mt-[2px]" whileHover={{ scale: 1.2 }}>
                      <CheckCircle2 className="w-4 h-4" />
                    </motion.span>
                    Captação dedicada para leads de campanhas e WhatsApp comercial ativo 7 dias por semana.
                  </li>
                  <li className="flex items-start">
                    <motion.span className="text-gesul-orange mr-3 mt-[2px]" whileHover={{ scale: 1.2 }}>
                      <CheckCircle2 className="w-4 h-4" />
                    </motion.span>
                    Relatórios de acompanhamento para você medir o ROI de cada segmento atendido.
                  </li>
                  <li className="flex items-start">
                    <motion.span className="text-gesul-orange mr-3 mt-[2px]" whileHover={{ scale: 1.2 }}>
                      <CheckCircle2 className="w-4 h-4" />
                    </motion.span>
                    Equipe técnica preparada para visitas, medições e projetos aprovados em tempo recorde.
                  </li>
                </ul>
              </div>

              <div className="bg-gesul-green text-white rounded-2xl p-6 flex flex-col items-start gap-4">
                <p className="text-lg font-semibold">Quer lançar sua campanha agora?</p>
                <p className="text-sm text-white/80">
                  Receba materiais de apoio e uma proposta comercial completa em poucas horas.
                </p>
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOutboundLinkClick}
                  data-cta="servicos_campanha_whatsapp_btn"
                  className="inline-flex items-center bg-white text-gesul-green font-semibold px-5 py-3 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaWhatsapp className="mr-2" /> Falar com especialista agora
                </motion.a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 hidden">
            {/* Serviço 10 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.pvc} alt="PVC" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  PVC
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 11 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.gessoDetalhe} alt="Gesso Detalhe" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Gesso Detalhe
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 12 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.drywall} alt="Drywall" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Drywall
                </motion.h3>
              </div>
            </motion.div>

            {/* Serviço 13 */}
            <motion.div
              className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <img src={IMAGES.servicos.painelGesso} alt="Painel Gesso" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <motion.h3
                  className="text-white text-xl font-bold text-center"
                  initial={{ y: 0 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Painel Gesso
                </motion.h3>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Diferenciais da Gesul Section */}
      <AnimatedSection className="py-20 bg-white" id="diferenciais">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Diferenciais da Gesul</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            Entregamos mais do que serviços: oferecemos soluções que transformam espaços com eficiência e qualidade superior.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Vantagem 1 */}
            <motion.div
              className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <Clock className="w-10 h-10 text-gesul-orange relative z-10" />
                  <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gesul-green">Rapidez na Instalação</h3>
              <p className="text-gray-600 leading-relaxed">
                Projetos concluídos em menor tempo com alta qualidade.
              </p>
            </motion.div>

            {/* Vantagem 2 */}
            <motion.div
              className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <Building2 className="w-10 h-10 text-gesul-orange relative z-10" />
                  <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gesul-green">Versatilidade</h3>
              <p className="text-gray-600 leading-relaxed">
                Soluções adaptáveis a diversos projetos e necessidades.
              </p>
            </motion.div>

            {/* Vantagem 3 */}
            <motion.div
              className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <Shield className="w-10 h-10 text-gesul-orange relative z-10" />
                  <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gesul-green">Segurança</h3>
              <p className="text-gray-600 leading-relaxed">
                Materiais resistentes a impactos, umidade e fogo.
              </p>
            </motion.div>

            {/* Vantagem 4 */}
            <motion.div
              className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <Sparkles className="w-10 h-10 text-gesul-orange relative z-10" />
                  <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gesul-green">Acabamento Premium</h3>
              <p className="text-gray-600 leading-relaxed">
                Acabamento estético superior e personalizado.
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 bg-gray-50" id="certificacoes">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Participação em Cursos e Eventos</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            Valorizamos a conexão com o mercado e a troca de conhecimentos. Por isso, estamos sempre presentes em cursos e eventos importantes do setor.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Curso 1 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={IMAGES.cursos.steel}
                  alt="Curso Steel Frame 360°"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">Curso Steel Frame 360°</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    São Paulo
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Participamos do curso intensivo Steel Frame 360°, um programa de 40 horas focado em técnicas avançadas de construção em Light Steel Frame, Drywall e gestão de obras.
                </p>
                <p className="text-gray-600 mb-4">
                  Durante uma semana, exploramos as mais recentes inovações e práticas sustentáveis do setor, adquirindo conhecimentos essenciais para projetos de construção a seco.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">40 horas</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Técnicas Avançadas</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Gestão de Obras</span>
                </div>
              </div>
            </motion.div>

            {/* Curso 2 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={IMAGES.cursos.enics}
                  alt="ENICS - Evento de Inovação para Construção a Seco"
                  className="w-full h-full object-cover object-[center_33%]"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">ENICS</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    São Paulo
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Marcamos presença no ENICS, o maior evento de inovação para construção a seco em São Paulo.
                </p>
                <p className="text-gray-600 mb-4">
                  O evento foi uma oportunidade de absorver as últimas tendências tecnológicas e sustentáveis, agregando valor aos projetos com soluções mais avançadas e eficazes.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Inovação na Construção</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Tendências Tecnológicas</span>
                </div>
              </div>
            </motion.div>

            {/* Curso 3 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={IMAGES.cursos.construsul}
                  alt="Construsul - Feira de Construção Civil"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">Construsul</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    Porto Alegre
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Estivemos na Construsul, em Porto Alegre, um dos eventos mais relevantes para a construção civil.
                </p>
                <p className="text-gray-600 mb-4">
                  O encontro proporcionou novas ideias e inovações, contribuindo para a busca constante por serviços completos e de alta qualidade.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Construção Civil</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Inovações</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold mb-4">Principais benefícios dos cursos e eventos</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Layers className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Técnicas Avançadas</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Target className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Inovação</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Eye className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Tendências do Mercado</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Heart className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Qualidade Garantida</p>
              </div>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOutboundLinkClick}
              data-cta="certificacoes_whatsapp_btn"
              className="bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center mt-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp className="mr-2" /> Entre em contato e conheça mais sobre nossos serviços e soluções!
            </motion.a>
          </div>
        </div>
      </AnimatedSection>


      {/* Clientes Section */}
      <AnimatedSection className="py-20 bg-gray-50" id="clientes">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-12">Nossos Clientes</h2>

          {/* Carrossel de Clientes */}
          <div className="relative max-w-5xl mx-auto overflow-hidden py-8">
            <div className="flex">
              <motion.div
                className="flex items-center gap-12"
                animate={{ x: [0, -1500] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "linear"
                }}
              >
                {/* Duplicamos os logos para criar efeito de loop infinito */}
                {[...Object.entries(IMAGES.clients), ...Object.entries(IMAGES.clients), ...Object.entries(IMAGES.clients)].map(([key, src], index) => (
                  <div
                    key={`${key}-${index}`}
                    className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-28 w-52 shrink-0"
                  >
                    <motion.img
                      src={src}
                      alt={`Cliente ${key}`}
                      className="max-h-16 max-w-36 object-contain"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </AnimatedSection>


      {/* Depoimentos Section */}
      <AnimatedSection className="py-20 bg-white" id="depoimentos">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">O que nossos clientes dizem</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            A satisfação de nossos clientes é nossa maior recompensa.
          </p>

          {/* Carrossel de Depoimentos */}
          <div className="relative max-w-5xl mx-auto overflow-hidden py-8 px-4">
            <div className="flex">
              <motion.div
                className="flex items-center gap-6"
                animate={{ x: [0, -4800] }}
                transition={{
                  duration: 80,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "linear"
                }}
              >
                {/* Duplicamos os depoimentos para criar efeito de loop infinito */}
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                  <motion.div
                    key={`${testimonial.id}-${index}`}
                    className="bg-white p-6 rounded-lg shadow-md border border-gray-100 w-80 shrink-0"
                    whileHover={{ y: -8, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.photo}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-gesul-orange"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const nextEl = target.nextElementSibling as HTMLElement;
                          if (nextEl) nextEl.style.display = 'flex';
                        }}
                      />
                      <div
                        className="w-12 h-12 bg-gesul-orange/20 rounded-full flex items-center justify-center text-gesul-orange font-bold text-xl mr-4"
                        style={{ display: 'none' }}
                      >
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <div className="flex text-yellow-400">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-4 h-24 overflow-hidden">
                      "{testimonial.text}"
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.time} via Google</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <motion.a
              href="https://www.google.com/search?q=gesul+gesso&sca_esv=563660002&rlz=1C5CHFA_enBR1143BR1145&ei=0xAqZbugFYzN1sQPm5ShuA4&ved=0ahUKEwi7k6-8_p2CAxWMppUCHRtKCOcQ4dUDCBA&uact=5&oq=gesul+gesso&gs_lp=Egxnd3Mtd2l6LXNlcnAiC2dlc3VsIGdlc3NvMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeSIkdUIUEWIUPcAF4AZABAJgBjgGgAc0HqgEDMC44uAEDyAEA-AEBwgIKEAAYRxjWBBiwA8ICBRAhGKABiAYBkAYI&sclient=gws-wiz-serp#lrd=0x9503caf9ab7fc751:0x88e9c6018a52cf8d,1,,,,"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOutboundLinkClick}
              data-cta="depoimentos_google_reviews_btn"
              className="bg-gesul-orange text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Ver todas as avaliações no Google
            </motion.a>
          </div>
        </div>
      </AnimatedSection>

      {/* Contato Section */}
      <AnimatedSection className="py-20 bg-white" id="contato">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-center mb-12">Fale Conosco</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gesul-green">Contato</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <Phone className="w-5 h-5 text-gesul-orange mr-3 mt-1" />
                    </motion.div>
                    <div>
                      <h4 className="font-medium">Telefone</h4>
                      <p className="text-gray-600">(55) 9716-4495</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <MessageCircle className="w-5 h-5 text-gesul-orange mr-3 mt-1" />
                    </motion.div>
                    <div>
                      <h4 className="font-medium">E-mail</h4>
                      <p className="text-gray-600">contato@gesulgesso.com.br</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <FaInstagram className="w-5 h-5 text-gesul-orange mr-3 mt-1" />
                    </motion.div>
                    <div>
                      <h4 className="font-medium">Instagram</h4>
                      <a
                        href="https://www.instagram.com/gessogesul/?hl=pt-br"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleOutboundLinkClick}
                        className="text-gray-600 hover:text-gesul-green"
                      >
                        @gessogesul
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                      <FaFacebook className="w-5 h-5 text-gesul-orange mr-3 mt-1" />
                    </motion.div>
                    <div>
                      <h4 className="font-medium">Facebook</h4>
                      <a
                        href="https://www.facebook.com/gessogesul?locale=pt_BR"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleOutboundLinkClick}
                        className="text-gray-600 hover:text-gesul-green"
                      >
                        @gessogesul
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gesul-green">Solicite um Orçamento</h3>
                <p className="text-gray-600 mb-6">
                  Entre em contato conosco para um orçamento personalizado. Nosso time técnico está pronto para atender suas necessidades.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>


      {/* Footer */}
      <footer className="bg-gesul-green text-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <img
                src={IMAGES.logoWhite}
                alt="GESUL"
                className="h-12 w-auto"
              />
            </div>
            <div className="text-center md:text-right">
              <p>© 2024 GESUL Gesso e Pintura. Todos os direitos reservados.</p>
              <p className="mt-2 text-sm text-white text-opacity-80">
                CNPJ: 29.850.651/0001-52
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleOutboundLinkClick}
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <FaWhatsapp className="text-2xl" />
      </motion.a>
    </div>
  );
}

export default App;
