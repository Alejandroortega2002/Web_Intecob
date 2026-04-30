'use client';

import { motion } from 'framer-motion';

const items = [
  'Telecomunicaciones',
  'Instalaciones Eléctricas',
  'Gestión Energética',
  'Fibra Óptica',
  'Cuadros Eléctricos',
  'Autoconsumo Solar',
  'Cat6 / Cat6A',
  'Madrid · Toledo · Guadalajara',
  'Boletines Certificados',
  'Trato Directo',
];

const Sep = () => (
  <span aria-hidden className="mx-6 inline-block h-1 w-1 rounded-full bg-steel/50 align-middle" />
);

export function Marquee() {
  const row = (
    <>
      {items.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="text-sm font-medium uppercase tracking-[0.18em] text-white/55">
            {item}
          </span>
          <Sep />
        </span>
      ))}
    </>
  );

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-white/[0.06] bg-ink-surface/60 py-4 backdrop-blur-sm"
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <span className="flex items-center">{row}{row}</span>
        <span className="flex items-center">{row}{row}</span>
      </motion.div>
    </div>
  );
}
