'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#como-trabajamos', label: 'Proceso' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#contacto', label: 'Contacto' },
];

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        'relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/10 to-white/[0.03]',
        className,
      )}
    >
      <Zap className="h-4 w-4 text-steel-soft" aria-hidden />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent" />
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observers = new Map<string, IntersectionObserver>();

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(`#${id}`);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
      );
      obs.observe(el);
      observers.set(id, obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Body scroll lock on mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={clsx('fixed inset-x-0 top-0 z-50 px-4 transition-[padding] duration-500', scrolled ? 'pt-3' : 'pt-5')}
    >
      <div
        className={clsx(
          'mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5',
          scrolled
            ? 'border border-white/[0.09] bg-ink/60 py-2.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl'
            : 'border border-transparent bg-transparent py-3',
        )}
      >
        {/* Brand */}
        <a href="#" className="group flex items-center gap-3" aria-label="INTECOB — Inicio">
          <LogoMark className="transition-all duration-300 group-hover:border-steel/50 group-hover:shadow-[0_0_18px_rgba(148,163,184,0.25)]" />
          <div className="leading-tight">
            <p className="font-display text-base font-extrabold tracking-tight text-white">INTECOB</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">Ortega Bombín</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={clsx(
                    'group relative inline-flex items-center rounded-full px-4 py-2 text-sm transition-colors',
                    active === l.href
                      ? 'text-white'
                      : 'text-white/55 hover:text-white',
                  )}
                >
                  {l.label}
                  <span
                    className={clsx(
                      'pointer-events-none absolute inset-x-4 -bottom-0.5 h-px bg-steel transition-transform duration-300',
                      active === l.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+34629922886" className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white">
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span>629 922 886</span>
          </a>
          <a
            href="#contacto"
            className="group relative ml-1 inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-ink"
          >
            <span className="relative z-10">Presupuesto</span>
          </a>
        </div>

        {/* Mobile burger */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.07] md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-ink/80 p-3 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={clsx(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors hover:bg-white/[0.05] hover:text-white',
                      active === l.href ? 'text-white' : 'text-white/80',
                    )}
                  >
                    <span>{l.label}</span>
                    <span className="text-white/25">→</span>
                  </a>
                </li>
              ))}
              <li className="mt-1 grid gap-2 px-1 pt-2">
                <a
                  href="tel:+34629922886"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/80"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  +34 629 922 886
                </a>
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-white px-4 py-3 text-center text-sm font-bold text-ink"
                >
                  Solicita presupuesto
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
