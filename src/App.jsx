
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Cookie,
  MousePointerClick,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

// Versão leve da logo (o original unnamed.png tem 1254 px e quase 1 MB).
import logo from "./assets/logo-mb.webp";

const WHATSAPP = "https://wa.me/5583999378365";
const INSTAGRAM = "https://www.instagram.com/matheussbl/";
const PERFIL_GOOGLE = "https://www.google.com/maps?cid=15748051432712748593";

const services = [
  {
    icon: Target,
    number: "01",
    title: "Gestão de Meta Ads",
    description:
      "Anúncios no Instagram e no Facebook para trazer pessoas da sua região até o seu perfil, o seu WhatsApp ou a sua loja. Inclui público, criativos, acompanhamento diário e ajustes.",
  },
  {
    icon: Search,
    number: "02",
    title: "Gestão de Google Ads",
    description:
      "Sua empresa aparece para quem já está procurando no Google o que você vende. Ideal para clínicas, centros de beleza e e-commerces que querem clientes prontos para comprar.",
  },
  {
    icon: PanelsTopLeft,
    number: "03",
    title: "Landing Pages",
    description:
      "Páginas rápidas e feitas para o celular, que apresentam o seu serviço e levam o visitante direto para o WhatsApp. Já entregues com o Pixel da Meta instalado.",
  },
];

const niches = [
  "LOJAS DE ROUPA",
  "CLÍNICAS DE ESTÉTICA",
  "CENTROS DE BELEZA",
  "E-COMMERCE",
];

const cases = [
  {
    icon: TrendingUp,
    segment: "Restaurante · Sertão da Paraíba",
    name: "Rede de fast-food",
    before: "3,9 mil",
    after: "155,8 mil",
    metric: "visualizações no perfil em 30 dias",
    detail:
      "Campanhas de alcance e vídeo com público local. O perfil também passou de 1.544 para 1.989 seguidores.",
  },
  {
    icon: Instagram,
    segment: "Varejo de moda · Cajazeiras/PB",
    name: "Loja de moda feminina",
    before: "3.454",
    after: "4.925",
    metric: "seguidores no Instagram",
    detail:
      "Mais de 1.400 novos seguidores com campanhas de Reels de provador e novidades, focadas em clientes da região.",
  },
  {
    icon: MessageCircle,
    segment: "Saúde e beleza · Cajazeiras/PB",
    name: "Clínica de estética",
    stats: [
      { label: "Conversas", value: "120" },
      { label: "Por conversa", value: "R$ 1,25" },
    ],
    metric: "conversas iniciadas no WhatsApp",
    detail:
      "Campanha de mensagens com público local, levando pacientes direto para o WhatsApp da clínica para tirar dúvidas e agendar.",
  },
  {
    icon: TrendingUp,
    segment: "Varejo de moda · Cariri cearense",
    name: "Loja de moda para toda a família",
    stats: [
      { label: "Em 5 Reels", value: "169,8 mil" },
      { label: "Reels mais visto", value: "47,2 mil" },
    ],
    metric: "visualizações em Reels",
    detail:
      "Reels de coleções e promoções, como o Feirão Kids e a Semana das Crianças, divulgados para o público da região.",
  },
];

const proofs = [
  {
    src: "/provas/faturamento-novembro.jpg",
    title: "De R$ 10 mil para R$ 32 mil no mês",
    alt: "Print de conversa em que a cliente conta que faturava até 10 mil por mês e chegou a 32 mil",
  },
  {
    src: "/provas/agenda-esgotada.jpg",
    title: "Agenda esgotada e lista de espera",
    alt: "Print de mensagem da cliente: horários esgotados essa semana, com lista de espera caso tenha desistência",
  },
  {
    src: "/provas/insta-cheio-mensagens.jpg",
    title: "Direct cheio depois do anúncio",
    alt: "Print de conversa no WhatsApp em que a cliente diz que o Instagram está cheio de mensagens",
  },
  {
    video: "/provas/direct-a-todo-vapor.mp4",
    src: "/provas/direct-a-todo-vapor.jpg",
    title: "O direct da loja a todo vapor",
    alt: "Story da loja cliente mostrando a caixa de mensagens do Instagram cheia, com o recado: o direct está a todo vapor, muitas mensagens chegando",
  },
  {
    video: "/provas/feedback-pedidos-horario.mp4",
    src: "/provas/feedback-pedidos-horario.jpg",
    title: "Pedidos de horário chegando no WhatsApp",
    alt: "Print da cliente mostrando as notificações de novos clientes pedindo horário no WhatsApp, com a mensagem: sucesso",
  },
];

export const faqs = [
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "É 100% online. Sou de Cajazeiras/PB, mas não tenho escritório: todo o atendimento é feito pelo WhatsApp e por chamada de vídeo. Por isso atendo com a mesma proximidade negócios de Cajazeiras, Sousa, Pombal, Patos, do Sertão da Paraíba, do Cariri cearense e de qualquer cidade do Brasil.",
  },
  {
    question: "Você atende só Cajazeiras?",
    answer:
      "Não. Boa parte dos clientes é de Cajazeiras e do Sertão da Paraíba, porque conheço bem o público daqui, mas como o trabalho é online atendo empresas de qualquer cidade. As campanhas são configuradas para alcançar as pessoas da cidade e da região de cada cliente.",
  },
  {
    question: "Quanto custa contratar um gestor de tráfego pago?",
    answer:
      "São dois valores separados: a gestão (o meu trabalho de criar, acompanhar e otimizar as campanhas) e a verba dos anúncios, que você paga direto à Meta ou ao Google. O valor da gestão depende de quantas plataformas e campanhas o seu negócio precisa. No diagnóstico gratuito pelo WhatsApp eu passo a proposta para o seu caso.",
  },
  {
    question: "Quanto preciso investir em anúncios?",
    answer:
      "Depende do seu objetivo e da sua região. Para negócios locais, já dá para começar com uma verba diária baixa e aumentar conforme os resultados aparecem. No diagnóstico eu indico um valor realista para o seu caso.",
  },
  {
    question: "O valor dos anúncios está incluso na gestão?",
    answer:
      "Não. A verba dos anúncios é paga direto à Meta ou ao Google, no cartão ou Pix da sua empresa, e você acompanha cada centavo. A gestão é o meu serviço de planejar, criar, acompanhar e otimizar as campanhas.",
  },
  {
    question: "Em quanto tempo vejo resultado?",
    answer:
      "Os primeiros dados aparecem nos primeiros dias. A plataforma leva cerca de uma a duas semanas para aprender quem é o seu público, e a partir daí os resultados ficam mais estáveis e previsíveis.",
  },
  {
    question: "Vou acompanhar o que está acontecendo?",
    answer:
      "Sim. O acompanhamento é feito pelo WhatsApp, com os números principais explicados de forma simples: quanto foi investido, quantas pessoas foram alcançadas e quantos contatos chegaram.",
  },
];

const benefits = [
  "Campanhas pensadas para o seu tipo de negócio",
  "Público certo na sua cidade e na região",
  "Acompanhamento direto pelo WhatsApp",
  "Ajustes constantes com base nos números",
];

function WhatsAppButton({ children, className = "", message }) {
  const url = message
    ? `${WHATSAPP}?text=${encodeURIComponent(message)}`
    : WHATSAPP;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-primary ${className}`}
    >
      {children}
      <ArrowUpRight size={19} />
    </a>
  );
}

function BrandLogo() {
  return (
    <a href="#inicio" className="brand" aria-label="MB Digital - Início">
      <img
        src={logo}
        alt="Logomarca MB Digital"
        width="54"
        height="54"
        style={{
          width: "54px",
          height: "54px",
          objectFit: "contain",
          borderRadius: "50%",
          flexShrink: 0,
        }}
      />
      <span className="brand-name">MB DIGITAL</span>
    </a>
  );
}

const textButtonStyle = {
  border: 0,
  background: "transparent",
  color: "#38e58b",
  textDecoration: "underline",
  cursor: "pointer",
  padding: 0,
  font: "inherit",
  fontSize: 14,
};

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  // Começa fechado e lê a escolha depois que a página carrega,
  // para o HTML pré-renderizado e o do navegador serem iguais.
  const [consent, setConsent] = React.useState(null);
  const [consentOpen, setConsentOpen] = React.useState(false);
  const [privacyOpen, setPrivacyOpen] = React.useState(false);

  React.useEffect(() => {
    const saved = window.MBConsent?.get() ?? null;
    setConsent(saved);
    setConsentOpen(!saved);
  }, []);

  React.useEffect(() => {
    const openConsent = () => setConsentOpen(true);
    const syncConsent = () => {
      const choice = window.MBConsent?.get() ?? null;
      setConsent(choice);
      if (choice) setConsentOpen(false);
    };
    window.addEventListener("mbdigital:openconsent", openConsent);
    window.addEventListener("mbdigital:consentchange", syncConsent);
    return () => {
      window.removeEventListener("mbdigital:openconsent", openConsent);
      window.removeEventListener("mbdigital:consentchange", syncConsent);
    };
  }, []);

  function chooseConsent(accepted) {
    if (accepted) window.MBConsent?.accept();
    else window.MBConsent?.reject();
    setConsent(accepted ? "accepted" : "rejected");
    setConsentOpen(false);
  }


  // Registra o clique em qualquer link do WhatsApp da página.
  // O evento indica intenção de contato, não mensagem enviada.
  function handleWhatsAppClick(event) {
    const link = event.target.closest?.('a[href]');
    if (!link) return;

    try {
      const url = new URL(link.href);
      if (url.hostname !== 'wa.me' && url.hostname !== 'api.whatsapp.com') return;

      if (window.MBConsent?.get() === 'accepted' && typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', {
          contact_method: 'WhatsApp',
        });
      }
    } catch (error) {
      // Não interrompe a navegação caso o rastreamento falhe.
    }
  }

  return (
    <div className="site" onClick={handleWhatsAppClick}>
      <header className="header">
        <div className="container header-inner">
          <BrandLogo />

          <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="#inicio" onClick={() => setMenuOpen(false)}>
              Início
            </a>
            <a href="#resultados" onClick={() => setMenuOpen(false)}>
              Resultados
            </a>
            <a href="#servicos" onClick={() => setMenuOpen(false)}>
              Serviços
            </a>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>
              Sobre
            </a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </a>
          </nav>

          <a
            href={`${WHATSAPP}?text=${encodeURIComponent(
              "Olá! Gostaria de saber mais sobre a gestão de tráfego pago da MB Digital."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            Fale com um especialista <ArrowUpRight size={17} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="status-dot" />
                GESTOR DE TRÁFEGO PAGO · CAJAZEIRAS/PB E ONLINE
              </div>

              <h1>
                Mais clientes para
                <br />
                <span>sua loja, clínica</span>
                <br />
                ou centro de beleza.
              </h1>

              <p className="hero-description">
                Gestão de Meta Ads e Google Ads para lojas de roupa,
                clínicas de estética, centros de beleza e e-commerces.
                Atendimento 100% online, de Cajazeiras/PB para Sousa, o
                Sertão da Paraíba e todo o Brasil.
              </p>

              <div className="hero-actions">
                <WhatsAppButton message="Olá! Quero conhecer as soluções de tráfego pago da MB Digital.">
                  Quero atrair mais clientes
                </WhatsAppButton>

                <a href="#resultados" className="btn btn-secondary">
                  Ver resultados <ChevronRight size={18} />
                </a>
              </div>

              <div className="hero-proof">
                <span className="proof-icon">
                  <ShieldCheck size={20} />
                </span>
                <span>
                  De 3,9 mil para 155,8 mil visualizações em 30 dias para um
                  restaurante do Sertão da Paraíba.
                </span>
              </div>
            </div>

            <div
              className="hero-visual"
              aria-label="Painel ilustrativo de marketing digital"
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <div className="dashboard">
                <div className="dashboard-top">
                  <div className="dashboard-dots">
                    <i /><i /><i />
                  </div>
                  <span>RESULTADO DE CLIENTE</span>
                  <BarChart3 size={17} />
                </div>

                <div className="dashboard-body">
                  <div className="dashboard-label">
                    VISUALIZAÇÕES EM 30 DIAS
                  </div>

                  <div className="dashboard-heading">
                    155,8 mil
                    <br />
                    visualizações<span>.</span>
                  </div>

                  <p>Restaurante no Sertão da Paraíba · antes: 3,9 mil</p>

                  <div className="chart-visual">
                    <div className="chart-grid">
                      <span /><span /><span /><span />
                    </div>

                    <svg
                      viewBox="0 0 420 160"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="chartFill"
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#38e58b"
                            stopOpacity=".24"
                          />
                          <stop
                            offset="100%"
                            stopColor="#38e58b"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>

                      <path
                        d="M0 140 C45 130 65 112 100 120 S165 90 205 94 S275 48 315 65 S370 20 420 14 L420 160 L0 160 Z"
                        fill="url(#chartFill)"
                      />
                      <path
                        d="M0 140 C45 130 65 112 100 120 S165 90 205 94 S275 48 315 65 S370 20 420 14"
                        fill="none"
                        stroke="#38e58b"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="420" cy="14" r="6" fill="#38e58b" />
                    </svg>
                  </div>

                  <div className="dashboard-tags">
                    <span><Target size={14} /> Meta Ads</span>
                    <span><TrendingUp size={14} /> Reels</span>
                    <span><BarChart3 size={14} /> Público local</span>
                  </div>
                </div>
              </div>

              <div className="floating-card">
                <span className="floating-icon">
                  <TrendingUp size={21} />
                </span>
                <div>
                  <strong>+1.471 seguidores</strong>
                  <small>Loja de moda feminina</small>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="hero-bottom">
              {niches.map((niche, index) => (
                <React.Fragment key={niche}>
                  {index > 0 && <i />}
                  <span>{niche}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section className="results section" id="resultados">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">RESULTADOS REAIS</span>
                <h2>
                  Números de clientes
                  <br />
                  <span>da nossa região.</span>
                </h2>
              </div>

              <p>
                Nada de promessa genérica. Estes são resultados de campanhas
                que eu gerencio, com dados tirados do próprio Instagram dos
                clientes.
              </p>
            </div>

            <div className="case-grid">
              {cases.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="case-card" key={item.name}>
                    <div className="case-top">
                      <div className="service-icon">
                        <Icon size={25} />
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.segment}</small>
                      </div>
                    </div>

                    {item.stats ? (
                      <div className="case-numbers">
                        {item.stats.map((stat) => (
                          <div key={stat.label}>
                            <small>{stat.label}</small>
                            <span className="case-after">{stat.value}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="case-numbers">
                        <div>
                          <small>Antes</small>
                          <span className="case-before">{item.before}</span>
                        </div>
                        <ArrowRight size={22} />
                        <div>
                          <small>Depois</small>
                          <span className="case-after">{item.after}</span>
                        </div>
                      </div>
                    )}

                    <p className="case-metric">{item.metric}</p>
                    <p className="case-detail">{item.detail}</p>
                  </article>
                );
              })}
            </div>

            <blockquote className="testimonial">
              <MessageCircle size={22} />
              <p>
                “Foi sucesso, graças a Deus! Tudo como esperado, e ainda
                melhor. Fazer história este mês!”
              </p>
              <cite>Cliente da MB Digital, pelo WhatsApp</cite>
            </blockquote>

            <div className="proofs">
              <div className="proofs-heading">
                <span className="section-kicker">PROVAS REAIS</span>
                <h3>
                  O que os clientes <span>me mandam.</span>
                </h3>
                <p>
                  Prints das conversas, sem edição. Escondemos nomes e fotos
                  para preservar a privacidade de cada cliente.
                </p>
              </div>

              <div className="proofs-grid">
                {proofs.map((proof) => (
                  <figure className="proof-card" key={proof.src}>
                    <figcaption>{proof.title}</figcaption>
                    {proof.video ? (
                      <video
                        src={proof.video}
                        poster={proof.src}
                        aria-label={proof.alt}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img src={proof.src} alt={proof.alt} loading="lazy" />
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services section" id="servicos">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">O QUE EU FAÇO</span>
                <h2>
                  Três serviços,
                  <br />
                  <span>um objetivo: vender mais.</span>
                </h2>
              </div>

              <p>
                Você cuida do seu negócio. Eu cuido de colocar ele na frente
                das pessoas certas.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-top">
                      <div className="service-icon">
                        <Icon size={27} />
                      </div>
                      <span className="service-number">
                        {service.number}
                      </span>
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <a
                      href={`${WHATSAPP}?text=${encodeURIComponent(
                        `Olá! Gostaria de saber mais sobre ${service.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-link"
                    >
                      Saiba mais <ArrowUpRight size={17} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="video-section section" id="video">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">SITES COM AGENDAMENTO</span>
                <h2>
                  E se o Instagram
                  <br />
                  <span>sair do ar amanhã?</span>
                </h2>
              </div>

              <p>
                Veja em pouco mais de um minuto como funciona uma página com a
                sua cara, agendamento online e painel para organizar a agenda.
              </p>
            </div>

            <div className="video-frame">
              <video
                src="/vsl-sites.mp4"
                poster="/vsl-sites-capa.jpg"
                controls
                playsInline
                preload="none"
              >
                Seu navegador não conseguiu reproduzir o vídeo.
              </video>
            </div>

            <div className="video-actions">
              <WhatsAppButton message="Olá! Vi o vídeo no site e quero uma página com agendamento para o meu negócio.">
                Quero um site assim
              </WhatsAppButton>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Instagram size={18} /> Ver no Instagram
              </a>
            </div>
          </div>
        </section>

        <section className="about section" id="sobre">
          <div className="container about-grid">
            <div className="about-graphic" style={{ overflow: "hidden", position: "relative", minHeight: 420, borderRadius: 24 }}>
              <img
                src="/matheus-perfil.jpg"
                alt="Retrato profissional de Matheus Batista, gestor de tráfego pago da MB Digital"
                loading="lazy"
                style={{ width: "100%", height: "100%", minHeight: 420, position: "absolute", inset: 0, objectFit: "cover", objectPosition: "center 35%", display: "block" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(4,15,10,.96) 0%, rgba(4,15,10,.45) 33%, transparent 65%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: 28, left: 26, right: 20, zIndex: 1 }}>
                <span style={{ display: "block", color: "#38e58b", fontSize: 12, fontWeight: 800, letterSpacing: "0.14em", marginBottom: 8 }}>À FRENTE DA MB DIGITAL</span>
                <strong style={{ display: "block", color: "#fff", fontSize: "clamp(24px, 3vw, 34px)", lineHeight: 1.15 }}>Matheus Batista</strong>
                <span style={{ display: "block", color: "#e2eee6", fontSize: 15, marginTop: 8 }}>Gestor de Tráfego Pago</span>
              </div>
            </div>

            <div className="about-content">
              <span className="section-kicker">
                CONHEÇA QUEM ESTÁ POR TRÁS DA MB DIGITAL
              </span>

              <h2>
                Estratégia com
                <br />
                <span>atendimento direto.</span>
              </h2>

              <p>
                Sou Matheus Batista, gestor de tráfego pago à frente da MB
                Digital. Trabalho com lojas de roupa, clínicas de estética,
                centros de beleza e e-commerces que querem transformar o
                Instagram em uma fonte constante de clientes.
              </p>

              <p>
                Sou de Cajazeiras, no Sertão da Paraíba, e conheço o público
                daqui. O atendimento é 100% online, pelo WhatsApp e por chamada
                de vídeo, para negócios de Cajazeiras, Sousa, Pombal, Patos, do
                Cariri cearense e de qualquer cidade do Brasil, sempre com
                contato direto comigo.
              </p>

              <div className="benefits">
                {benefits.map((benefit) => (
                  <div className="benefit" key={benefit}>
                    <CheckCircle2 size={20} />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <WhatsAppButton message="Olá! Gostaria de conversar sobre uma estratégia de anúncios para minha empresa.">
                Conversar sobre meu negócio
              </WhatsAppButton>
            </div>
          </div>
        </section>

        <section className="process section">
          <div className="container">
            <div className="process-heading">
              <span className="section-kicker">
                NOSSA METODOLOGIA
              </span>

              <h2>
                Da estratégia à <span>otimização.</span>
              </h2>

              <p>
                Um processo organizado para orientar cada decisão.
              </p>
            </div>

            <div className="process-grid">
              {[
                [
                  "01",
                  "Diagnóstico",
                  "Entendemos o negócio, o público e os objetivos.",
                ],
                [
                  "02",
                  "Planejamento",
                  "Definimos campanhas, canais e direcionamento estratégico.",
                ],
                [
                  "03",
                  "Execução",
                  "Colocamos as campanhas no ar e acompanhamos os dados.",
                ],
                [
                  "04",
                  "Otimização",
                  "Analisamos o desempenho e identificamos melhorias.",
                ],
              ].map(([number, title, description]) => (
                <div className="process-step" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq section" id="duvidas">
          <div className="container">
            <div className="process-heading">
              <span className="section-kicker">DÚVIDAS FREQUENTES</span>

              <h2>
                Antes de <span>começar.</span>
              </h2>

              <p>As perguntas que quase todo cliente faz na primeira conversa.</p>
            </div>

            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>
                    {faq.question}
                    <ChevronRight size={18} />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" id="contato">
          <div className="container">
            <div className="cta-box">
              <div className="cta-light" />

              <div className="cta-content">
                <span className="section-kicker">
                  VAMOS CONVERSAR?
                </span>

                <h2>
                  Seus próximos clientes
                  <br />
                  podem estar <span>online.</span>
                </h2>

                <p>
                  Descubra como uma estratégia de tráfego pago pode
                  ajudar sua empresa a alcançar novas oportunidades.
                </p>

                <WhatsAppButton message="Olá, MB Digital! Gostaria de solicitar uma análise para minha empresa.">
                  Solicitar uma conversa
                </WhatsAppButton>
              </div>

              <div className="cta-decoration">
                <div className="cta-ring">
                  <ArrowRight size={90} strokeWidth={1.1} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <BrandLogo />

              <p>
                Matheus Batista, gestor de tráfego pago em Cajazeiras/PB.
                Meta Ads, Google Ads e landing pages com atendimento online.
              </p>
            </div>

            <div className="footer-links">
              <strong>Navegação</strong>
              <a href="#inicio">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#sobre">Sobre</a>
              <a href="#contato">Contato</a>
            </div>

            <div className="footer-links">
              <strong>Contato</strong>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={16} /> Instagram da MB Digital
              </a>

              <a
                href={PERFIL_GOOGLE}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={16} /> MB Digital no Google
              </a>

              <span>Cajazeiras/PB · atendimento online</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} MB Digital.
              Todos os direitos reservados.
            </span>

            <span>
              Estratégia que conecta negócios a oportunidades.
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, paddingBottom: 20 }}>
            <button type="button" onClick={() => setPrivacyOpen(true)} style={textButtonStyle}>
              Política de Privacidade
            </button>
            <button type="button" onClick={() => setConsentOpen(true)} style={textButtonStyle}>
              Preferências de cookies {consent === "accepted" ? "(aceitos)" : consent === "rejected" ? "(recusados)" : ""}
            </button>
          </div>
        </div>
      </footer>

      {consentOpen && (
        <div role="dialog" aria-modal="true" aria-label="Preferências de cookies"
          style={{ position: "fixed", bottom: 16, left: 16, right: 16, zIndex: 10000,
            maxWidth: 650, margin: "0 auto", background: "#111c17", color: "#f5fff9",
            border: "1px solid #345542", borderRadius: 18, padding: 22,
            boxShadow: "0 12px 40px rgba(0,0,0,.55)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Cookie size={24} color="#38e58b" />
            <strong style={{ fontSize: 18 }}>Sua privacidade é importante</strong>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>
            Usamos tecnologias de publicidade da Meta para medir visitas e cliques
            no WhatsApp e melhorar nossas campanhas. Elas só serão ativadas com
            sua autorização. Recusar não impede o uso do site.
          </p>
          <button type="button" onClick={() => setPrivacyOpen(true)} style={{ ...textButtonStyle, marginBottom: 16 }}>
            Ler Política de Privacidade
          </button>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button type="button" onClick={() => chooseConsent(false)}
              style={{ flex: "1 1 140px", border: "1px solid #63816d", background: "transparent",
                color: "#f5fff9", borderRadius: 10, padding: "12px 18px", cursor: "pointer", fontWeight: 700 }}>
              Recusar
            </button>
            <button type="button" onClick={() => chooseConsent(true)}
              style={{ flex: "1 1 140px", border: 0, background: "#38e58b",
                color: "#082015", borderRadius: 10, padding: "12px 18px", cursor: "pointer", fontWeight: 700 }}>
              Aceitar cookies de marketing
            </button>
          </div>
        </div>
      )}

      {privacyOpen && (
        <div role="dialog" aria-modal="true" aria-label="Política de Privacidade"
          style={{ position: "fixed", inset: 0, zIndex: 10001, background: "rgba(0,0,0,.78)",
            display: "flex", justifyContent: "center", alignItems: "center", padding: 16 }}>
          <div style={{ background: "#111c17", color: "#f5fff9", width: "100%", maxWidth: 650,
            maxHeight: "85vh", overflowY: "auto", border: "1px solid #345542",
            borderRadius: 18, padding: 24, lineHeight: 1.65 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <h2 style={{ fontSize: 22, margin: 0 }}>Política de Privacidade</h2>
              <button type="button" aria-label="Fechar política" onClick={() => setPrivacyOpen(false)}
                style={{ ...textButtonStyle, padding: 8 }}><X size={22} /></button>
            </div>
            <p><strong>MB Digital</strong> — Esta página apresenta nossos serviços de marketing digital e criação de landing pages.</p>
            <p><strong>Contato:</strong> quando você utiliza os links de WhatsApp, é direcionado ao serviço externo do WhatsApp. Informações que você decidir enviar na conversa serão usadas para atender à sua solicitação.</p>
            <p><strong>Cookies e publicidade:</strong> com seu consentimento, utilizamos o Pixel da Meta para registrar visualizações de página (PageView) e cliques para contato (Contact). Esses dados podem ser tratados pela Meta conforme as políticas dela. O clique não comprova o envio de uma mensagem.</p>
            <p><strong>Escolha:</strong> você pode aceitar ou recusar o rastreamento de marketing e alterar sua decisão pelo link “Preferências de cookies” no rodapé. O funcionamento básico do site não depende dessa autorização.</p>
            <p><strong>Seus direitos:</strong> para solicitar informações sobre o tratamento de seus dados ou exercer direitos previstos na LGPD, entre em contato com a MB Digital pelo WhatsApp: (83) 99937-8365.</p>
            <p style={{ fontSize: 13, opacity: .8 }}>Esta é uma versão inicial. Antes da divulgação em campanhas, revise-a com os dados completos do responsável, fornecedores, prazos de retenção e procedimentos aplicáveis.</p>
            <button type="button" onClick={() => setPrivacyOpen(false)}
              style={{ border: 0, background: "#38e58b", color: "#082015",
                borderRadius: 10, padding: "11px 20px", cursor: "pointer", fontWeight: 700 }}>
              Fechar
            </button>
          </div>
        </div>
      )}

      <a
        href={`${WHATSAPP}?text=${encodeURIComponent(
          "Olá! Vim pelo site da MB Digital e gostaria de saber mais."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Falar com a MB Digital no WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
