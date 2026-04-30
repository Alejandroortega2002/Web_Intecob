'use client';

import { motion } from 'framer-motion';
import { Counter } from './Counter';
import { SectionHeader } from './SectionHeader';

const milestones = [
  {
    year: '1965',
    title: 'Origen del oficio',
    text: 'Nace la primera generación con instalaciones eléctricas tradicionales en Madrid.',
  },
  {
    year: '1990',
    title: 'Era de las redes',
    text: 'Especialización en cableado estructurado y comunicaciones para empresas y oficinas.',
  },
  {
    year: '2010',
    title: 'Fibra óptica',
    text: 'Despliegue de redes ópticas para edificios, colegios e infraestructuras.',
  },
  {
    year: '2020',
    title: 'Energía renovable',
    text: 'Integración de autoconsumo solar y servicios de gestión energética avanzada.',
  },
  {
    year: 'Hoy',
    title: 'Ortega Bombín',
    text: 'Dos socios, 60+ años conjuntos y red de colaboradores para proyectos a cualquier escala.',
  },
];

const counters = [
  { to: 60, suffix: '+', label: 'Años de experiencia conjunta' },
  { to: 3, suffix: '', label: 'Áreas técnicas integradas' },
  { to: 100, suffix: '%', label: 'Trato directo y personalizado' },
  { to: 24, suffix: 'h', label: 'Tiempo de respuesta medio' },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative scroll-mt-24 overflow-hidden bg-black/20 py-28 md:py-36"
      aria-labelledby="experience-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Experiencia"
          title={
            <>
              60 años haciendo que las cosas{' '}
              <span className="text-accent">funcionen</span>.
            </>
          }
          description="Cada hito de nuestra trayectoria responde a una decisión: incorporar la tecnología que el cliente realmente va a necesitar. Sin moda, con criterio."
        />

        {/* Counters */}
        <div className="mb-20 grid grid-cols-2 gap-x-8 gap-y-10 border-y border-white/10 py-12 md:grid-cols-4">
          {counters.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="font-display text-5xl font-extrabold tracking-tightest text-white md:text-6xl">
                <Counter to={c.to} suffix={c.suffix} />
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-white/50">
                {c.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <ol className="relative">
          <span
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-steel/40 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2"
          />
          {milestones.map((m, i) => (
            <motion.li
              key={m.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative grid grid-cols-[28px_1fr] items-start gap-6 pb-12 last:pb-0 md:grid-cols-2 md:gap-12 ${
                i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <span
                aria-hidden
                className="relative mt-2 inline-flex h-3.5 w-3.5 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2"
              >
                <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-steel/30" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-steel-soft shadow-[0_0_14px_rgba(203,213,225,0.5)]" />
              </span>

              <div className={i % 2 === 1 ? 'md:pl-12 md:text-left' : 'md:pr-12 md:text-right'}>
                <p className="font-display text-3xl font-extrabold tracking-tightest text-white">
                  {m.year}
                </p>
                <h3 className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                  {m.title}
                </h3>
                <p className="mt-3 max-w-md text-sm text-white/65 md:max-w-none">
                  {m.text}
                </p>
              </div>
              <div aria-hidden className="hidden md:block" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
