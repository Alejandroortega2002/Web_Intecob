'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, BadgeCheck, Clock, MapPin, ArrowRight } from 'lucide-react';

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Compromiso',
    text: 'Trato directo con los socios. Sin intermediarios ni promesas que no podamos cumplir.',
    delay: 0,
  },
  {
    icon: BadgeCheck,
    title: 'Calidad',
    text: 'Materiales certificados, ejecución por técnicos cualificados y boletines oficiales.',
    delay: 0.1,
  },
  {
    icon: Clock,
    title: 'Cumplimiento',
    text: 'Plazos pactados se respetan. Comunicación constante y transparencia en cada fase.',
    delay: 0.2,
  },
];

const zones = ['Madrid', 'Toledo', 'Guadalajara', 'Comunidades limítrofes'];

export function Trust() {
  return (
    <section
      id="confianza"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/[0.07] bg-black/15 py-24 md:py-32"
      aria-label="Valores y zonas de actuación"
    >
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-white/[0.025] blur-[160px]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-steel/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Top heading */}
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/50">
              <span className="h-px w-8 bg-steel" />
              Por qué INTECOB
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.03] tracking-tightest text-white">
              Compromiso, calidad y cumplimiento.{' '}
              <span className="text-white/40">Los tres pilares, sin excepciones.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 md:items-end"
          >
            <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-right">
              Cada proyecto tratado como si fuera único — porque para el cliente lo es.
            </p>
            <a href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-ink">
              Hablemos del tuyo
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          </motion.div>
        </div>

        {/* Pillar cards */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30, clipPath: 'inset(0 0 60% 0 round 16px)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 16px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-surface p-6 transition-colors hover:border-white/20"
              >
                {/* Hover shimmer */}
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-steel/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-steel transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/[0.08] group-hover:text-steel-soft">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>

                <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.text}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Location card — slide from right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-surface"
        >
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-10 md:p-8">
            <div className="flex-none">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-steel">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-white">
                Operamos en
              </h3>
              <p className="mt-1.5 text-sm text-white/55">Servicio técnico en Madrid y comunidades limítrofes.</p>
            </div>

            <div className="flex flex-wrap gap-2 sm:flex-1">
              {zones.map((z, i) => (
                <motion.span
                  key={z}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/80"
                >
                  {z}
                </motion.span>
              ))}
            </div>

            <div className="border-t border-white/[0.07] pt-4 text-[11px] uppercase tracking-[0.2em] text-white/40 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0 sm:text-right">
              Tablas de Daimiel 2<br />28924 Alcorcón · Madrid
            </div>
          </div>

          {/* Decorative lines */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-steel/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
