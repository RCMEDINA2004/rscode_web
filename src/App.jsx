import React, { useState, useEffect } from 'react';
import rsCodeLogo from './img/imgrscode.jpg';
import {
  Menu,
  X,
  ArrowRight,
  Code2,
  Smartphone,
  ShoppingBag,
  Layers,
  CheckCircle2,
  MapPin,
  Quote,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Zap,
  Users,
  Award,
  ChevronRight,
  Send
} from 'lucide-react';

// =========================================================================
// CONFIGURACIÓN PRINCIPAL - Reemplaza con tu número real de WhatsApp
// Formato: Código de país (57 para Colombia) + número sin espacios ni "+"
// =========================================================================
const WHATSAPP_NUMBER = "573046743109";
const WHATSAPP_DEFAULT_MESSAGE = "Hola RS Code, me gustaría conversar sobre un proyecto tecnológico para mi empresa.";

const RSLogo = ({ className = "h-10 w-auto" }) => (
  <img src={rsCodeLogo} className={className} alt="RS Code Logo" />
);

const PROJECTS = [
  {
    id: 1,
    title: "Sitio web y app de gestión",
    client: "Pet Protection SAS",
    category: "Sitio web + App",
    summary: "Sitio web y aplicación para facilitar la gestión tanto al equipo administrativo como a sus clientes.",
    description: "Se desarrolló una presencia web y una aplicación dirigidas a dos perfiles: el equipo administrativo y los clientes de Pet Protection.",
    scope: [
      "Sitio web para presentar la empresa y sus servicios.",
      "Aplicación pensada para el uso del equipo administrativo y los clientes.",
      "Flujos diferenciados según las necesidades de cada perfil."
    ],
    minimumDelivery: "6 semanas"
  },
  {
    id: 2,
    title: "Catálogo en línea",
    client: "Whisper Store",
    category: "Catálogo en línea",
    summary: "Tienda catálogo en línea para que los clientes puedan conocer la oferta de Whisper Store.",
    description: "Se creó un canal en línea para que Whisper Store presente su catálogo y facilite a sus clientes la consulta de productos.",
    scope: [
      "Organización de la oferta en un catálogo digital.",
      "Fichas de producto con la información e imágenes que proporcione el negocio.",
      "Posible evolución a pedidos o comercio electrónico, si se define como parte de una siguiente etapa."
    ],
    minimumDelivery: "2 semanas"
  },
  {
    id: 3,
    title: "Optimización de pedidos",
    client: "Arepa Town",
    category: "Sistema a medida",
    summary: "Sistema para optimizar la gestión de pedidos de forma rápida y segura, reduciendo errores en el proceso.",
    description: "Se desarrolló una solución a medida para hacer más ágil y seguro el proceso de pedidos de Arepa Town, ayudando a reducir errores operativos.",
    scope: [
      "Digitalización del flujo de recepción y gestión de pedidos.",
      "Validaciones para ayudar a prevenir errores en la información.",
      "Posibilidad de ajustar el flujo a la operación diaria del restaurante."
    ],
    minimumDelivery: "4 semanas"
  },
  {
    id: 4,
    title: "Gestión de parqueadero",
    client: "Parqueadero Medicentro Alcázar",
    category: "Sistema a medida",
    summary: "Sistema de gestión y administración para un parqueadero ubicado en el norte de la ciudad.",
    description: "Se implementó un sistema dedicado a la gestión y administración del Parqueadero Medicentro Alcázar, ubicado en el norte de la ciudad.",
    scope: [
      "Centralización de las tareas de gestión y administración del parqueadero.",
      "Flujos de trabajo ajustables a la operación del establecimiento.",
      "Posibilidad de ampliar módulos y reportes según las necesidades del negocio."
    ],
    minimumDelivery: "4 semanas"
  },
  {
    id: 5,
    title: "Agenda digital para clínica veterinaria",
    client: "Concepto — Clínica veterinaria",
    category: "Proyecto en progreso",
    summary: "Propuesta de sitio web para solicitar citas y ayudar al equipo veterinario a organizar su agenda.",
    description: "Propuesta conceptual —no implementada— para coordinar solicitudes de citas entre clientes y una clínica veterinaria.",
    scope: [
      "Solicitud de citas y consulta de disponibilidad.",
      "Vista administrativa para organizar la agenda.",
      "Posible ampliación con recordatorios, sujeta a definición e integración."
    ],
    minimumDelivery: "4 semanas"
  },
  {
    id: 6,
    title: "Reservas para experiencias turísticas",
    client: "Concepto — Turismo local",
    category: "Proyecto en progreso",
    summary: "Propuesta de plataforma para explorar experiencias locales, consultar disponibilidad y solicitar una reserva.",
    description: "Propuesta conceptual —no implementada— para reunir experiencias turísticas locales y facilitar consultas de disponibilidad y reservas.",
    scope: [
      "Catálogo digital de experiencias con información proporcionada por sus operadores.",
      "Consulta de disponibilidad y envío de solicitudes de reserva.",
      "Posible ampliación con pagos o confirmaciones automáticas, si se acuerda ese alcance."
    ],
    minimumDelivery: "3 semanas"
  }
];

const TEAM = [
  {
    name: "Roberto C. Medina",
    role: "Director de Ingeniería & Fundador",
    specialty: "Arquitectura Cloud, Automatizaciónes, Full Stack & Escalabilidad",
    bio: "Lidera la arquitectura técnica de cada solución asegurando rendimiento impecable, seguridad y código mantenible a largo plazo."
  },
  {
    name: "Stefania Carvajal",
    role: "Directora de Marketing Digital & Estrategia de ventas",
    specialty: "Diseño Minimalista, Publicidades, Marketing, Interfaces & Conversión",
    bio: "Transforma requerimientos complejos en experiencias digitales elegantes, intuitivas y diseñadas específicamente para generar confianza."
  },
  {
    name: "Dilan Buelvas",
    role: "Full-Stack Developer & QA",
    specialty: "React, Java, n8n,TypeScript & Sistemas a Medida",
    bio: "Especialista en construir aplicaciones web y plataformas empresariales ultrarrápidas con integraciones de pago y APIs."
  },
  {
    name: "Sebastian Moreu",
    role: "Mobil, Full-Stack & QA",
    specialty: "Apps Móviles & Aseguramiento de Calidad",
    bio: "Garantiza que cada plataforma funcione a la perfección en cualquier dispositivo y pantalla antes de salir a producción."
  }
];

const TESTIMONIALS = [
  {
    quote: "RS Code entendió exactamente lo que necesitaba nuestra operación en Armenia. Pasamos de depender de terceros a tener un sistema propio elegante que multiplicó nuestras visualizaciones y reconocimiento en solo 3 meses.",
    author: "Kevin Arbelaéz",
    role: "Director General",
    company: "Pet Protection SAS",
    location: "Armenia, Quindío"
  },
  {
    quote: "Su nivel de profesionalismo, claridad en cada entrega y estética en el diseño superó cualquier agencia con la que habíamos trabajado. La app de fidelización hoy es el canal favorito para brindarles la mejor atencion a nuestros clientes.",
    author: "Lupe González",
    role: "Propietaria & Administradora",
    company: "Parquedero Medicentro Alcázar",
    location: "Armenia - Quindio"
  },
  {
    quote: "Automatizaron todo nuestro proceso mayorista sin frenar la operación diaria. Hoy gestionamos el triple de pedidos con menos errores y con una plataforma que inspira total confianza a nuestros clientes.",
    author: "Edwin Salazar",
    role: "Propietario & Gerente Comercial",
    company: "Restaurante Arepa Town",
    location: "Armenia, Quindío"
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Estado del formulario de WhatsApp
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    tipoProyecto: "Sitio Web Corporativo",
    mensaje: ""
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWhatsApp = (customMessage) => {
    const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MESSAGE);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const composedMessage =
      `Hola RS Code, soy *${formData.nombre || "un interesado"}*` +
      (formData.empresa ? ` de la empresa *${formData.empresa}*` : "") +
      `.\n\nMe interesa cotizar: *${formData.tipoProyecto}*.\n\nDetalles del proyecto: ${formData.mensaje || "Me gustaría agendar una asesoría."}`;
    openWhatsApp(composedMessage);
  };

  return (
    <div className="min-h-screen bg-white text-[#1E2C3A] font-sans overflow-x-hidden">
      {/* ==================== NAVBAR ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#1E2C3A]/10 py-3.5 shadow-[0_4px_24px_rgba(30,44,58,0.04)]"
            : "bg-white py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <RSLogo className="h-9 w-auto transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight text-[#1E2C3A]">
                RS CODE
              </span>
              <span className="text-[10px] font-medium tracking-[0.22em] text-[#1E2C3A]/60 uppercase">
                Software Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#inicio" className="text-[#1E2C3A]/75 hover:text-[#1E2C3A] transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="text-[#1E2C3A]/75 hover:text-[#1E2C3A] transition-colors">
              Nosotros
            </a>
            <a href="#equipo" className="text-[#1E2C3A]/75 hover:text-[#1E2C3A] transition-colors">
              Equipo
            </a>
            <a href="#proyectos" className="text-[#1E2C3A]/75 hover:text-[#1E2C3A] transition-colors">
              Proyectos
            </a>
            <a href="#clientes" className="text-[#1E2C3A]/75 hover:text-[#1E2C3A] transition-colors">
              Clientes
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-[#1E2C3A] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#1E2C3A]/90 transition-all shadow-sm hover:shadow-md"
            >
              Habla con nosotros
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg border border-[#1E2C3A]/15 text-[#1E2C3A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#1E2C3A]/10 px-6 py-6 flex flex-col gap-4 shadow-lg">
            {[
              { label: "Inicio", href: "#inicio" },
              { label: "Nosotros", href: "#nosotros" },
              { label: "Equipo", href: "#equipo" },
              { label: "Proyectos", href: "#proyectos" },
              { label: "Clientes", href: "#clientes" },
              { label: "Habla con nosotros", href: "#contacto" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#1E2C3A] py-2 border-b border-[#1E2C3A]/5 last:border-none"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openWhatsApp();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#1E2C3A] text-white px-5 py-3 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Escribir por WhatsApp
            </button>
          </div>
        )}
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section id="inicio" className="pt-32 pb-20 md:pt-44 md:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#1E2C3A]/15 bg-[#1E2C3A]/[0.03] text-xs font-semibold tracking-wide text-[#1E2C3A] mb-7">
                <MapPin className="w-3.5 h-3.5" />
                Armenia, Quindío · Aliado tecnológico para empresas que escalan
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1E2C3A] leading-[1.08] mb-6">
                Ingeniería de software con{" "}
                <span className="relative inline-block">
                  estética limpia
                  <span className="absolute left-0 bottom-1 w-full h-[6px] bg-[#1E2C3A]/10 -z-10"></span>
                </span>{" "}
                y resultados reales.
              </h1>

              <p className="text-lg sm:text-xl text-[#1E2C3A]/70 leading-relaxed max-w-2xl mb-10 font-normal">
                En <strong className="text-[#1E2C3A] font-semibold">RS Code</strong> diseñamos y desarrollamos páginas web, aplicaciones móviles y sistemas a la medida para empresas de Armenia y todo el Eje Cafetero que buscan vender más, automatizar procesos y proyectar total confianza.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#1E2C3A] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#1E2C3A]/90 transition-all shadow-sm hover:shadow-md"
                >
                  Cotizar mi proyecto
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#proyectos"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#1E2C3A] border border-[#1E2C3A]/20 px-8 py-4 rounded-full text-sm font-semibold hover:border-[#1E2C3A] transition-all"
                >
                  Ver proyectos realizados
                </a>
              </div>
            </div>

            {/* Clean Architectural Brand Card */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="border border-[#1E2C3A]/12 rounded-3xl p-8 bg-white shadow-[0_20px_60px_rgba(30,44,58,0.06)] relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <RSLogo className="h-12 w-auto" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E2C3A]/45">
                    Est. Armenia
                  </span>
                </div>
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl border border-[#1E2C3A]/8 bg-[#1E2C3A]/[0.02]">
                    <p className="text-3xl font-extrabold text-[#1E2C3A]">100% Adaptable</p>
                    <p className="text-xs text-[#1E2C3A]/65 mt-1">
                        Código, interfaces personalizables, dominio e infraestructura total desde el día uno.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-[#1E2C3A]/8 bg-[#1E2C3A]/[0.02]">
                    <p className="text-3xl font-extrabold text-[#1E2C3A]">99.9%</p>
                    <p className="text-xs text-[#1E2C3A]/65 mt-1">
                      Estabilidad, rendimiento y soporte continuo post-lanzamiento.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#1E2C3A]/75 pt-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1E2C3A]" />
                    Desarrollo 100% a medida · Respuesta ágil
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mt-20 pt-10 border-t border-[#1E2C3A]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E2C3A]/50 mb-6 text-center sm:text-left">
              Empresas y marcas que confían en RS Code en Armenia y el Eje Cafetero
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
              {[
                "Pet Protection SAS",
                "Whisper Store",
                "Arepa Town",
                "Medicentro Alcazar ",
                "Mieles El Paraíso",
                "Miel La Abejita Feliz",
              ].map((brand) => (
                <div
                  key={brand}
                  className="text-center sm:text-left text-sm font-bold tracking-tight text-[#1E2C3A]/45 hover:text-[#1E2C3A] transition-colors cursor-default"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SOBRE NOSOTROS (4 PILARES) ==================== */}
      <section id="nosotros" className="py-24 bg-[#1E2C3A]/[0.02] border-y border-[#1E2C3A]/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E2C3A]/55 mb-3">
                Sobre Nosotros
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2C3A] leading-tight mb-5">
                Tu socio tecnológico de confianza en Armenia.
              </h2>
              <p className="text-[#1E2C3A]/70 leading-relaxed mb-6">
                Nacimos con una convicción clara: las empresas merecen software que no solo funcione sin fallas, sino que también transmita autoridad, elegancia y sencillez desde el primer clic.
              </p>
              <p className="text-[#1E2C3A]/70 leading-relaxed">
                Acompañamos desde emprendimientos en crecimiento hasta compañías consolidadas del Quindío en su transformación digital, combinando ingeniería sólida con acompañamiento cercano y transparente.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "Código Limpio & Seguro",
                  desc: "Arquitecturas modernas en React, TypeScript y Node.js pensadas para escalar sin dolores de cabeza."
                },
                {
                  icon: Zap,
                  title: "Diseño Minimalista & Rápido",
                  desc: "Interfaces elegantes, limpias y optimizadas para convertir visitantes en clientes en cualquier pantalla."
                },
                {
                  icon: Users,
                  title: "Relación Cercana",
                  desc: "Hablamos tu idioma, sin tecnicismos innecesarios. Comunicación directa y entregas por hitos claros."
                },
                {
                  icon: Award,
                  title: "Respaldo Real",
                  desc: "No entregamos y desaparecemos. Ofrecemos soporte técnico, evolución continua y acompañamiento."
                }
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#1E2C3A]/10 rounded-2xl p-7 hover:border-[#1E2C3A]/30 transition-all hover:shadow-[0_12px_36px_rgba(30,44,58,0.05)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1E2C3A]/5 flex items-center justify-center mb-5 text-[#1E2C3A]">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1E2C3A] mb-2">{pillar.title}</h3>
                  <p className="text-sm text-[#1E2C3A]/68 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PROYECTOS REALIZADOS ==================== */}
      <section id="proyectos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E2C3A]/55 mb-3">
                Portafolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2C3A]">
                Algunos de nuestros proyectos realizados y en progreso.
              </h2>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-white border border-[#1E2C3A]/12 rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#1E2C3A]/40 hover:shadow-[0_18px_48px_rgba(30,44,58,0.07)] hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1E2C3A]/5 text-[11px] font-semibold text-[#1E2C3A]">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#1E2C3A]/55 mb-1.5">
                    {project.client}{project.location ? ` · ${project.location}` : ""}
                  </p>
                  <h3 className="text-xl font-bold text-[#1E2C3A] mb-3 group-hover:underline decoration-1 underline-offset-4">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#1E2C3A]/70 leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                <div>
                  {project.stack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#1E2C3A]/12 text-[#1E2C3A]/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-4 border-t border-[#1E2C3A]/8 text-sm font-semibold text-[#1E2C3A]">
                    <span>Ver caso de éxito</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== EQUIPO DE TRABAJO ==================== */}
      <section id="equipo" className="py-24 bg-[#1E2C3A]/[0.02] border-y border-[#1E2C3A]/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E2C3A]/55 mb-3">
              Nuestro Equipo
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2C3A] mb-4">
              Talento enfocado en excelencia y detalle.
            </h2>
            <p className="text-[#1E2C3A]/70 leading-relaxed">
              Contamos con un equipo multidisciplinario de ingeniería, diseño de experiencia de usuario y estrategia digital comprometido con el éxito de cada proyecto.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-[#1E2C3A]/10 rounded-3xl p-7 hover:border-[#1E2C3A]/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#1E2C3A] text-white flex items-center justify-center font-bold text-lg mb-6 tracking-wide">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="text-lg font-bold text-[#1E2C3A]">{member.name}</h3>
                <p className="text-xs font-semibold text-[#1E2C3A]/60 mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-[#1E2C3A]/70 leading-relaxed mb-4">
                  {member.bio}
                </p>
                <div className="pt-4 border-t border-[#1E2C3A]/8">
                  <p className="text-[11px] font-medium text-[#1E2C3A]/55">
                    {member.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CLIENTES & TESTIMONIOS ==================== */}
      <section id="clientes" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E2C3A]/55 mb-3">
              Experiencias Reales
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2C3A] mb-4">
              Clientes felices en Armenia y el Quindío
            </h2>
            <p className="text-[#1E2C3A]/70">
              La mejor carta de presentación son las relaciones a largo plazo que construimos con cada empresa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="bg-white border border-[#1E2C3A]/12 rounded-3xl p-8 flex flex-col justify-between hover:border-[#1E2C3A]/30 transition-all"
              >
                <div>
                  <Quote className="w-8 h-8 text-[#1E2C3A]/20 mb-5" />
                  <p className="text-sm sm:text-base text-[#1E2C3A]/80 leading-relaxed mb-8">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-5 border-t border-[#1E2C3A]/8">
                  <p className="font-bold text-[#1E2C3A] text-sm">{t.author}</p>
                  <p className="text-xs text-[#1E2C3A]/65 mt-0.5">
                    {t.role} · {t.company}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E2C3A]/50 mt-2">
                    <MapPin className="w-3 h-3" />
                    {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HABLA CON NOSOTROS (WHATSAPP) ==================== */}
      <section id="contacto" className="py-24 bg-[#1E2C3A]/[0.02] border-t border-[#1E2C3A]/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="bg-white border border-[#1E2C3A]/15 rounded-[2rem] p-8 sm:p-12 lg:p-14 shadow-[0_24px_70px_rgba(30,44,58,0.06)]">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E2C3A]/55 mb-3">
                  Habla con nosotros
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2C3A] leading-tight mb-5">
                  Llevemos tu empresa al siguiente nivel digital.
                </h2>
                <p className="text-[#1E2C3A]/70 leading-relaxed mb-8">
                  Cuéntanos brevemente qué necesitas y nuestro equipo te responderá directamente por WhatsApp con una propuesta clara y sin compromisos.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E2C3A] mt-0.5 shrink-0" />
                    <p className="text-sm text-[#1E2C3A]/75">
                      Asesoría inicial gratuita para definir el alcance de tu proyecto.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E2C3A] mt-0.5 shrink-0" />
                    <p className="text-sm text-[#1E2C3A]/75">
                      Atención presencial en Armenia, Quindío y remota para toda Colombia.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E2C3A] mt-0.5 shrink-0" />
                    <p className="text-sm text-[#1E2C3A]/75">
                      Respuesta rápida y directa a través de WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E2C3A] mb-2">
                        Tu nombre *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Andrés Gómez"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#1E2C3A]/20 bg-white text-sm text-[#1E2C3A] placeholder:text-[#1E2C3A]/35 focus:outline-none focus:border-[#1E2C3A] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E2C3A] mb-2">
                        Empresa o negocio
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Café del Parque"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#1E2C3A]/20 bg-white text-sm text-[#1E2C3A] placeholder:text-[#1E2C3A]/35 focus:outline-none focus:border-[#1E2C3A] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E2C3A] mb-2">
                      Tipo de proyecto
                    </label>
                    <select
                      value={formData.tipoProyecto}
                      onChange={(e) => setFormData({ ...formData, tipoProyecto: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#1E2C3A]/20 bg-white text-sm text-[#1E2C3A] focus:outline-none focus:border-[#1E2C3A] transition-colors"
                    >
                      <option>Sitio Web Corporativo</option>
                      <option>Tienda Online / E-commerce</option>
                      <option>Aplicación Móvil (iOS / Android)</option>
                      <option>Sistema Web / Software a Medida</option>
                      <option>Rediseño y Optimización</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E2C3A] mb-2">
                      Cuéntanos sobre tu idea o necesidad
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe brevemente qué buscas lograr..."
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#1E2C3A]/20 bg-white text-sm text-[#1E2C3A] placeholder:text-[#1E2C3A]/35 focus:outline-none focus:border-[#1E2C3A] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#1E2C3A] text-white px-7 py-4 rounded-xl text-sm font-semibold hover:bg-[#1E2C3A]/90 transition-all shadow-sm hover:shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar y continuar por WhatsApp
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-white border-t border-[#1E2C3A]/10 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <RSLogo className="h-8 w-auto" />
            <div>
              <p className="font-extrabold text-sm text-[#1E2C3A]">RS CODE</p>
              <p className="text-xs text-[#1E2C3A]/55">Armenia, Quindío · Colombia</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-[#1E2C3A]/65">
            <a href="#inicio" className="hover:text-[#1E2C3A]">Inicio</a>
            <a href="#nosotros" className="hover:text-[#1E2C3A]">Nosotros</a>
            <a href="#proyectos" className="hover:text-[#1E2C3A]">Proyectos</a>
            <a href="#equipo" className="hover:text-[#1E2C3A]">Equipo</a>
            <a href="#clientes" className="hover:text-[#1E2C3A]">Clientes</a>
          </div>

          <p className="text-xs text-[#1E2C3A]/50">
            © {new Date().getFullYear()} RS Code. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* ==================== MODAL DE DETALLE DE PROYECTO ==================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E2C3A]/50 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-[#1E2C3A]/15 rounded-3xl max-w-2xl w-full p-8 sm:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-[#1E2C3A]/15 text-[#1E2C3A] hover:bg-[#1E2C3A]/5"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1E2C3A]/5 text-xs font-semibold text-[#1E2C3A] mb-4">
              {selectedProject.category}{selectedProject.year ? ` · ${selectedProject.year}` : ""}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E2C3A] mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-sm font-medium text-[#1E2C3A]/60 mb-6">
              {selectedProject.client}{selectedProject.location ? ` — ${selectedProject.location}` : ""}
            </p>

            <p className="text-sm text-[#1E2C3A]/75 leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="mb-6">
              <p className="font-bold text-[#1E2C3A] mb-3">Alcance posible</p>
              <ul className="space-y-2.5 text-sm text-[#1E2C3A]/75 leading-relaxed">
                {selectedProject.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#1E2C3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#1E2C3A]/[0.04] border border-[#1E2C3A]/10 p-4 mb-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1E2C3A]/60 mb-1">
                Plazo mínimo estimado
              </p>
              <p className="text-lg font-bold text-[#1E2C3A]">Desde {selectedProject.minimumDelivery}</p>
            </div>
            <p className="text-xs text-[#1E2C3A]/55 leading-relaxed mb-8">
              Estimación referencial para una primera versión; puede variar según el alcance acordado,
              las integraciones, el contenido y las validaciones. En proyectos conceptuales, es una
              referencia hipotética de implementación.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() =>
                  openWhatsApp(
                    `Hola RS Code, vi el proyecto "${selectedProject.title}" (${selectedProject.client}) y me interesa una solución similar para mi empresa.`
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1E2C3A] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1E2C3A]/90"
              >
                <MessageCircle className="w-4 h-4" />
                Quiero algo similar
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-3.5 rounded-full border border-[#1E2C3A]/20 text-sm font-semibold text-[#1E2C3A] hover:border-[#1E2C3A]"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== BOTÓN FLOTANTE DE WHATSAPP ==================== */}
      <button
        onClick={() => openWhatsApp()}
        aria-label="Hablemos por WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#1E2C3A] text-white pl-4 pr-5 py-3.5 rounded-full shadow-[0_12px_32px_rgba(30,44,58,0.28)] hover:bg-[#1E2C3A]/95 hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
          Hablemos por WhatsApp
        </span>
      </button>
    </div>
  );
}
