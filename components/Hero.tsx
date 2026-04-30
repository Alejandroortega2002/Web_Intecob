'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  type Variants,
} from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { v: '500+', l: 'Proyectos completados' },
  { v: '03', l: 'Áreas técnicas' },
  { v: '24h', l: 'Tiempo de respuesta' },
  { v: '100%', l: 'Boletines certificados' },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll parallax — scoped to the hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Video layer moves up slower than scroll → depth illusion
  const rawVideoY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const videoY = useSpring(rawVideoY, { stiffness: 80, damping: 20 });

  // Overlay brightens slightly on scroll for cinematic fade-out
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.52, 0.82]);

  // Content moves up slightly faster than background → foreground peeling
  const rawContentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const contentY = useSpring(rawContentY, { stiffness: 80, damping: 20 });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-transparent text-white"
      aria-labelledby="hero-heading"
    >
      {/* ── VIDEO LAYER (parallax background) ── */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? {} : { y: videoY }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          className="h-[115%] w-full object-cover object-center"
          style={{ marginTop: '-7.5%' }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── OVERLAYS ── */}
      {/* Gradient left→right — ensures text contrast on left side */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/55 to-ink/20" />
      {/* Gradient top→bottom — anchors content area */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-transparent to-ink/80" />
      {/* Scroll-reactive centre vignette */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ opacity: overlayOpacity, background: 'radial-gradient(ellipse at 30% 50%, rgba(12,13,17,0.0) 30%, rgba(12,13,17,0.7) 100%)' }}
      />

      {/* ── TECH GRID (subtle, over video) ── */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid-fine opacity-25 [background-size:56px_56px]"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 80% at 30% 50%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 30% 50%, #000 40%, transparent 100%)',
        }}
      />

      {/* ── AMBIENT LIGHT (top-right, mimicking workshop lamp) ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-[-10%] h-[600px] w-[600px] rounded-full bg-white/[0.06] blur-[180px]"
      />

      {/* ── CONTENT (slight parallax upward) ── */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pb-28 pt-36 md:pt-44"
        style={reduce ? {} : { y: contentY }}
      >
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/[0.12] bg-white/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-md"
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-pulse-led rounded-full bg-steel-soft" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-steel-soft" />
          </span>
          Instalaciones certificadas · Madrid
        </motion.span>

        {/* Headline */}
        <motion.h1
          id="hero-heading"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.22 } },
          }}
          className="font-display font-extrabold leading-[0.93] tracking-tightest text-[clamp(2.8rem,7.8vw,7rem)]"
        >
          <motion.span variants={lineVariants} className="block">
            Cuando la instalación
          </motion.span>
          <motion.span variants={lineVariants} className="block">
            importa, la confianza
          </motion.span>
          <motion.span variants={lineVariants} className="block text-steel-soft">
            no se negocia.
          </motion.span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-lg text-balance text-base leading-relaxed text-white/60 md:text-lg"
        >
          Ingeniería de telecomunicaciones, instalaciones eléctricas y gestión
          energética con precisión técnica. Madrid, Toledo y Guadalajara.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.82, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#contacto"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-bold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-steel-soft hover:shadow-[0_20px_55px_-15px_rgba(203,213,225,0.55)]"
          >
            <span className="relative z-10">Solicita presupuesto</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 -inset-x-4 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3.5 text-sm font-medium text-white/85 backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/[0.10] hover:text-white"
          >
            Ver servicios
          </a>
          <span className="ml-1 hidden items-center gap-2 text-xs text-white/40 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-steel/70" aria-hidden />
            Compromiso · Calidad · Cumplimiento
          </span>
        </motion.div>

        {/* KPIs */}
        <motion.dl
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 1.0 } },
          }}
          className="mt-20 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-10 md:max-w-3xl md:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div
              key={s.l}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <dt className="font-display text-3xl font-extrabold tracking-tightest text-white md:text-4xl">
                {s.v}
              </dt>
              <dd className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-white/45">
                {s.l}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#servicios"
        aria-label="Desplazar a servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/35 transition-colors hover:text-white/80 md:inline-flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" aria-hidden />
        </motion.span>
      </motion.a>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
