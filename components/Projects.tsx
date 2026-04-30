'use client';

import { motion } from 'framer-motion';
import {
  Building2, Home, GraduationCap, Briefcase, Sun, Network,
  ArrowUpRight, type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type MouseEvent } from 'react';
import { SectionHeader } from './SectionHeader';

type Project = {
  title: string;
  category: string;
  meta: string;
  icon: LucideIcon;
  span: string;
  photo: string;
  alt: string;
};

const projects: Project[] = [
  {
    title: 'Instalación eléctrica profesional',
    category: 'Instalación Eléctrica',
    meta: 'Obra nueva · cuadro BT · canalización',
    icon: Home,
    span: 'md:col-span-2 md:row-span-2',
    photo: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85',
    alt: 'Electricista realizando instalación en cuadro eléctrico',
  },
  {
    title: 'Cuadro eléctrico industrial',
    category: 'BT · Protecciones',
    meta: 'Interruptores diferenciales · magnetotérmicos',
    icon: Building2,
    span: 'md:col-span-1',
    photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=85',
    alt: 'Cuadro eléctrico industrial con interruptores y protecciones',
  },
  {
    title: 'Canalización y cableado',
    category: 'Redes & Datos',
    meta: 'Cat6A · bandejas · patch panel',
    icon: GraduationCap,
    span: 'md:col-span-1',
    photo: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=85',
    alt: 'Canalización de cables de red en bandeja metálica',
  },
  {
    title: 'Autoconsumo solar fotovoltaico',
    category: 'Energía Renovable',
    meta: '38 kWp · monitorización 24h',
    icon: Sun,
    span: 'md:col-span-2',
    photo: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85',
    alt: 'Instalación de paneles solares fotovoltaicos en cubierta',
  },
  {
    title: 'Oficinas tech, llave en mano',
    category: 'Eléctrica + Datos',
    meta: '8 plantas · reforma integral',
    icon: Briefcase,
    span: 'md:col-span-1',
    photo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=85',
    alt: 'Oficinas modernas con instalación eléctrica y de datos integrada',
  },
  {
    title: 'Infraestructura de fibra óptica',
    category: 'Telecomunicaciones',
    meta: 'Toledo · 4 km · monomodo OS2',
    icon: Network,
    span: 'md:col-span-2',
    photo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    alt: 'Rack de fibra óptica con patch panels en centro de datos',
  },
];

export function Projects() {
  return (
    <section id="proyectos" className="relative scroll-mt-24 bg-transparent py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Proyectos"
          title={<>Trabajos que <span className="text-white/40">demuestran lo que decimos</span>.</>}
          description="Desde una reforma residencial hasta infraestructura de fibra. Los mismos estándares en cada escala."
        />
        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[260px]">
          {projects.map((p, i) => <TiltCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const Icon = project.icon;

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.025)`;
    el.style.transition = 'transform 0.05s linear';
    const glow = el.querySelector<HTMLElement>('.card-glow');
    if (glow) {
      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(180px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(255,255,255,0.12), transparent)`;
    }
  };
  const onMouseLeave = () => {
    const el = cardRef.current; if (!el) return;
    el.style.transform = '';
    el.style.transition = 'transform 0.55s cubic-bezier(0.22,1,0.36,1)';
    const glow = el.querySelector<HTMLElement>('.card-glow');
    if (glow) glow.style.opacity = '0';
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0 round 16px)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 16px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-surface ${project.span}`}
      style={{ willChange: 'transform' }}
    >
      {/* Photo */}
      {!imgError ? (
        <Image
          src={project.photo}
          alt={project.alt}
          fill
          sizes="(max-width:768px) 100vw,(max-width:1200px) 66vw,50vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
          onError={() => setImgError(true)}
        />
      ) : (
        /* Fallback pattern if image fails */
        <span
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-steel/10 to-transparent"
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-all duration-500 group-hover:from-black/80" />

      {/* Mouse-follow highlight */}
      <span aria-hidden className="card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150" />

      {/* Top accent */}
      <span aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icon (hidden until hover) */}
      <header className="relative z-10 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all duration-500 group-hover:border-white/40 group-hover:bg-black/60">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
      </header>

      {/* Content */}
      <div className="relative z-10 flex items-end justify-between gap-4 p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-steel-soft/80">{project.category}</p>
          <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-tightest text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs text-white/60">{project.meta}</p>
        </div>
        <a href="#contacto"
          className="inline-flex flex-none items-center justify-center rounded-full border border-white/20 bg-white/10 p-2.5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:border-white/40 group-hover:bg-white/20">
          <ArrowUpRight className="h-4 w-4 text-white" aria-hidden />
        </a>
      </div>
    </motion.div>
  );
}
