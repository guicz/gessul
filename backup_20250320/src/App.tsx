import React, { useEffect, ReactNode, useState } from 'react';
import { Phone, CheckCircle2, ArrowRight, Building2, Shield, Clock, Sparkles, Lightbulb, Volume2, Paintbrush, Grid, Layers, MessageCircle, Target, Eye, Heart, BookOpen, Users, Calendar, Award } from 'lucide-react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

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
  clients: {
    casaViva: "/images/clientes/clientes (1).png",
    leticia: "/images/clientes/clientes (2).png",
    urah: "/images/clientes/clientes (3).png",
    bellenzier: "/images/clientes/clientes (4).png",
    santaMaria: "/images/clientes/clientes (5).png"
  }
};

// Construindo URL de WhatsApp
const whatsappMsg = "Olá, estou navegando pelo site da Gesul e gostaria de mais informações, você pode me ajudar?";
const whatsappUrl = `https://wa.me/5548999999999?text=${encodeURIComponent(whatsappMsg)}`;

// Tipos para os componentes de animação
interface AnimatedSectionProps {
  children: ReactNode;
  className: string;
  id?: string; // Tornando id opcional
}

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
}

// Componente de animação reutilizável para seções
const AnimatedSection = ({ children, className, id }: AnimatedSectionProps) => {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

// Componente para o menu de navegação
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-4">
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
          {[
            { title: "Início", href: "#inicio" },
            { title: "Quem Somos", href: "#quem-somos" },
            { title: "Serviços", href: "#servicos" },
            { title: "Steel Frame", href: "#steel-frame" },
            { title: "Certificações", href: "#certificacoes" },
            { title: "Portfólio", href: "#portfolio" },
            { title: "Clientes", href: "#clientes" },
            { title: "Contato", href: "#contato" }
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-white font-medium hover:text-gesul-orange transition-colors"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              {item.title}
            </motion.a>
          ))}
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
                {[
                  { title: "Início", href: "#inicio" },
                  { title: "Quem Somos", href: "#quem-somos" },
                  { title: "Serviços", href: "#servicos" },
                  { title: "Steel Frame", href: "#steel-frame" },
                  { title: "Certificações", href: "#certificacoes" },
                  { title: "Portfólio", href: "#portfolio" },
                  { title: "Clientes", href: "#clientes" },
                  { title: "Contato", href: "#contato" }
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className="text-white font-medium hover:text-gesul-orange transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Botão WhatsApp */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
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
      <video 
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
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
            Soluções em <br />
            <span className="text-gesul-orange">Gesso acartonado</span>, Drywall <br />
            e Steel Frame
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Qualidade, inovação e excelência para sua construção ou reforma.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <a 
              href={whatsappUrl}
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

// Componente para cards animados
const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, delay = 0 }) => {
  return (
    <motion.div
      className="bg-white shadow-lg rounded-lg p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  );
};

// Componente principal
function App() {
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
              Desde 2009, a Gesul Gesso e Pintura tem se destacado na execução de projetos em gesso acartonado, soluções em steel frame, pintura e isolamento acústico. Atendemos projetos residenciais e comerciais, com uma equipe qualificada e comprometida com a excelência.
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
                  <Target className="w-7 h-7 text-gesul-green" />
                </div>
                <h3 className="text-xl font-bold mb-3">Missão</h3>
                <p className="text-gray-600">
                  Transformar espaços com soluções inovadoras e sustentáveis, proporcionando ambientes confortáveis, funcionais e esteticamente atraentes.
                </p>
              </motion.div>
              
              {/* Card Visão */}
              <motion.div 
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-orange"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gesul-orange/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                  <Eye className="w-7 h-7 text-gesul-orange" />
                </div>
                <h3 className="text-xl font-bold mb-3">Visão</h3>
                <p className="text-gray-600">
                  Ser referência nacional em soluções construtivas ágeis e sustentáveis, reconhecida pela excelência técnica e inovação.
                </p>
              </motion.div>
              
              {/* Card Valores */}
              <motion.div 
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-gesul-green"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gesul-green/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 mx-auto">
                  <Heart className="w-7 h-7 text-gesul-green" />
                </div>
                <h3 className="text-xl font-bold mb-3">Valores</h3>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    <span>Compromisso com a qualidade</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    <span>Sustentabilidade</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    <span>Inovação constante</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2 mt-1" />
                    <span>Ética e transparência</span>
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
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  {value}
                </motion.span>
              ))}
            </div>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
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
          <h2 className="text-4xl font-bold text-center mb-12">Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card de serviço: Drywall */}
            <AnimatedCard delay={0.1}>
              <div className="text-gesul-green mb-4">
                <Layers className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Drywall</h3>
              <p className="text-gray-600 mb-4">
                Paredes, forros e revestimentos em gesso acartonado, com acabamento perfeito e soluções personalizadas.
              </p>
              <img 
                src={IMAGES.drywall} 
                alt="Instalação de Drywall" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <a 
                href={whatsappUrl}
                className="text-gesul-green font-medium flex items-center hover:underline"
              >
                Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </AnimatedCard>
            
            {/* Card de serviço: Steel Frame */}
            <AnimatedCard delay={0.2}>
              <div className="text-gesul-green mb-4">
                <Grid className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Steel Frame</h3>
              <p className="text-gray-600 mb-4">
                Construção seca com estruturas em aço galvanizado, oferecendo rapidez, sustentabilidade e durabilidade.
              </p>
              <img 
                src={IMAGES.steelframe} 
                alt="Estrutura Steel Frame" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <a 
                href={whatsappUrl}
                className="text-gesul-green font-medium flex items-center hover:underline"
              >
                Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </AnimatedCard>
            
            {/* Card de serviço: Isolamento Acústico */}
            <AnimatedCard delay={0.3}>
              <div className="text-gesul-green mb-4">
                <Volume2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Isolamento Acústico</h3>
              <p className="text-gray-600 mb-4">
                Soluções eficientes para controle de ruídos em ambientes residenciais e comerciais.
              </p>
              <img 
                src={IMAGES.isolamento} 
                alt="Isolamento Acústico" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <a 
                href={whatsappUrl}
                className="text-gesul-green font-medium flex items-center hover:underline"
              >
                Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedSection>
      
      {/* Steel Frame Section */}
      <AnimatedSection className="py-20 bg-white" id="steel-frame">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Especialistas em Steel Frame</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gesul-green">Construção Rápida e Sustentável</h3>
              <p className="text-gray-600 mb-6">
                O Steel Frame é um sistema construtivo que utiliza perfis de aço galvanizado formados a frio, proporcionando construções mais rápidas, limpas e precisas em comparação com métodos tradicionais.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                  <span className="text-gray-700">Redução de até 70% no tempo de construção</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                  <span className="text-gray-700">Menor geração de resíduos</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                  <span className="text-gray-700">Excelente desempenho térmico e acústico</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                  <span className="text-gray-700">Maior liberdade para projetos arquitetônicos</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                  <span className="text-gray-700">Construção a seco - sem uso de água na estrutura</span>
                </li>
              </ul>
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gesul-orange text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp className="mr-2" /> Solicitar Orçamento
              </motion.a>
            </div>
            <div className="relative">
              <img 
                src={IMAGES.steelframe} 
                alt="Estrutura Steel Frame" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <h4 className="text-lg font-semibold text-gesul-green mb-1">Economia de até 30%</h4>
                <p className="text-sm text-gray-600">no custo total da obra a longo prazo</p>
              </motion.div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Cursos Section - Alterado para Certificações */}
      <AnimatedSection className="py-20 bg-gray-50" id="certificacoes">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Nossas Certificações</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            Nossa equipe é certificada pelos melhores institutos do setor, garantindo alta qualidade técnica e conformidade com as normas do mercado.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Certificação 1 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-48 bg-gesul-green/10 flex items-center justify-center">
                <Award className="w-16 h-16 text-gesul-green" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">Instalador Drywall</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    Placo
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Certificação oficial que atesta nossa competência em instalação e acabamento de sistemas drywall conforme os padrões técnicos internacionais.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Norma ABNT</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Nível Avançado</span>
                </div>
              </div>
            </motion.div>
            
            {/* Certificação 2 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-48 bg-gesul-green/10 flex items-center justify-center">
                <Shield className="w-16 h-16 text-gesul-green" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">Especialista Steel Frame</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    CBCA
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Reconhecimento do Centro Brasileiro de Construção em Aço que atesta nossa qualificação em projetos e execução de estruturas Steel Frame.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Técnica Internacional</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Homologado</span>
                </div>
              </div>
            </motion.div>
            
            {/* Certificação 3 */}
            <motion.div
              className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-48 bg-gesul-green/10 flex items-center justify-center">
                <Volume2 className="w-16 h-16 text-gesul-green" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">Isolamento Acústico</h3>
                  <span className="bg-gesul-orange/10 text-gesul-orange text-xs font-medium px-3 py-1 rounded-full">
                    ProAcústica
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Certificação que comprova nossa expertise em soluções de isolamento acústico para ambientes residenciais e comerciais.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">NBR 15.575</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">Desempenho Acústico</span>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold mb-4">Por que nossas certificações importam?</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Garantia técnica</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Conformidade</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Profissionais treinados</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gesul-orange/10 rounded-full flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-gesul-orange" />
                </div>
                <p className="text-gray-700 font-medium">Credibilidade</p>
              </div>
            </div>
            
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gesul-orange hover:bg-gesul-orange/90 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center mt-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp className="mr-2" /> Consultar Nosso Time Técnico
            </motion.a>
          </div>
        </div>
      </AnimatedSection>

      {/* Portfólio Section */}
      <AnimatedSection className="py-20 bg-gray-50" id="portfolio">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Nosso Portfólio</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Projeto 1 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.drywall} 
                  alt="Projeto de Drywall" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Apartamento Residencial</h3>
                <p className="text-gray-600 text-sm">Paredes e forros em drywall com iluminação embutida</p>
              </div>
            </motion.div>
            
            {/* Projeto 2 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.steelframe} 
                  alt="Projeto Steel Frame" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Casa Steel Frame</h3>
                <p className="text-gray-600 text-sm">Construção residencial completa com estrutura em steel frame</p>
              </div>
            </motion.div>
            
            {/* Projeto 3 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.isolamento} 
                  alt="Projeto de Isolamento" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Estúdio de Música</h3>
                <p className="text-gray-600 text-sm">Tratamento acústico completo com isolamento e materiais absorventes</p>
              </div>
            </motion.div>
            
            {/* Projeto 4 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.gessoDetalhe} 
                  alt="Projeto de Gesso" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Sala Comercial</h3>
                <p className="text-gray-600 text-sm">Forro decorativo com sancas e iluminação personalizada</p>
              </div>
            </motion.div>
            
            {/* Projeto 5 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.painelGesso} 
                  alt="Painel de Gesso" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Painel Decorativo</h3>
                <p className="text-gray-600 text-sm">Painel 3D em gesso para sala de estar residencial</p>
              </div>
            </motion.div>
            
            {/* Projeto 6 */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-md"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-60">
                <img 
                  src={IMAGES.lixamento} 
                  alt="Acabamento de Gesso" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-lg">Ver detalhes</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">Reforma Residencial</h3>
                <p className="text-gray-600 text-sm">Transformação completa com drywall e pintura</p>
              </div>
            </motion.div>
          </div>
          
          <div className="text-center mt-12">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gesul-orange text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp className="mr-2" /> Solicitar Visita Técnica
            </motion.a>
          </div>
        </div>
      </AnimatedSection>

      {/* Detalhes Técnicos Section */}
      <AnimatedSection className="py-20 bg-white" id="detalhes">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Vantagens dos Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Vantagem 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-lg">
              <div className="bg-gesul-green bg-opacity-10 p-4 rounded-full mb-4">
                <Clock className="w-8 h-8 text-gesul-green" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Rapidez na Instalação</h3>
              <p className="text-gray-600">
                Projetos concluídos em menor tempo com alta qualidade.
              </p>
            </div>
            
            {/* Vantagem 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-lg">
              <div className="bg-gesul-green bg-opacity-10 p-4 rounded-full mb-4">
                <Building2 className="w-8 h-8 text-gesul-green" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Versatilidade</h3>
              <p className="text-gray-600">
                Soluções adaptáveis a diversos projetos e necessidades.
              </p>
            </div>
            
            {/* Vantagem 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-lg">
              <div className="bg-gesul-green bg-opacity-10 p-4 rounded-full mb-4">
                <Shield className="w-8 h-8 text-gesul-green" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Segurança</h3>
              <p className="text-gray-600">
                Materiais resistentes a impactos, umidade e fogo.
              </p>
            </div>
            
            {/* Vantagem 4 */}
            <div className="flex flex-col items-center text-center p-6 rounded-lg">
              <div className="bg-gesul-green bg-opacity-10 p-4 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-gesul-green" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Acabamento Premium</h3>
              <p className="text-gray-600">
                Acabamento estético superior e personalizado.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Clientes Section */}
      <AnimatedSection className="py-20 bg-gray-50" id="clientes">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Nossos Clientes</h2>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {Object.entries(IMAGES.clients).map(([key, src], index) => (
              <motion.div
                key={key}
                className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24 w-48"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              >
                <img 
                  src={src} 
                  alt={`Cliente ${key}`} 
                  className="max-h-16 max-w-32 object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Contato Section */}
      <AnimatedSection className="py-20 bg-white" id="contato">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Fale Conosco</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gesul-green">Contato</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Phone className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                    <div>
                      <h4 className="font-medium">Telefone</h4>
                      <p className="text-gray-600">(48) 99999-9999</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <MessageCircle className="w-5 h-5 text-gesul-green mr-3 mt-1" />
                    <div>
                      <h4 className="font-medium">E-mail</h4>
                      <p className="text-gray-600">contato@gesulgesso.com.br</p>
                    </div>
                  </li>
                </ul>
                
                <h3 className="text-2xl font-semibold mb-4 mt-8 text-gesul-green">Áreas de Atendimento</h3>
                <p className="text-gray-600 mb-4">
                  Atendemos Santa Maria e região:
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {[
                    'Santa Maria', 
                    'São Pedro do Sul', 
                    'Itaara', 
                    'Silveira Martins', 
                    'Dilermando de Aguiar',
                    'São Martinho da Serra'
                  ].map((city) => (
                    <li key={city} className="flex items-center">
                      <CheckCircle2 className="w-4 h-4 text-gesul-green mr-2" />
                      <span className="text-gray-700">{city}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gesul-green">Solicite um Orçamento</h3>
                <p className="text-gray-600 mb-6">
                  Entre em contato conosco para um orçamento personalizado. Nosso time técnico está pronto para atender suas necessidades.
                </p>
                <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Lightbulb className="w-5 h-5 text-gesul-green mr-2" />
                    Envie-nos seu projeto
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Já tem um projeto em mente? Compartilhe os detalhes conosco e receba uma proposta personalizada.
                  </p>
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gesul-orange text-white w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaWhatsapp className="text-xl" />
                    Falar pelo WhatsApp
                  </motion.a>
                </div>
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
                CNPJ: 00.000.000/0001-00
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
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center"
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