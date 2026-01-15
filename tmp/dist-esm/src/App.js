import React, { useEffect, useState } from 'react';
import { Phone, CheckCircle2, ArrowRight, Building2, Shield, Clock, Sparkles, Lightbulb, Volume2, Paintbrush, Grid, Layers, MessageCircle, Target, Eye, Heart } from 'lucide-react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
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
    drywall: "/images/servicos/drywall/instalacao.jpg",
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
        drywall: "/images/servicos/drywall/instalacao.jpg",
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
const OUTBOUND_CONVERSION_ATTRIBUTES = {
    'data-conversion-value': '1',
    'data-conversion-currency': 'BRL'
};
// Handler genérico para links externos: dispara evento de conversão antes de navegar
const handleOutboundLinkClick = (event) => {
    const target = event.currentTarget;
    const gtagSendEvent = window.gtagSendEvent;
    if (typeof gtagSendEvent === 'function') {
        event.preventDefault();
        gtagSendEvent({
            url: target.href,
            value: target.dataset.conversionValue,
            currency: target.dataset.conversionCurrency,
            send_to: target.dataset.sendTo,
            eventName: target.dataset.eventName,
            sourceElement: target
        });
    }
};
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
// Componente de animação reutilizável para seções
const AnimatedSection = ({ children, className, id }) => {
    const controls = useAnimation();
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [controls, isInView]);
    return (React.createElement(motion.section, { id: id, ref: ref, initial: "hidden", animate: controls, variants: {
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
        }, className: className }, children));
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
            }
            else {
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
    return (React.createElement("nav", { className: `fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300 ${scrolled ? 'bg-gesul-green shadow-lg' : 'bg-transparent'}` },
        React.createElement("div", { className: "container mx-auto px-4 flex items-center justify-between" },
            React.createElement(motion.div, { className: "w-40", whileHover: { scale: 1.05 }, transition: { duration: 0.2 } },
                React.createElement("img", { src: IMAGES.logoWhite, alt: "GESUL", className: "w-full h-auto" })),
            React.createElement("div", { className: "hidden md:flex items-center space-x-8" }, menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (React.createElement(motion.a, { key: item.id, href: item.href, className: `relative text-white font-medium transition-colors ${isActive ? 'text-gesul-orange' : 'hover:text-gesul-orange'}`, whileHover: { y: -2 }, transition: { duration: 0.2 } },
                    item.title,
                    isActive && (React.createElement(motion.div, { className: "absolute bottom-[-8px] left-0 w-full h-[3px] bg-gesul-orange rounded-full", layoutId: "activeIndicator", transition: { type: 'spring', stiffness: 380, damping: 30 } }))));
            })),
            React.createElement(motion.button, { className: "md:hidden text-white p-2", onClick: () => setIsOpen(!isOpen), whileTap: { scale: 0.9 } }, isOpen ? (React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))) : (React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 12h16M4 18h16" })))),
            React.createElement(AnimatePresence, null, isOpen && (React.createElement(motion.div, { className: "md:hidden absolute top-full left-0 right-0 bg-gesul-green p-4 shadow-lg", initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.3 } },
                React.createElement("div", { className: "flex flex-col space-y-4" }, menuItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (React.createElement(motion.a, { key: item.id, href: item.href, className: `text-white font-medium transition-colors ${isActive ? 'text-gesul-orange' : ''}`, onClick: () => setIsOpen(false) },
                        React.createElement("div", { className: "flex items-center" },
                            isActive && React.createElement("div", { className: "w-1 h-5 bg-gesul-orange mr-2 rounded-full" }),
                            item.title)));
                }))))),
            React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                React.createElement(Phone, { className: "w-4 h-4" }),
                "Fale Conosco"))));
};
// Componente HeroSlideshow com Menu de Navegação
const HeroSlideshow = () => {
    return (React.createElement("div", { className: "relative w-full h-[90vh] overflow-hidden", id: "inicio" },
        React.createElement("img", { src: "/images/hero/slide1.jpg", alt: "Gesul Gesso", className: "absolute top-0 left-0 w-full h-full object-cover md:hidden" }),
        React.createElement("video", { className: "absolute top-0 left-0 w-full h-full object-cover hidden md:block", autoPlay: true, muted: true, loop: true, playsInline: true, poster: "/images/hero/slide1.jpg", preload: "none" },
            React.createElement("source", { src: "/images/hero/20250227_1506_Sophisticated Construction Excellence_simple_compose_01jn49daxwft3svpyyn9nrrspa.mp4", type: "video/mp4" }),
            "Seu navegador n\u00E3o suporta v\u00EDdeos HTML5."),
        React.createElement("div", { className: "absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gesul-green via-black/50 to-black/70 backdrop-blur-[2px]" }),
        React.createElement("div", { className: "relative z-10 h-full flex flex-col" },
            React.createElement(Navigation, null),
            React.createElement("div", { className: "container mx-auto px-4 flex flex-col justify-center items-start h-full text-white" },
                React.createElement(motion.h1, { className: "text-5xl md:text-6xl font-bold mb-4 leading-tight", initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.2 } },
                    "Do B\u00E1sico ao Sofisticado, ",
                    React.createElement("br", null),
                    React.createElement("span", { className: "text-gesul-orange" }, "da Ideia \u00E0 Obra"),
                    " ",
                    React.createElement("br", null),
                    "Conclu\u00EDda"),
                React.createElement(motion.p, { className: "text-xl md:text-2xl mb-8 max-w-xl", initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.4 } }, "Solu\u00E7\u00F5es inteligentes e \u00E1geis atrav\u00E9s da constru\u00E7\u00E3o a seco."),
                React.createElement(motion.div, { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.6 } },
                    React.createElement("a", { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, onClick: handleOutboundLinkClick, className: "bg-gesul-orange hover:bg-gesul-orange/90 text-white font-bold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105" },
                        React.createElement(FaWhatsapp, { className: "mr-2" }),
                        " Solicitar Or\u00E7amento")))),
        React.createElement("div", { className: "hidden absolute bottom-6 left-0 right-0 flex justify-center space-x-2" }, [...Array(4)].map((_, i) => (React.createElement("button", { key: i, className: `w-3 h-3 rounded-full bg-white bg-opacity-50`, "aria-label": `Ir para slide ${i + 1}` }))))));
};
// Componente para acordeões de serviços
const AccordionItem = ({ title, icon, children, imageUrl, imageAlt }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (React.createElement("div", { className: "bg-white rounded-lg shadow-md overflow-hidden" },
        React.createElement("div", { className: "p-6" },
            React.createElement("div", { className: "flex items-start" },
                React.createElement("div", { className: "text-gesul-green mr-4" }, icon),
                React.createElement("div", { className: "flex-1" },
                    React.createElement("h3", { className: "text-xl font-semibold mb-2 text-gray-800" }, title),
                    React.createElement("div", { className: "relative" },
                        React.createElement("img", { src: imageUrl, alt: imageAlt, className: "w-full h-48 object-cover rounded-lg" }),
                        React.createElement("div", { className: "absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg" },
                            React.createElement("button", { onClick: () => setIsOpen(!isOpen), className: "bg-gesul-orange text-white px-4 py-2 rounded-lg flex items-center" },
                                isOpen ? 'Ver menos' : 'Ver mais',
                                " ",
                                isOpen ?
                                    React.createElement("svg", { className: "w-4 h-4 ml-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                                        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 15l7-7 7 7" })) :
                                    React.createElement("svg", { className: "w-4 h-4 ml-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                                        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }))))))),
            React.createElement("button", { onClick: () => setIsOpen(!isOpen), className: "mt-4 text-gesul-green font-medium flex items-center hover:underline w-full justify-between" },
                React.createElement("span", { className: "flex items-center" },
                    "Saiba mais ",
                    React.createElement(ArrowRight, { className: "w-4 h-4 ml-1" })),
                React.createElement("span", { className: "text-gray-500" }, isOpen ?
                    React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 15l7-7 7 7" })) :
                    React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }))))),
        React.createElement(AnimatePresence, null, isOpen && (React.createElement(motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: { duration: 0.3 }, className: "overflow-hidden" },
            React.createElement("div", { className: "px-6 pb-6 pt-2 border-t border-gray-100" }, children))))));
};
// Componente principal
function App() {
    return (React.createElement("div", { className: "min-h-screen bg-white" },
        React.createElement("header", { id: "inicio", className: "relative h-[90vh]" },
            React.createElement(HeroSlideshow, null)),
        React.createElement(AnimatedSection, { id: "quem-somos", className: "py-20 bg-white" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("div", { className: "max-w-4xl mx-auto text-center" },
                    React.createElement(motion.h2, { className: "text-4xl font-bold mb-8 text-gesul-green", initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.7 } }, "QUEM SOMOS"),
                    React.createElement("h3", { className: "text-2xl font-semibold mb-4 text-gray-800" }, "Gesul Gesso e Pintura"),
                    React.createElement("p", { className: "text-gray-600 mb-6" }, "Somos especialistas em gesso acartonado, steel frame e pintura, dedicados a oferecer solu\u00E7\u00F5es inteligentes e \u00E1geis atrav\u00E9s da constru\u00E7\u00E3o a seco. Nosso compromisso \u00E9 transformar expectativas em resultados com qualidade e transpar\u00EAncia."),
                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-10" },
                        React.createElement(motion.div, { className: "bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-green", whileHover: { y: -5 }, transition: { duration: 0.2 } },
                            React.createElement("div", { className: "bg-gesul-green/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto" },
                                React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                    React.createElement(Target, { className: "w-7 h-7 text-gesul-green" }))),
                            React.createElement("h3", { className: "text-xl font-bold mb-3" }, "Miss\u00E3o"),
                            React.createElement("p", { className: "text-gray-600" }, "Oferecer solu\u00E7\u00F5es inteligentes e de alta qualidade em gesso acartonado e pintura, realizando cada projeto com efici\u00EAncia e integridade.")),
                        React.createElement(motion.div, { className: "bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-orange", whileHover: { y: -5 }, transition: { duration: 0.2 } },
                            React.createElement("div", { className: "bg-gesul-orange/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto" },
                                React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                    React.createElement(Eye, { className: "w-7 h-7 text-gesul-orange" }))),
                            React.createElement("h3", { className: "text-xl font-bold mb-3" }, "Vis\u00E3o"),
                            React.createElement("p", { className: "text-gray-600" }, "Ser reconhecida como refer\u00EAncia em Santa Maria e regi\u00E3o, destacando-se pelo compromisso com a excel\u00EAncia, inova\u00E7\u00E3o e satisfa\u00E7\u00E3o do cliente.")),
                        React.createElement(motion.div, { className: "bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-green", whileHover: { y: -5 }, transition: { duration: 0.2 } },
                            React.createElement("div", { className: "bg-gesul-green/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto" },
                                React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                    React.createElement(Heart, { className: "w-7 h-7 text-gesul-green" }))),
                            React.createElement("h3", { className: "text-xl font-bold mb-3" }, "Valores"),
                            React.createElement("ul", { className: "text-gray-600 space-y-2" },
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4 text-gesul-green mr-2 mt-1" })),
                                    React.createElement("span", null, "Transpar\u00EAncia: Clareza em todos os processos")),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4 text-gesul-green mr-2 mt-1" })),
                                    React.createElement("span", null, "Trabalho em Equipe: Esfor\u00E7o colaborativo")),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4 text-gesul-green mr-2 mt-1" })),
                                    React.createElement("span", null, "Inova\u00E7\u00E3o: Tecnologias avan\u00E7adas")),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4 text-gesul-green mr-2 mt-1" })),
                                    React.createElement("span", null, "Comprometimento: Dedica\u00E7\u00E3o em entregar solu\u00E7\u00F5es")),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4 text-gesul-green mr-2 mt-1" })),
                                    React.createElement("span", null, "Seriedade: Postura \u00E9tica e profissional"))))),
                    React.createElement("div", { className: "flex flex-wrap gap-4 mb-6 mt-8" }, ['Qualidade', 'Pontualidade', 'Inovação', 'Eficiência'].map((value, index) => (React.createElement(motion.span, { key: value, className: "bg-gray-100 text-gray-800 px-4 py-2 rounded-full flex items-center gap-2", initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { delay: index * 0.1 } },
                        React.createElement(motion.div, { whileHover: { scale: 1.3, rotate: 15 }, transition: { duration: 0.2 } },
                            React.createElement(CheckCircle2, { className: "w-4 h-4 text-green-600" })),
                        value)))),
                    React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-3 rounded-lg text-sm font-semibold inline-block mt-4", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } }, "Solicitar Or\u00E7amento")))),
        React.createElement(AnimatedSection, { className: "py-20 bg-gray-50", id: "servicos" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("h2", { className: "text-4xl font-bold text-center mb-6" }, "Nossos Servi\u00E7os"),
                React.createElement("p", { className: "text-gray-600 text-center max-w-3xl mx-auto mb-12" }, "Gesso acartonado e drywall s\u00E3o o cora\u00E7\u00E3o da Gesul. Tamb\u00E9m entregamos pintura profissional e estruturas em steel frame para completar o ciclo da obra com alta performance."),
                React.createElement("div", { className: "mb-16" },
                    React.createElement("div", { className: "bg-white rounded-lg shadow-lg overflow-hidden mb-10" },
                        React.createElement("div", { className: "flex flex-col lg:flex-row" },
                            React.createElement("div", { className: "p-8 lg:w-1/2" },
                                React.createElement("h4", { className: "text-2xl font-bold text-gesul-green mb-4 flex items-center" },
                                    React.createElement(Layers, { className: "w-8 h-8 mr-2" }),
                                    " Gesso Acartonado & Drywall"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "Forros, divis\u00F3rias e solu\u00E7\u00F5es decorativas sob medida para acelerar a entrega da sua obra com acabamento premium e zero dor de cabe\u00E7a nas campanhas de tr\u00E1fego."),
                                React.createElement("h5", { className: "font-semibold text-gesul-green mb-3" }, "Resultados para o seu projeto:"),
                                React.createElement("ul", { className: "space-y-3 mb-6" },
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Sparkles, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Acabamentos de alto padr\u00E3o para ambientes residenciais e corporativos")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Clock, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Montagem r\u00E1pida, limpa e perfeita para obras com cronograma apertado")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Shield, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Isolamento termoac\u00FAstico certificado para conforto e performance")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Target, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Projetos personalizados, com consultoria da equipe Gesul do briefing \u00E0 entrega"))),
                                React.createElement("h5", { className: "font-semibold text-gesul-green mb-3" }, "Aplica\u00E7\u00F5es mais buscadas:"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "Forros e sancas iluminadas, divis\u00F3rias ac\u00FAsticas, nichos, revestimentos 3D e shafts t\u00E9cnicos prontos para inspe\u00E7\u00E3o."),
                                React.createElement("div", { className: "mt-6 flex flex-wrap gap-4" },
                                    React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                                        React.createElement(FaWhatsapp, { className: "mr-2" }),
                                        " Quero um or\u00E7amento r\u00E1pido"),
                                    React.createElement("a", { href: "#contato", className: "inline-flex items-center text-gesul-green font-semibold" }, "Conhecer solu\u00E7\u00F5es completas"))),
                            React.createElement("div", { className: "lg:w-1/2 relative overflow-hidden h-80 lg:h-auto" },
                                React.createElement(motion.div, { className: "absolute inset-0 w-full h-full", animate: {
                                        scale: [1, 1.05, 1],
                                        transition: { duration: 18, repeat: Infinity, ease: "linear" }
                                    } },
                                    React.createElement("img", { src: IMAGES.servicos.drywall, alt: "Projeto em gesso acartonado e drywall", className: "w-full h-full object-cover" }))))),
                    React.createElement("div", { className: "bg-white rounded-lg shadow-lg overflow-hidden mb-10" },
                        React.createElement("div", { className: "flex flex-col lg:flex-row-reverse" },
                            React.createElement("div", { className: "p-8 lg:p-10 lg:w-1/2" },
                                React.createElement("h4", { className: "text-2xl font-bold text-gesul-green mb-4 flex items-center" },
                                    React.createElement(Paintbrush, { className: "w-8 h-8 mr-2" }),
                                    " Pintura \u2013 Lixamento Zero P\u00F3"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "Diferenciais do m\u00E9todo Lixamento Zero P\u00F3 \u2014 perfeito para destacar nos an\u00FAncios um acabamento profissional, sem sujeira e com entrega acelerada."),
                                React.createElement("ul", { className: "space-y-3 mb-8" },
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Clock, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Processo at\u00E9 7x mais r\u00E1pido")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Sparkles, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Zero poeira, garantindo um ambiente limpo e saud\u00E1vel")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(CheckCircle2, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Acabamento impec\u00E1vel e uniforme")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Building2, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Menos interrup\u00E7\u00F5es e maior agilidade na obra"))),
                                React.createElement("div", { className: "mt-6" },
                                    React.createElement("a", { href: "#contato", className: "inline-flex items-center bg-gesul-green text-white py-2 px-4 rounded-md hover:bg-gesul-green/80 transition-colors" },
                                        React.createElement(MessageCircle, { className: "w-4 h-4 mr-2" }),
                                        " Solicitar or\u00E7amento"))),
                            React.createElement("div", { className: "lg:w-1/2 relative overflow-hidden h-80 lg:h-auto" },
                                React.createElement(AnimatePresence, null, IMAGES.servicos.lixamento.map((src, index) => (React.createElement(motion.div, { key: index, className: "absolute inset-0 w-full h-full", initial: { opacity: 0 }, animate: {
                                        opacity: 1,
                                        scale: [1, 1.05],
                                        transition: {
                                            opacity: { duration: 1 },
                                            scale: { duration: 6, ease: "linear" }
                                        }
                                    }, exit: { opacity: 0, transition: { duration: 1 } }, transition: { duration: 0.5 } },
                                    React.createElement("img", { src: src, alt: `Lixamento Zero Pó ${index + 1}`, className: "w-full h-full object-cover" })))))))),
                    React.createElement("div", { className: "bg-white rounded-lg shadow-lg overflow-hidden" },
                        React.createElement("div", { className: "flex flex-col lg:flex-row" },
                            React.createElement("div", { className: "p-8 lg:w-1/2" },
                                React.createElement("h4", { className: "text-2xl font-bold text-gesul-green mb-4 flex items-center" },
                                    React.createElement(Grid, { className: "w-8 h-8 mr-2" }),
                                    " Steel Frame"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "Estruturas em a\u00E7o galvanizado para obras escal\u00E1veis, com controle de qualidade a cada fase e previsibilidade de custos\u2014perfeito para empreendimentos que precisam de argumento forte nos an\u00FAncios."),
                                React.createElement("h5", { className: "font-semibold text-gesul-green mb-3" }, "Diferenciais:"),
                                React.createElement("ul", { className: "space-y-3 mb-6" },
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Clock, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Obras at\u00E9 60% mais r\u00E1pidas")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Sparkles, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Sistema sustent\u00E1vel, com redu\u00E7\u00E3o de res\u00EDduos")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Volume2, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Excelente isolamento t\u00E9rmico e ac\u00FAstico")),
                                    React.createElement("li", { className: "flex items-start" },
                                        React.createElement("div", { className: "bg-gesul-orange/10 p-2 rounded-full mr-3 text-gesul-orange" },
                                            React.createElement(Shield, { className: "w-4 h-4" })),
                                        React.createElement("span", { className: "text-gray-700" }, "Estruturas resistentes e de alta precis\u00E3o t\u00E9cnica"))),
                                React.createElement("h5", { className: "font-semibold text-gesul-green mb-3" }, "Aplica\u00E7\u00F5es:"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "Casas modulares, amplia\u00E7\u00F5es comerciais e fachadas contempor\u00E2neas prontos para licenciamento."),
                                React.createElement("div", { className: "mt-6" },
                                    React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                                        React.createElement(FaWhatsapp, { className: "mr-2" }),
                                        " Agendar uma consultoria t\u00E9cnica"))),
                            React.createElement("div", { className: "lg:w-1/2 relative overflow-hidden h-80 lg:h-auto" },
                                React.createElement(motion.div, { className: "absolute inset-0 w-full h-full", animate: {
                                        scale: [1, 1.05, 1],
                                        transition: { duration: 20, repeat: Infinity, ease: "linear" }
                                    } },
                                    React.createElement("img", { src: IMAGES.servicos.steelframe, alt: "Steel Frame", className: "w-full h-full object-cover" })))))),
                React.createElement("h3", { className: "text-2xl font-bold text-center mb-10" }, "Outros Servi\u00E7os"),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6" },
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.forro, srcSet: `${IMAGES.servicos.forro} 800w, ${IMAGES.servicos.forro.replace('.jpg', '-mobile.jpg') || IMAGES.servicos.forro} 400w`, sizes: "(max-width: 768px) 400px, 800px", alt: "Forros", className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110", loading: "lazy", decoding: "async", fetchPriority: "low" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Forros"),
                            React.createElement(motion.p, { className: "text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 px-4 text-center", initial: { y: 10 }, whileHover: { y: 0 } }, "Acabamentos perfeitos para tetos"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.parede, srcSet: `${IMAGES.servicos.parede} 800w, ${IMAGES.servicos.parede.replace('.png', '-mobile.png') || IMAGES.servicos.parede} 400w`, sizes: "(max-width: 768px) 400px, 800px", alt: "Paredes", className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110", loading: "lazy", decoding: "async", fetchPriority: "low" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Paredes"),
                            React.createElement(motion.p, { className: "text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 px-4 text-center", initial: { y: 10 }, whileHover: { y: 0 } }, "Solu\u00E7\u00F5es modernas em Drywall"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.sanca, alt: "Sancas", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Sancas"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.moldura, alt: "Molduras", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Molduras"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.nicho, alt: "Nichos", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Nichos"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.shaft, alt: "Shafts", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Shafts"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.visor, alt: "Visores", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Visores"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.divisorias, alt: "Divis\u00F3rias", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Divis\u00F3rias"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.closet, alt: "Closets", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Closets")))),
                React.createElement("div", { className: "mt-16 bg-white border border-gesul-green/20 rounded-2xl shadow-lg p-8 md:p-10" },
                    React.createElement("div", { className: "grid md:grid-cols-[2fr,1fr] gap-8 items-center" },
                        React.createElement("div", null,
                            React.createElement("h3", { className: "text-2xl font-bold text-gesul-green mb-4" }, "Campanha no ar com resposta imediata"),
                            React.createElement("p", { className: "text-gray-600 mb-6" }, "Dispare seus an\u00FAncios com a certeza de que a Gesul responde r\u00E1pido, envia or\u00E7amento digital e apresenta portf\u00F3lio completo de gesso acartonado, pintura e steel frame."),
                            React.createElement("ul", { className: "space-y-3 text-gray-600" },
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.span, { className: "text-gesul-orange mr-3 mt-[2px]", whileHover: { scale: 1.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4" })),
                                    "Capta\u00E7\u00E3o dedicada para leads de campanhas e WhatsApp comercial ativo 7 dias por semana."),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.span, { className: "text-gesul-orange mr-3 mt-[2px]", whileHover: { scale: 1.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4" })),
                                    "Relat\u00F3rios de acompanhamento para voc\u00EA medir o ROI de cada segmento atendido."),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.span, { className: "text-gesul-orange mr-3 mt-[2px]", whileHover: { scale: 1.2 } },
                                        React.createElement(CheckCircle2, { className: "w-4 h-4" })),
                                    "Equipe t\u00E9cnica preparada para visitas, medi\u00E7\u00F5es e projetos aprovados em tempo recorde."))),
                        React.createElement("div", { className: "bg-gesul-green text-white rounded-2xl p-6 flex flex-col items-start gap-4" },
                            React.createElement("p", { className: "text-lg font-semibold" }, "Quer lan\u00E7ar sua campanha agora?"),
                            React.createElement("p", { className: "text-sm text-white/80" }, "Receba materiais de apoio e uma proposta comercial completa em poucas horas."),
                            React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "inline-flex items-center bg-white text-gesul-green font-semibold px-5 py-3 rounded-lg", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                                React.createElement(FaWhatsapp, { className: "mr-2" }),
                                " Falar com especialista agora")))),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 hidden" },
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.pvc, alt: "PVC", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "PVC"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.gessoDetalhe, alt: "Gesso Detalhe", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Gesso Detalhe"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.drywall, alt: "Drywall", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Drywall"))),
                    React.createElement(motion.div, { className: "relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer", whileHover: { y: -5 }, transition: { duration: 0.3 } },
                        React.createElement("img", { src: IMAGES.servicos.painelGesso, alt: "Painel Gesso", className: "w-full h-full object-cover", loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center" },
                            React.createElement(motion.h3, { className: "text-white text-xl font-bold text-center", initial: { y: 0 }, whileHover: { y: -5, scale: 1.1 }, transition: { duration: 0.3 } }, "Painel Gesso")))))),
        React.createElement(AnimatedSection, { className: "py-20 bg-white", id: "diferenciais" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("h2", { className: "text-4xl font-bold text-center mb-4" }, "Diferenciais da Gesul"),
                React.createElement("p", { className: "text-gray-600 text-center max-w-3xl mx-auto mb-12" }, "Entregamos mais do que servi\u00E7os: oferecemos solu\u00E7\u00F5es que transformam espa\u00E7os com efici\u00EAncia e qualidade superior."),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" },
                    React.createElement(motion.div, { className: "flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white", whileHover: { y: -10, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12" },
                            React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 }, className: "relative" },
                                React.createElement(Clock, { className: "w-10 h-10 text-gesul-orange relative z-10" }),
                                React.createElement("div", { className: "absolute inset-0 bg-white opacity-20 rounded-full blur-xl" }))),
                        React.createElement("h3", { className: "text-xl font-semibold mb-3 text-gesul-green" }, "Rapidez na Instala\u00E7\u00E3o"),
                        React.createElement("p", { className: "text-gray-600 leading-relaxed" }, "Projetos conclu\u00EDdos em menor tempo com alta qualidade.")),
                    React.createElement(motion.div, { className: "flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white", whileHover: { y: -10, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12" },
                            React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 }, className: "relative" },
                                React.createElement(Building2, { className: "w-10 h-10 text-gesul-orange relative z-10" }),
                                React.createElement("div", { className: "absolute inset-0 bg-white opacity-20 rounded-full blur-xl" }))),
                        React.createElement("h3", { className: "text-xl font-semibold mb-3 text-gesul-green" }, "Versatilidade"),
                        React.createElement("p", { className: "text-gray-600 leading-relaxed" }, "Solu\u00E7\u00F5es adapt\u00E1veis a diversos projetos e necessidades.")),
                    React.createElement(motion.div, { className: "flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white", whileHover: { y: -10, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12" },
                            React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 }, className: "relative" },
                                React.createElement(Shield, { className: "w-10 h-10 text-gesul-orange relative z-10" }),
                                React.createElement("div", { className: "absolute inset-0 bg-white opacity-20 rounded-full blur-xl" }))),
                        React.createElement("h3", { className: "text-xl font-semibold mb-3 text-gesul-green" }, "Seguran\u00E7a"),
                        React.createElement("p", { className: "text-gray-600 leading-relaxed" }, "Materiais resistentes a impactos, umidade e fogo.")),
                    React.createElement(motion.div, { className: "flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 bg-white", whileHover: { y: -10, scale: 1.02 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "bg-gesul-orange bg-opacity-10 p-4 rounded-full mb-6 transform transition-transform duration-500 hover:rotate-12" },
                            React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 }, className: "relative" },
                                React.createElement(Sparkles, { className: "w-10 h-10 text-gesul-orange relative z-10" }),
                                React.createElement("div", { className: "absolute inset-0 bg-white opacity-20 rounded-full blur-xl" }))),
                        React.createElement("h3", { className: "text-xl font-semibold mb-3 text-gesul-green" }, "Acabamento Premium"),
                        React.createElement("p", { className: "text-gray-600 leading-relaxed" }, "Acabamento est\u00E9tico superior e personalizado."))))),
        React.createElement(AnimatedSection, { className: "py-20 bg-gray-50", id: "certificacoes" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("h2", { className: "text-4xl font-bold text-center mb-4" }, "Participa\u00E7\u00E3o em Cursos e Eventos"),
                React.createElement("p", { className: "text-gray-600 text-center max-w-3xl mx-auto mb-12" }, "Valorizamos a conex\u00E3o com o mercado e a troca de conhecimentos. Por isso, estamos sempre presentes em cursos e eventos importantes do setor."),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8" },
                    React.createElement(motion.div, { className: "bg-white rounded-lg overflow-hidden shadow-md border border-gray-100", whileHover: { y: -10 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "h-48 overflow-hidden" },
                            React.createElement("img", { src: IMAGES.cursos.steel, alt: "Curso Steel Frame 360\u00B0", className: "w-full h-full object-cover" })),
                        React.createElement("div", { className: "p-6" },
                            React.createElement("div", { className: "flex justify-between items-center mb-3" },
                                React.createElement("h3", { className: "text-xl font-bold" }, "Curso Steel Frame 360\u00B0"),
                                React.createElement("span", { className: "bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full" }, "S\u00E3o Paulo")),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "Participamos do curso intensivo Steel Frame 360\u00B0, um programa de 40 horas focado em t\u00E9cnicas avan\u00E7adas de constru\u00E7\u00E3o em Light Steel Frame, Drywall e gest\u00E3o de obras."),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "Durante uma semana, exploramos as mais recentes inova\u00E7\u00F5es e pr\u00E1ticas sustent\u00E1veis do setor, adquirindo conhecimentos essenciais para projetos de constru\u00E7\u00E3o a seco."),
                            React.createElement("div", { className: "flex flex-wrap gap-2 mb-4" },
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "40 horas"),
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "T\u00E9cnicas Avan\u00E7adas"),
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "Gest\u00E3o de Obras")))),
                    React.createElement(motion.div, { className: "bg-white rounded-lg overflow-hidden shadow-md border border-gray-100", whileHover: { y: -10 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "h-56 overflow-hidden" },
                            React.createElement("img", { src: IMAGES.cursos.enics, alt: "ENICS - Evento de Inova\u00E7\u00E3o para Constru\u00E7\u00E3o a Seco", className: "w-full h-full object-cover object-[center_33%]" })),
                        React.createElement("div", { className: "p-6" },
                            React.createElement("div", { className: "flex justify-between items-center mb-3" },
                                React.createElement("h3", { className: "text-xl font-bold" }, "ENICS"),
                                React.createElement("span", { className: "bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full" }, "S\u00E3o Paulo")),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "Marcamos presen\u00E7a no ENICS, o maior evento de inova\u00E7\u00E3o para constru\u00E7\u00E3o a seco em S\u00E3o Paulo."),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "O evento foi uma oportunidade de absorver as \u00FAltimas tend\u00EAncias tecnol\u00F3gicas e sustent\u00E1veis, agregando valor aos projetos com solu\u00E7\u00F5es mais avan\u00E7adas e eficazes."),
                            React.createElement("div", { className: "flex flex-wrap gap-2 mb-4" },
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "Inova\u00E7\u00E3o na Constru\u00E7\u00E3o"),
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "Tend\u00EAncias Tecnol\u00F3gicas")))),
                    React.createElement(motion.div, { className: "bg-white rounded-lg overflow-hidden shadow-md border border-gray-100", whileHover: { y: -10 }, transition: { duration: 0.3 } },
                        React.createElement("div", { className: "h-48 overflow-hidden" },
                            React.createElement("img", { src: IMAGES.cursos.construsul, alt: "Construsul - Feira de Constru\u00E7\u00E3o Civil", className: "w-full h-full object-cover" })),
                        React.createElement("div", { className: "p-6" },
                            React.createElement("div", { className: "flex justify-between items-center mb-3" },
                                React.createElement("h3", { className: "text-xl font-bold" }, "Construsul"),
                                React.createElement("span", { className: "bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full" }, "Porto Alegre")),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "Estivemos na Construsul, em Porto Alegre, um dos eventos mais relevantes para a constru\u00E7\u00E3o civil."),
                            React.createElement("p", { className: "text-gray-600 mb-4" }, "O encontro proporcionou novas ideias e inova\u00E7\u00F5es, contribuindo para a busca constante por servi\u00E7os completos e de alta qualidade."),
                            React.createElement("div", { className: "flex flex-wrap gap-2 mb-4" },
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "Constru\u00E7\u00E3o Civil"),
                                React.createElement("span", { className: "text-xs bg-gray-100 px-2 py-1 rounded" }, "Inova\u00E7\u00F5es"))))),
                React.createElement("div", { className: "mt-12 text-center" },
                    React.createElement("h3", { className: "text-xl font-semibold mb-4" }, "Principais benef\u00EDcios dos cursos e eventos"),
                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto" },
                        React.createElement("div", { className: "flex flex-col items-center" },
                            React.createElement("div", { className: "w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3" },
                                React.createElement(Layers, { className: "w-6 h-6 text-gesul-orange" })),
                            React.createElement("p", { className: "text-gray-700 font-medium" }, "T\u00E9cnicas Avan\u00E7adas")),
                        React.createElement("div", { className: "flex flex-col items-center" },
                            React.createElement("div", { className: "w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3" },
                                React.createElement(Target, { className: "w-6 h-6 text-gesul-orange" })),
                            React.createElement("p", { className: "text-gray-700 font-medium" }, "Inova\u00E7\u00E3o")),
                        React.createElement("div", { className: "flex flex-col items-center" },
                            React.createElement("div", { className: "w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3" },
                                React.createElement(Eye, { className: "w-6 h-6 text-gesul-orange" })),
                            React.createElement("p", { className: "text-gray-700 font-medium" }, "Tend\u00EAncias do Mercado")),
                        React.createElement("div", { className: "flex flex-col items-center" },
                            React.createElement("div", { className: "w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3" },
                                React.createElement(Heart, { className: "w-6 h-6 text-gesul-orange" })),
                            React.createElement("p", { className: "text-gray-700 font-medium" }, "Qualidade Garantida"))),
                    React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center mt-10", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                        React.createElement(FaWhatsapp, { className: "mr-2" }),
                        " Entre em contato e conhe\u00E7a mais sobre nossos servi\u00E7os e solu\u00E7\u00F5es!")))),
        React.createElement(AnimatedSection, { className: "py-20 bg-gray-50", id: "clientes" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("h2", { className: "text-5xl font-bold text-center mb-12" }, "Nossos Clientes"),
                React.createElement("div", { className: "relative max-w-5xl mx-auto overflow-hidden py-8" },
                    React.createElement("div", { className: "flex" },
                        React.createElement(motion.div, { className: "flex items-center gap-12", animate: { x: [0, -1500] }, transition: {
                                duration: 30,
                                repeat: Infinity,
                                repeatType: "loop",
                                ease: "linear"
                            } }, [...Object.entries(IMAGES.clients), ...Object.entries(IMAGES.clients), ...Object.entries(IMAGES.clients)].map(([key, src], index) => (React.createElement("div", { key: `${key}-${index}`, className: "bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-28 w-52 shrink-0" },
                            React.createElement(motion.img, { src: src, alt: `Cliente ${key}`, className: "max-h-16 max-w-36 object-contain", whileHover: { scale: 1.1 }, transition: { duration: 0.3 } }))))))))),
        React.createElement(AnimatedSection, { className: "py-20 bg-white", id: "depoimentos" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("h2", { className: "text-3xl md:text-4xl font-bold text-center mb-4" }, "O que nossos clientes dizem"),
                React.createElement("p", { className: "text-gray-600 text-center max-w-3xl mx-auto mb-12" }, "A satisfa\u00E7\u00E3o de nossos clientes \u00E9 nossa maior recompensa."),
                React.createElement("div", { className: "relative max-w-5xl mx-auto overflow-hidden py-8 px-4" },
                    React.createElement("div", { className: "flex" },
                        React.createElement(motion.div, { className: "flex items-center gap-6", animate: { x: [0, -4800] }, transition: {
                                duration: 80,
                                repeat: Infinity,
                                repeatType: "loop",
                                ease: "linear"
                            } }, [...testimonials, ...testimonials].map((testimonial, index) => (React.createElement(motion.div, { key: `${testimonial.id}-${index}`, className: "bg-white p-6 rounded-lg shadow-md border border-gray-100 w-80 shrink-0", whileHover: { y: -8, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }, transition: { duration: 0.3 } },
                            React.createElement("div", { className: "flex items-center mb-4" },
                                React.createElement("img", { src: testimonial.photo, alt: testimonial.name, className: "w-12 h-12 rounded-full object-cover mr-4 border-2 border-gesul-orange", loading: "lazy", decoding: "async", onError: (e) => {
                                        const target = e.target;
                                        target.style.display = 'none';
                                        const nextEl = target.nextElementSibling;
                                        if (nextEl)
                                            nextEl.style.display = 'flex';
                                    } }),
                                React.createElement("div", { className: "w-12 h-12 bg-gesul-orange/20 rounded-full flex items-center justify-center text-gesul-orange font-bold text-xl mr-4", style: { display: 'none' } }, testimonial.name.split(' ').map(n => n[0]).join('')),
                                React.createElement("div", null,
                                    React.createElement("h4", { className: "font-semibold" }, testimonial.name),
                                    React.createElement("div", { className: "flex text-yellow-400" },
                                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4", viewBox: "0 0 20 20", fill: "currentColor" },
                                            React.createElement("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" })),
                                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4", viewBox: "0 0 20 20", fill: "currentColor" },
                                            React.createElement("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" })),
                                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4", viewBox: "0 0 20 20", fill: "currentColor" },
                                            React.createElement("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" })),
                                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4", viewBox: "0 0 20 20", fill: "currentColor" },
                                            React.createElement("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" })),
                                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4", viewBox: "0 0 20 20", fill: "currentColor" },
                                            React.createElement("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" }))))),
                            React.createElement("p", { className: "text-gray-600 mb-4 line-clamp-4 h-24 overflow-hidden" },
                                "\"",
                                testimonial.text,
                                "\""),
                            React.createElement("p", { className: "text-sm text-gray-500" },
                                testimonial.time,
                                " via Google"))))))),
                React.createElement("div", { className: "mt-12 text-center" },
                    React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: "https://www.google.com/search?q=gesul+gesso&sca_esv=563660002&rlz=1C5CHFA_enBR1143BR1145&ei=0xAqZbugFYzN1sQPm5ShuA4&ved=0ahUKEwi7k6-8_p2CAxWMppUCHRtKCOcQ4dUDCBA&uact=5&oq=gesul+gesso&gs_lp=Egxnd3Mtd2l6LXNlcnAiC2dlc3VsIGdlc3NvMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeMgQQABgeSIkdUIUEWIUPcAF4AZABAJgBjgGgAc0HqgEDMC44uAEDyAEA-AEBwgIKEAAYRxjWBBiwA8ICBRAhGKABiAYBkAYI&sclient=gws-wiz-serp#lrd=0x9503caf9ab7fc751:0x88e9c6018a52cf8d,1,,,,", target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
                        React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-5 w-5 mr-2", viewBox: "0 0 20 20", fill: "currentColor" },
                            React.createElement("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z", clipRule: "evenodd" })),
                        "Ver todas as avalia\u00E7\u00F5es no Google")))),
        React.createElement(AnimatedSection, { className: "py-20 bg-white", id: "contato" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("div", { className: "max-w-4xl mx-auto" },
                    React.createElement("h2", { className: "text-5xl font-bold text-center mb-12" }, "Fale Conosco"),
                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10" },
                        React.createElement("div", null,
                            React.createElement("h3", { className: "text-2xl font-semibold mb-4 text-gesul-green" }, "Contato"),
                            React.createElement("ul", { className: "space-y-4" },
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(Phone, { className: "w-5 h-5 text-gesul-orange mr-3 mt-1" })),
                                    React.createElement("div", null,
                                        React.createElement("h4", { className: "font-medium" }, "Telefone"),
                                        React.createElement("p", { className: "text-gray-600" }, "(55) 9716-4495"))),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(MessageCircle, { className: "w-5 h-5 text-gesul-orange mr-3 mt-1" })),
                                    React.createElement("div", null,
                                        React.createElement("h4", { className: "font-medium" }, "E-mail"),
                                        React.createElement("p", { className: "text-gray-600" }, "contato@gesulgesso.com.br"))),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(FaInstagram, { className: "w-5 h-5 text-gesul-orange mr-3 mt-1" })),
                                    React.createElement("div", null,
                                        React.createElement("h4", { className: "font-medium" }, "Instagram"),
                                        React.createElement("a", { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: "https://www.instagram.com/gessogesul/?hl=pt-br", target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "text-gray-600 hover:text-gesul-green" }, "@gessogesul"))),
                                React.createElement("li", { className: "flex items-start" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(FaFacebook, { className: "w-5 h-5 text-gesul-orange mr-3 mt-1" })),
                                    React.createElement("div", null,
                                        React.createElement("h4", { className: "font-medium" }, "Facebook"),
                                        React.createElement("a", { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: "https://www.facebook.com/gessogesul?locale=pt_BR", target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "text-gray-600 hover:text-gesul-green" }, "@gessogesul"))))),
                        React.createElement("div", null,
                            React.createElement("h3", { className: "text-2xl font-semibold mb-4 text-gesul-green" }, "Solicite um Or\u00E7amento"),
                            React.createElement("p", { className: "text-gray-600 mb-6" }, "Entre em contato conosco para um or\u00E7amento personalizado. Nosso time t\u00E9cnico est\u00E1 pronto para atender suas necessidades."),
                            React.createElement("div", { className: "p-6 bg-gray-50 rounded-lg shadow-sm" },
                                React.createElement("h4", { className: "font-semibold mb-4 flex items-center" },
                                    React.createElement(motion.div, { whileHover: { scale: 1.2, rotate: 15 }, transition: { duration: 0.2 } },
                                        React.createElement(Lightbulb, { className: "w-5 h-5 text-gesul-orange mr-2" })),
                                    "Envie-nos seu projeto"),
                                React.createElement("p", { className: "text-gray-600 mb-6" }, "J\u00E1 tem um projeto em mente? Compartilhe os detalhes conosco e receba uma proposta personalizada."),
                                React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "bg-gesul-orange text-white w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2", whileHover: { scale: 1.03 }, whileTap: { scale: 0.98 } },
                                    React.createElement(FaWhatsapp, { className: "text-xl" }),
                                    "Falar pelo WhatsApp"))))))),
        React.createElement("footer", { className: "bg-gesul-green text-white py-10" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("div", { className: "flex flex-col md:flex-row justify-between items-center" },
                    React.createElement("div", { className: "mb-6 md:mb-0" },
                        React.createElement("img", { src: IMAGES.logoWhite, alt: "GESUL", className: "h-12 w-auto" })),
                    React.createElement("div", { className: "text-center md:text-right" },
                        React.createElement("p", null, "\u00A9 2024 GESUL Gesso e Pintura. Todos os direitos reservados."),
                        React.createElement("p", { className: "mt-2 text-sm text-white text-opacity-80" }, "CNPJ: 29.850.651/0001-52"))))),
        React.createElement(motion.a, { ...OUTBOUND_CONVERSION_ATTRIBUTES, href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", onClick: handleOutboundLinkClick, className: "fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center", whileHover: { scale: 1.1 }, whileTap: { scale: 0.9 }, initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { type: "spring", stiffness: 260, damping: 20 } },
            React.createElement(FaWhatsapp, { className: "text-2xl" }))));
}
export default App;
