'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const COOKIE_KEY = 'intecob_cookie_consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try { localStorage.setItem(COOKIE_KEY, 'accepted'); } catch { /* noop */ }
    setVisible(false);
  };

  const decline = () => {
    try { localStorage.setItem(COOKIE_KEY, 'declined'); } catch { /* noop */ }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Aviso de cookies"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/[0.09] bg-ink/80 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl md:bottom-6 md:left-6 md:right-auto md:max-w-md"
        >
          {/* Top hairline */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-steel/40 to-transparent"
          />

          <button
            type="button"
            onClick={decline}
            aria-label="Cerrar aviso de cookies"
            className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors hover:border-white/20 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>

          <div className="flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-steel-soft">
              <Cookie className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Usamos cookies</p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                Utilizamos cookies propias para mejorar tu experiencia. Al continuar navegando, aceptas nuestra{' '}
                <a href="/cookies" className="text-white/75 underline underline-offset-2 hover:text-white">
                  política de cookies
                </a>{' '}
                y{' '}
                <a href="/privacidad" className="text-white/75 underline underline-offset-2 hover:text-white">
                  privacidad
                </a>.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={accept}
              className="flex-1 rounded-full bg-white py-2.5 text-center text-sm font-bold text-ink transition-all hover:bg-steel-soft"
            >
              Aceptar
            </button>
            <button
              type="button"
              onClick={decline}
              className="flex-1 rounded-full border border-white/10 bg-white/[0.03] py-2.5 text-center text-sm text-white/60 transition-all hover:border-white/20 hover:text-white"
            >
              Solo necesarias
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
