/**
 * PÁGINA: Sobre Nosotros — Seven One Creativos
 * Diseño 100% integrado al Design System existente (VOLT Outlet).
 * Para integrar al proyecto: copiar el componente <AboutPage /> y
 * añadirlo al router con la ruta /sobre-nosotros.
 * Header y Footer son idénticos a los del ecommerce.
 */

import { useState, useRef } from "react";
import {
  ChevronRight,
  Truck,
  RefreshCw,
  Shield,
  Star,
  Check,
  Target,
  Eye,
  Award,
  Lightbulb,
  Palette,
  Handshake,
  UserCheck,
  Globe,
  Scissors,
  Cpu,
  Package,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

// ─── Sección 1: Hero ──────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-neutral-900"
      style={{ height: "min(88vh, 720px)" }}
    >
      <img
        src="/images/sobreNosotros/Instalaciones/areas/banner_pag.webp"
        alt="Seven One Creativos — Taller de prendas premium"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

      <div className="relative h-full flex flex-col justify-end px-8 md:px-16 pb-16 md:pb-24 max-w-[1440px] mx-auto">
        <div className="max-w-xl">
          <p className="text-white/50 text-[11px] tracking-[0.35em] uppercase mb-4 font-medium">
            Personalización · Confección · Identidad
          </p>

          <h1
            className="font-['Anton'] text-white leading-[0.92] mb-5"
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
          >
            CONOCE
            <br />
            SEVEN ONE
          </h1>

          <p className="text-white/70 text-base md:text-lg font-light leading-relaxed mb-8 max-w-md">
            Diseñamos y personalizamos prendas de alta calidad para personas,
            empresas y marcas, combinando creatividad, tecnología y excelente
            confección.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/573112888196"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white text-foreground px-7 py-3.5 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-all"
            >
              CONTÁCTANOS
              <ChevronRight className="..." />
            </a>

            
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sección 2: Nuestra Historia ──────────────────────────────────────────────

const TIMELINE = [
  { year: "2017", title: "Fundación", desc: "Seven One Creativos nace con una máquina, una idea y mucha pasión." },
  { year: "2020", title: "Primeras personalizaciones", desc: "Comenzamos a trabajar con empresas locales produciendo uniformes corporativos y prendas promocionales." },
  { year: "2022", title: "Nuestro primer exito", desc: "Incursionamos en productos con estampados para todo tipo de publico." },
  { year: "2024", title: "Expansión del taller", desc: "Incorporamos nuevos equipos de bordado y tecnología DTF para ampliar nuestra capacidad de producción." },
  { year: "2026", title: "Colecciones propias", desc: "Trabajamos en productos que representan nuestra identidad" },
];

function HistoriaSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">

        {/* Label */}
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-4">Nuestra historia</p>

        {/* Top split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 md:mb-20">
          <div className="flex flex-col justify-center">
            <h2 className="font-['Anton'] leading-tight mb-6 text-foreground" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              MÁS DE 7 AÑOS<br />CREANDO IDENTIDAD
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
              Fundada en Bogotá, Colombia, en 2015, Seven One Creativos inició su trayectoria con el propósito de desarrollar soluciones innovadoras dentro del sector creativo. A lo largo de más de una década de experiencia, la empresa ha evolucionado para consolidarse como una marca especializada en el diseño, confección y comercialización de prendas de vestir de alta calidad para empresas, organizaciones y clientes particulares.
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Actualmente, Seven One Creativos combina procesos de fabricación, personalización y desarrollo de marca propia para ofrecer productos que responden a las necesidades del mercado moderno. Su portafolio incluye prendas corporativas, uniformes, ropa promocional y colecciones exclusivas, comercializadas a través de diferentes canales digitales, lo que le permite atender clientes en todo el territorio nacional con eficiencia, innovación y altos estándares de calidad.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <img
                src="/images/sobreNosotros/Instalaciones/areas/area-bordado.webp"
                alt="Taller de producción"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-muted mt-8">
              <img
                src="/images/sobreNosotros/Instalaciones/areas/area-confeccion.webp"
                alt="Proceso de personalización"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="border-t border-border pt-12">
          <div className="relative">
            {/* Horizontal line desktop */}
            <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-border" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
              {TIMELINE.map((item, i) => (
                <div key={item.year} className="relative flex md:flex-col gap-5 md:gap-0">
                  {/* Dot */}
                  <div className="md:mb-8 flex-shrink-0 relative flex items-center md:items-start">
                    <div className="w-12 h-12 border-2 border-foreground bg-background flex items-center justify-center flex-shrink-0 relative z-10">
                      <span className="font-['Anton'] text-xs tracking-wider">{item.year}</span>
                    </div>
                    {/* Vertical connector on mobile */}
                    {i < TIMELINE.length - 1 && (
                      <div className="md:hidden absolute left-6 top-12 w-px h-full bg-border" style={{ height: "calc(100% + 2rem)" }} />
                    )}
                  </div>
                  <div className="md:pt-0 pb-8 md:pb-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-1.5 mt-1 md:mt-0">{item.title}</p>
                    <p className="text-[12px] text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sección 3 & 4: Misión y Visión ──────────────────────────────────────────

function MisionVisionSection() {
  return (
    <section className="py-20 bg-secondary border-y border-border">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Misión */}
          <div className="bg-card border border-border p-8 md:p-10 flex flex-col gap-6 group hover:border-foreground/20 transition-colors">
            <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:border-foreground/30 transition-colors">
              <Target className="w-5 h-5 text-foreground" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-2">Misión</p>
              <h3 className="font-['Anton'] text-2xl md:text-3xl tracking-wider text-foreground mb-4 leading-tight">
                CREAR PRENDAS<br />CON PROPÓSITO
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Brindar soluciones de personalización textil de alta calidad que permitan a personas, empresas y marcas expresar su identidad de forma auténtica, con acabados profesionales, atención cercana y entregas confiables en todo el territorio nacional.
              </p>
            </div>
          </div>

          {/* Visión */}
          <div className="bg-foreground border border-foreground p-8 md:p-10 flex flex-col gap-6">
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-2">Visión</p>
              <h3 className="font-['Anton'] text-2xl md:text-3xl tracking-wider text-white mb-4 leading-tight">
                UNA MARCA<br />QUE TRASCIENDE
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Ser una marca líder en la industria de la moda colombiana, reconocida por desarrollar colecciones que combinan diseño, funcionalidad y calidad, expandiendo nuestra presencia a nivel nacional e internacional. Aspiramos a inspirar a miles de personas a través de prendas que reflejen autenticidad, innovación y una identidad que trascienda el producto para convertirse en un estilo de vida.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sección 5: Valores ───────────────────────────────────────────────────────

const VALORES = [
  { icon: <Award className="w-5 h-5" />, title: "Calidad", desc: "Cuidamos cada etapa del proceso de confección para entregar prendas con buenos acabados, materiales de calidad y una presentación que represente nuestra marca.." },
  { icon: <Lightbulb className="w-5 h-5" />, title: "Innovación", desc: "Incorporamos constantemente nuevas tecnologías y técnicas de personalización para mantenernos a la vanguardia." },
  { icon: <Palette className="w-5 h-5" />, title: "Creatividad", desc: "Tu idea es nuestro punto de partida. La convertimos en realidad con diseño, color y precisión." },
  { icon: <Handshake className="w-5 h-5" />, title: "Compromiso", desc: "Cumplimos plazos, honramos acuerdos y respondemos por cada pedido que sale de nuestras manos." },
  { icon: <UserCheck className="w-5 h-5" />, title: "Personalización", desc: "No producimos en masa sin sentido. Cada cliente tiene necesidades únicas y las atendemos como tales." },
  { icon: <Globe className="w-5 h-5" />, title: "Servicio", desc: "Atención real, humana y rápida. Estamos disponibles antes, durante y después de cada pedido." },
];

function ValoresSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-3">Nuestros valores</p>
          <h2 className="font-['Anton'] leading-tight text-foreground" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            LO QUE NOS DEFINE
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {VALORES.map((v, i) => (
            <div
              key={v.title}
              className="border border-border p-7 flex flex-col gap-4 group hover:border-foreground/25 hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="text-foreground">{v.icon}</div>
                <span className="font-['Anton'] text-4xl text-foreground/5 leading-none">0{i + 1}</span>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-2">{v.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sección 6: Por qué elegirnos ────────────────────────────────────────────

const RAZONES = [
  "Producción 100% propia",
  "Bordado profesional de alta definición",
  "Tecnología DTF de última generación",
  "Vinilo textil de larga duración",
  "Hoodies premium con tela de alta gramaje",
  "Uniformes empresariales a medida",
  "Atención personalizada desde el primer contacto",
  "Envíos a todo el país con seguimiento",
];

function PorQueSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary border-y border-border">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-3">Por qué elegirnos</p>
            <h2 className="font-['Anton'] leading-tight text-foreground mb-8" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              LA DIFERENCIA<br />QUE SE NOTA
            </h2>
            <ul className="space-y-3 mb-10">
              {RAZONES.map(r => (
                <li key={r} className="flex items-start gap-3">
                  <div className="w-5 h-5 border border-foreground flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-foreground" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/573112888196"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-foreground px-7 py-3.5 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-all"
              >
                CONTÁCTANOS
                <ChevronRight className="..." />
              </a>
              
            </div>
          </div>

          {/* Right: image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <img
                src="/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_2.webp"
                alt="Producción Seven One Creativos"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -left-5 md:-left-8 bg-foreground text-background p-5 md:p-6 shadow-xl">
              <p className="font-['Anton'] text-3xl md:text-4xl tracking-wider leading-none mb-1">+1K</p>
              <p className="text-[11px] text-white/60 uppercase tracking-widest">Pedidos completados</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sección 7: Proceso ───────────────────────────────────────────────────────

const PROCESO = [
  { num: "01", icon: <Palette className="w-5 h-5" />, title: "Diseño", desc: "Trabajamos junto a ti para crear o adaptar tu diseño a los estándares de producción textil." },
  { num: "02", icon: <Scissors className="w-5 h-5" />, title: "Producción", desc: "Seleccionamos la prenda base ideal y preparamos todos los materiales necesarios para tu pedido." },
  { num: "03", icon: <Cpu className="w-5 h-5" />, title: "Personalización", desc: "Aplicamos bordado, DTF, vinilo o serigrafía según el acabado acordado con precisión milimétrica." },
  { num: "04", icon: <Shield className="w-5 h-5" />, title: "Control de calidad", desc: "Revisamos cada pieza individualmente para garantizar que cumple nuestros altos estándares." },
  { num: "05", icon: <Package className="w-5 h-5" />, title: "Entrega", desc: "Empacamos y enviamos tu pedido con seguimiento en tiempo real a cualquier punto del país." },
];

function ProcesoSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="max-w-xl mb-12 md:mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-3">Nuestro proceso</p>
          <h2 className="font-['Anton'] leading-tight text-foreground" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            DE LA IDEA<br />A TUS MANOS
          </h2>
        </div>

        {/* Desktop horizontal */}
        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute top-8 left-0 right-0 h-px bg-border" />
            <div className="grid grid-cols-5 gap-6">
              {PROCESO.map((step, i) => (
                <div key={step.num} className="flex flex-col">
                  <div className="relative mb-8">
                    <div className="w-16 h-16 border-2 border-foreground bg-background flex items-center justify-center relative z-10">
                      <div className="text-foreground">{step.icon}</div>
                    </div>
                    {i < PROCESO.length - 1 && (
                      <div className="absolute top-8 left-16 flex items-center" style={{ width: "calc(100% - 64px + 24px)" }}>
                        <ChevronRight className="w-4 h-4 text-foreground/30 absolute right-0 -translate-y-1/2" style={{ top: "50%" }} />
                      </div>
                    )}
                  </div>
                  <span className="font-['Anton'] text-3xl text-foreground/8 leading-none mb-3">{step.num}</span>
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-2">{step.title}</p>
                  <p className="text-[12px] text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="lg:hidden space-y-0">
          {PROCESO.map((step, i) => (
            <div key={step.num} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-2 border-foreground bg-background flex items-center justify-center flex-shrink-0">
                  <div className="text-foreground scale-90">{step.icon}</div>
                </div>
                {i < PROCESO.length - 1 && <div className="w-px flex-1 bg-border my-2" style={{ minHeight: "2rem" }} />}
              </div>
              <div className="pb-8 pt-1.5 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 mb-0.5">{step.num}</p>
                <p className="text-sm font-bold uppercase tracking-wider text-foreground mb-1.5">{step.title}</p>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sección 8: Galería ───────────────────────────────────────────────────────

const GALERIA = [
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium" },
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium", },
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium", },
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium", },
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium", },
  { src: "/images/sobreNosotros/Instalaciones/areas/nuestro-trabajo_1.webp", label: "Hoodies premium", },
];

function GaleriaSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-secondary border-y border-border">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-3">Galería</p>
            <h2 className="font-['Anton'] leading-tight text-foreground" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              NUESTRO TRABAJO
            </h2>
          </div>
          
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {GALERIA.map((item, i) => (
            <div
              key={i}
              className="relative overflow-hidden bg-muted cursor-pointer group"
              style={{ aspectRatio: i === 0 || i === 5 ? "4/5" : "3/4" }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={item.src}
                alt={item.label}
                className={`w-full h-full object-cover transition-transform duration-700 ${hovered === i ? "scale-105" : "scale-100"}`}
              />
              <div className={`absolute inset-0 bg-black/40 flex items-end p-4 transition-opacity duration-300 ${hovered === i ? "opacity-100" : "opacity-0"}`}>
                <span className="text-white text-[11px] font-bold uppercase tracking-widest">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sección 9: Testimonios ───────────────────────────────────────────────────

const TESTIMONIOS = [
  {
    name: "Carlos Medina",
    role: "Lorem Ipsum has",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format",
    rating: 5,
    comment: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    name: "Valentina Torres",
    role: "Lorem Ipsum has",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format",
    rating: 5,
    comment: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    name: "Andrés Fuentes",
    role: "Lorem Ipsum has",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format",
    rating: 5,
    comment: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
];

function TestimoniosSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-3">Opiniones</p>
          <h2 className="font-['Anton'] leading-tight text-foreground" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            LO QUE DICEN<br />NUESTROS CLIENTES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIOS.map((t, i) => (
            <div
              key={t.name}
              className={`border border-border p-7 flex flex-col gap-5 transition-all duration-300 hover:border-foreground/20 hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)] ${i === 1 ? "md:-translate-y-2" : ""}`}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-3.5 h-3.5 fill-foreground text-foreground" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                "{t.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-10 h-10 object-cover bg-muted flex-shrink-0"
                />
                <div>
                  <p className="text-xs font-bold text-foreground">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mt-14 border border-border">
          {[
            { num: "+1000", label: "Pedidos completados" },
            { num: "+200", label: "Clientes satisfechos" },
            { num: "+7 años", label: "De experiencia" },
            { num: "97%", label: "Clientes que repiten" },
          ].map(stat => (
            <div key={stat.label} className="bg-background py-8 px-6 text-center">
              <p className="font-['Anton'] text-3xl md:text-4xl tracking-wider text-foreground leading-none mb-2">{stat.num}</p>
              <p className="text-[11px] text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sección 10: Banner final ─────────────────────────────────────────────────

function BannerFinalSection() {
  return (
    <section className="relative overflow-hidden bg-foreground py-20 md:py-28">
      <img
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=600&fit=crop&auto=format"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />
      <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4">¿Listo para empezar?</p>
        <h2 className="font-['Anton'] text-white leading-tight mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          PERSONALIZA TUS<br />PRENDAS HOY
        </h2>
        <p className="text-white/60 text-sm md:text-base font-light mb-10 max-w-md mx-auto leading-relaxed">
          Desde una unidad hasta grandes volúmenes. Bordado, DTF, vinilo y más. Con la calidad y puntualidad que te mereces.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/573112888196"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white text-foreground px-7 py-3.5 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-all"
            >
              CONTÁCTANOS
              <ChevronRight className="..." />
            </a>

        </div>
      </div>
    </section>
  );
}

// ─── About Page (componente principal exportable) ─────────────────────────────

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground font-['DM_Sans',sans-serif]">
      <HeroSection />
      <HistoriaSection />
      <MisionVisionSection />
      <ValoresSection />
      <PorQueSection />
      <ProcesoSection />
      <GaleriaSection />
      <TestimoniosSection />
      <BannerFinalSection />
    </main>
  );
}
// ─── App ──────────────────────────────────────────────────────────────────────
