'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const testimonials = [
  {
    name: 'Martín García',
    role: 'Director de obras · Alcorcón',
    content:
      'Llevamos más de 5 años trabajando con INTECOB en nuestras promociones residenciales. Cumplimiento de plazos ejemplar y calidad de materiales por encima de lo contratado. Los boletines siempre en regla.',
    stars: 5,
    initial: 'M',
  },
  {
    name: 'Lucía Fernández',
    role: 'Gerente · Oficinas Madrid Centro',
    content:
      'Reforma integral de instalaciones eléctricas en 8 plantas en 3 semanas. Trato directo con los socios desde el primer día, sin intermediarios. Presupuesto cerrado y sin sorpresas. Muy recomendable.',
    stars: 5,
    initial: 'L',
  },
  {
    name: 'Carlos Jiménez',
    role: 'Administrador de finca · Toledo',
    content:
      'Instalaron fibra óptica en todo el edificio y gestionaron el cambio de compañía eléctrica. Nos ahorraron más de 400€ al mes en la factura. Servicio técnico impecable y muy buena comunicación.',
    stars: 5,
    initial: 'C',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} estrellas`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
          aria-hidden
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="relative scroll-mt-24 overflow-hidden bg-transparent py-28 md:py-36"
      aria-labelledby="testimonials-heading"
    >
      {/* Ambient */}
      <div aria-hidden className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-steel/[0.04] blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Clientes"
          title={<>Lo que dicen <span className="text-white/40">quienes nos han confiado su proyecto.</span></>}
          description="Cada instalación es nuestra tarjeta de visita. La satisfacción del cliente es el único resultado que nos importa."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 40, clipPath: 'inset(0 0 80% 0 round 16px)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 16px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative isolate overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-20px_rgba(148,163,184,0.15)]"
            >
              {/* Top shimmer */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Quote icon */}
              <Quote
                className="mb-5 h-8 w-8 text-white/10 transition-colors duration-300 group-hover:text-white/15"
                aria-hidden
              />

              {/* Stars */}
              <StarRating count={t.stars} />

              {/* Content */}
              <p className="mt-4 text-sm leading-relaxed text-white/65">&ldquo;{t.content}&rdquo;</p>

              {/* Author */}
              <footer className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-steel/30 to-steel/10 font-display text-sm font-extrabold text-white">
                  {t.initial}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-[11px] text-white/45">{t.role}</p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>

        {/* Google Review prompt */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-3 text-center"
        >
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
            ))}
            <span className="ml-2 text-sm text-white/45">5.0 · Valoración media</span>
          </div>
          <p className="text-xs text-white/30">Más de 50 proyectos completados con éxito en Madrid y alrededores</p>
        </motion.div>
      </div>
    </section>
  );
}
