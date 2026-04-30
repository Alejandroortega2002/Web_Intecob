'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  Cable,
  Zap,
  Gauge,
  Plus,
  Minus,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { SectionHeader } from './SectionHeader';

type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  bullets: string[];
};

const services: Service[] = [
  {
    id: 'telecom',
    icon: Cable,
    title: 'Telecomunicaciones',
    tagline: 'Redes seguras · fibra óptica · datos',
    bullets: [
      'Diseño e instalación de redes corporativas y residenciales',
      'Cableado estructurado de datos Cat6 / Cat6A',
      'Fibra óptica monomodo y multimodo',
      'Conexiones de internet de alto rendimiento',
      'Mantenimiento, monitorización y diagnóstico',
    ],
  },
  {
    id: 'electrica',
    icon: Zap,
    title: 'Instalaciones Eléctricas',
    tagline: 'Obra nueva · reformas · energía renovable',
    bullets: [
      'Obra nueva y reformas integrales',
      'Conexiones generales y mantenimiento preventivo',
      'Cuadros eléctricos, interruptores y diferenciales',
      'Sistemas de energía renovable y autoconsumo solar',
      'Boletines eléctricos y certificaciones oficiales',
    ],
  },
  {
    id: 'energia',
    icon: Gauge,
    title: 'Gestión Energética',
    tagline: 'Optimización · tarifas · ahorro',
    bullets: [
      'Auditoría y optimización del consumo eléctrico',
      'Contratación, cambios y revisión de tarifas',
      'Gestión de incidencias con compañías eléctricas',
      'Asesoramiento técnico continuo',
      'Informes mensuales de ahorro y eficiencia',
    ],
  },
];

export function Services() {
  const [active, setActive] = useState<string | null>('telecom');

  return (
    <section
      id="servicios"
      className="relative scroll-mt-24 bg-transparent py-28 md:py-36"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Servicios"
          title={
            <>
              Tres especialidades.{' '}
              <span className="text-white/45">Una sola exigencia técnica.</span>
            </>
          }
          description="Cubrimos el ciclo completo: diseño, ejecución, certificación y mantenimiento. Trato directo con los socios y red de colaboradores autónomos para escalar sin perder precisión."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.id}
              service={s}
              index={i}
              isActive={active === s.id}
              onToggle={() => setActive(active === s.id ? null : s.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  isActive,
  onToggle,
}: {
  service: Service;
  index: number;
  isActive: boolean;
  onToggle: () => void;
}) {
  const Icon = service.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0 round 16px)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 16px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        'group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 transition-all duration-500',
        'hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-25px_rgba(148,163,184,0.25)]',
        isActive && 'border-white/25',
      )}
    >
      {/* Top hairline gradient */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-steel/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Hover bg gradient */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <header className="flex items-start justify-between gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-steel-soft transition-all duration-500 group-hover:scale-105 group-hover:border-white/25 group-hover:bg-white/[0.06]">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white/30">
          0{index + 1}
        </span>
      </header>

      <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-tightest text-white">
        {service.title}
      </h3>
      <p className="mt-2 text-sm text-white/65">{service.tagline}</p>

      <button
        type="button"
        aria-expanded={isActive}
        aria-controls={`svc-${service.id}`}
        onClick={onToggle}
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-white/20">
          {isActive ? (
            <Minus className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <Plus className="h-3.5 w-3.5" aria-hidden />
          )}
        </span>
        {isActive ? 'Ocultar detalles' : 'Ver detalles técnicos'}
      </button>

      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            id={`svc-${service.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-sm text-white/80">
              {service.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2 inline-block h-1 w-3 flex-none bg-steel"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-steel-soft transition-transform hover:translate-x-0.5"
            >
              Solicitar para este servicio
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
