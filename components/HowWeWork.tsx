'use client';

import { motion } from 'framer-motion';
import {
  MessageSquare,
  FileText,
  Wrench,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consulta inicial',
    description:
      'Nos cuentas qué necesitas. Analizamos tu proyecto, ubicación y plazos. Sin compromiso y con respuesta en menos de 24h.',
    color: 'from-blue-500/20 to-blue-500/0',
    border: 'group-hover:border-blue-500/30',
    glow: 'rgba(59,130,246,0.15)',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Presupuesto detallado',
    description:
      'Recibes una propuesta clara con materiales, plazos y coste final sin letra pequeña. Precio cerrado, sin sorpresas.',
    color: 'from-violet-500/20 to-violet-500/0',
    border: 'group-hover:border-violet-500/30',
    glow: 'rgba(139,92,246,0.15)',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Ejecución técnica',
    description:
      'Equipo propio y colaboradores cualificados. Materiales certificados. Comunicación constante durante toda la obra.',
    color: 'from-amber-500/20 to-amber-500/0',
    border: 'group-hover:border-amber-500/30',
    glow: 'rgba(245,158,11,0.15)',
  },
  {
    number: '04',
    icon: BadgeCheck,
    title: 'Entrega y certificación',
    description:
      'Boletines oficiales, certificados y garantía documentada. Mantenimiento post-obra disponible bajo contrato.',
    color: 'from-emerald-500/20 to-emerald-500/0',
    border: 'group-hover:border-emerald-500/30',
    glow: 'rgba(16,185,129,0.15)',
  },
];

export function HowWeWork() {
  return (
    <section
      id="como-trabajamos"
      className="relative scroll-mt-24 overflow-hidden bg-black/20 py-28 md:py-36"
      aria-labelledby="how-heading"
    >
      {/* Ambient */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-white/[0.02] blur-[160px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-steel/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Cómo trabajamos"
          title={<>Cuatro pasos. <span className="text-white/40">Un solo responsable.</span></>}
          description="Sin intermediarios ni sorpresas. Desde la primera llamada hasta el boletin oficial, todo queda en manos de nuestro equipo."
        />

        {/* Steps grid */}
        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[52px] left-[12.5%] right-[12.5%] hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-2xl border border-white/[0.08] bg-ink p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-20px_var(--glow)]`}
                style={{ '--glow': step.glow } as React.CSSProperties}
              >
                {/* Number badge */}
                <div className="relative mb-6 flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${step.color} text-white/80 transition-all duration-500 group-hover:border-white/25 group-hover:text-white`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-display text-4xl font-extrabold tracking-tightest text-white/[0.06] transition-all duration-500 group-hover:text-white/10">
                    {step.number}
                  </span>
                </div>

                {/* Connector dot (desktop) */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-[1px] left-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-surface bg-steel/60 lg:block"
                />

                <h3 className="font-display text-lg font-extrabold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {step.description}
                </p>

                {/* Hover shimmer top */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-steel/50 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 flex flex-col items-center gap-4 text-center"
        >
          <p className="text-sm text-white/45">¿Listo para empezar?</p>
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-steel-soft hover:shadow-[0_20px_55px_-15px_rgba(203,213,225,0.5)]"
          >
            Solicitar consulta gratuita
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
