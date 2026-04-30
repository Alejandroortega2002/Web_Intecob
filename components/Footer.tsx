import { Phone, Mail, MapPin, Zap } from 'lucide-react';

const navGroups = [
  {
    title: 'Servicios',
    links: [
      { label: 'Telecomunicaciones', href: '#servicios' },
      { label: 'Instalaciones eléctricas', href: '#servicios' },
      { label: 'Gestión energética', href: '#servicios' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Cómo trabajamos', href: '#como-trabajamos' },
      { label: 'Experiencia', href: '#experiencia' },
      { label: 'Proyectos', href: '#proyectos' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Aviso legal', href: '/aviso-legal' },
      { label: 'Política de privacidad', href: '/privacidad' },
      { label: 'Política de cookies', href: '/cookies' },
    ],
  },
];

function LogoMark() {
  return (
    <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/10 to-white/[0.03]">
      <Zap className="h-4 w-4 text-steel-soft" aria-hidden />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent" />
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <a href="#" className="flex items-center gap-3" aria-label="INTECOB inicio">
            <LogoMark />
            <div className="leading-tight">
              <p className="font-display text-base font-extrabold tracking-tight text-white">INTECOB</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Ortega Bombín</p>
            </div>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
            Instalaciones Técnicas Ortega Bombín. Telecomunicaciones, eléctricas y
            gestión energética con más de 60 años de experiencia conjunta.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" aria-hidden />
              <a href="tel:+34629922886" className="hover:text-white">+34 629 922 886</a>
              <span className="text-white/30">·</span>
              <a href="tel:+34636956728" className="hover:text-white">+34 636 956 728</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent" aria-hidden />
              <a href="mailto:intecob@gmail.com" className="hover:text-white">intecob@gmail.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" aria-hidden />
              <span>Tablas de Daimiel 2 · 28924 Alcorcón, Madrid</span>
            </li>
          </ul>

          {/* Social / WhatsApp */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://wa.me/34629922886"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp INTECOB"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-all hover:border-green-500/40 hover:bg-green-500/10 hover:text-green-400"
            >
              {/* WhatsApp SVG */}
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>

        {navGroups.map((g) => (
          <div key={g.title}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              {g.title}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {g.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-white/45 md:flex-row md:items-center">
          <p>© {year} Instalaciones Técnicas Ortega Bombín S.L. Todos los derechos reservados.</p>
          <p className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Compromiso · Calidad · Cumplimiento
          </p>
        </div>
      </div>
    </footer>
  );
}
