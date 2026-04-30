'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Play } from 'lucide-react';

export function VideoShowcase() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Video scale + clip reveal as section enters viewport
  const rawScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.88, 1, 1, 0.94]);
  const scale = useSpring(rawScale, { stiffness: 60, damping: 18 });

  const rawY = useTransform(scrollYProgress, [0, 0.5, 1], ['4%', '0%', '-4%']);
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });

  const clipTop = useTransform(scrollYProgress, [0, 0.25], ['18%', '0%']);
  const clipBottom = useTransform(scrollYProgress, [0, 0.25], ['18%', '0%']);

  return (
    <section
      ref={ref}
      id="showcase"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 md:py-28"
      aria-label="Vídeo de nuestras instalaciones"
    >
      {/* Section label */}
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-steel" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/50">
              En primera persona
            </span>
          </div>
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-white/35 md:block">
            Instalaciones Técnicas Ortega Bombín
          </span>
        </motion.div>
      </div>

      {/* Video container with parallax + clip-path reveal */}
      <motion.div
        className="mx-auto max-w-7xl px-6"
        style={{ scale, y }}
      >
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-surface md:rounded-3xl"
          style={{
            clipPath: useTransform(
              scrollYProgress,
              [0, 0.25],
              [
                'inset(18% 4% 18% 4% round 24px)',
                'inset(0% 0% 0% 0% round 24px)',
              ],
            ),
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="aspect-video w-full object-cover"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />

          {/* Bottom label */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-10 md:left-10 md:right-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-steel">
                Cuadro Eléctrico de Alta Precisión
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tightest text-white md:text-4xl">
                Así trabajamos cada día.
              </h2>
            </div>
            <div className="hidden flex-none items-center gap-3 md:flex">
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                <Play className="h-4 w-4 fill-white text-white" aria-hidden />
                <span className="absolute inset-0 animate-ping rounded-full border border-white/20" />
              </span>
              <span className="text-sm text-white/60">Reproduciendo</span>
            </div>
          </div>

          {/* Corner decorations */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-4 top-4 h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-steel/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-4 top-4 h-8 w-8 rounded-tr-xl border-r-2 border-t-2 border-steel/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-steel/50"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-steel/50"
          />
        </motion.div>
      </motion.div>

      {/* Ambient glow behind video */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-96 w-2/3 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[100px]"
      />
    </section>
  );
}
