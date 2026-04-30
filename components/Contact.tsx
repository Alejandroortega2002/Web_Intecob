'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { motion } from 'framer-motion';
import {
  Send, Phone, Mail, MapPin, Clock,
  CheckCircle2, AlertTriangle, ArrowRight,
} from 'lucide-react';
import { submitContact, type ContactState } from '@/app/actions/contact';
import { SectionHeader } from './SectionHeader';

const initial: ContactState = { status: 'idle' };

type ContactItem = {
  icon: typeof Phone;
  label: string;
  lines: { text: string; href?: string }[];
};

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    label: 'Teléfonos',
    lines: [
      { text: '+34 629 922 886', href: 'tel:+34629922886' },
      { text: '+34 636 956 728', href: 'tel:+34636956728' },
    ],
  },
  { icon: Mail, label: 'Email', lines: [{ text: 'intecob@gmail.com', href: 'mailto:intecob@gmail.com' }] },
  { icon: MapPin, label: 'Dirección', lines: [{ text: 'Tablas de Daimiel 2, 28924 Alcorcón, Madrid' }] },
  { icon: Clock, label: 'Horario', lines: [{ text: 'Lunes a Domingo · 9:00 – 18:00' }] },
];

export function Contact() {
  const [state, formAction] = useActionState(submitContact, initial);

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-black/20 py-28 md:py-36"
      aria-labelledby="contact-heading"
    >
      {/* Ambient */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-20 h-[560px] w-[560px] rounded-full bg-white/[0.025] blur-[180px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-steel/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contacto"
          title={<>¿Tienes un proyecto? <span className="text-steel-soft">Hablemos.</span></>}
          description="Cuéntanos qué necesitas. Respondemos en menos de 24h laborables con una propuesta clara y sin compromisos."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          {/* Contact info */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
            className="flex flex-col gap-3"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, x: -24 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  whileHover={{ x: 4, transition: { duration: 0.25 } }}
                  className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-ink p-5 transition-colors hover:border-white/20"
                >
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-steel transition-all duration-300 group-hover:border-white/20 group-hover:text-steel-soft">
                    <Icon className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">{item.label}</p>
                    <ul className="mt-1.5 space-y-0.5">
                      {item.lines.map((l) => (
                        <li key={l.text} className="text-sm text-white/80">
                          {l.href
                            ? <a href={l.href} className="hover:text-white transition-colors">{l.text}</a>
                            : l.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}

            {/* WhatsApp card */}
            <motion.a
              href="https://wa.me/34629922886?text=Hola%2C%20me%20gustar%C3%ADa%20pedir%20un%20presupuesto."
              target="_blank"
              rel="noopener noreferrer"
              variants={{
                hidden: { opacity: 0, x: -24 },
                show: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ x: 4, scale: 1.01, transition: { duration: 0.25 } }}
              className="group flex items-center justify-between rounded-2xl border border-green-500/20 bg-green-500/[0.04] p-5 transition-all hover:border-green-500/35 hover:bg-green-500/[0.08]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">WhatsApp</p>
                  <p className="text-sm font-medium text-white/80">Escríbenos directamente</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-green-400/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-green-400" aria-hidden />
            </motion.a>

          </motion.div>

          {/* Form */}
          <div className="flex flex-col gap-5">
            <motion.form
              action={formAction}
              noValidate
              initial={{ opacity: 0, y: 30, clipPath: 'inset(0 0 80% 0 round 20px)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 20px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-white/[0.08] bg-ink p-6 md:p-8"
            >
              {/* Decorative corner lines */}
              <span aria-hidden className="pointer-events-none absolute left-3 top-3 h-6 w-6 rounded-tl-xl border-l border-t border-steel/30" />
              <span aria-hidden className="pointer-events-none absolute right-3 top-3 h-6 w-6 rounded-tr-xl border-r border-t border-steel/30" />

              {/* Honeypot */}
              <div className="absolute -z-10 h-0 w-0 overflow-hidden opacity-0" aria-hidden>
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Nombre" required autoComplete="name" error={state.errors?.name} />
                <Field name="email" label="Email" type="email" required autoComplete="email" error={state.errors?.email} />
                <Field name="phone" label="Teléfono (opcional)" type="tel" autoComplete="tel" error={state.errors?.phone} />
                <Field name="subject" label="Asunto (opcional)" autoComplete="off" />
              </div>

              <div className="mt-4">
                <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Mensaje
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  placeholder="Cuéntanos sobre tu proyecto, ubicación y plazos…"
                  className={`mt-2 block w-full resize-none rounded-xl border bg-ink-surface px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-steel/60 focus:bg-ink focus:ring-1 focus:ring-steel/30 ${state.errors?.message ? 'border-red-500/60' : 'border-white/10'}`}
                />
                {state.errors?.message && <p className="mt-1.5 text-xs text-red-400">{state.errors.message}</p>}
              </div>

              <label className="mt-4 flex items-start gap-3 text-sm text-white/55">
                <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-steel" />
                <span>
                  Acepto la{' '}
                  <a href="/privacidad" className="text-white/80 underline underline-offset-2 hover:text-white">política de privacidad</a>
                  {' '}conforme al RGPD.
                </span>
              </label>
              {state.errors?.consent && <p className="mt-1 text-xs text-red-400">{state.errors.consent}</p>}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <SubmitButton />
                {state.status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    {state.message}
                  </motion.p>
                )}
                {state.status === 'error' && state.message && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 text-sm text-red-400"
                  >
                    <AlertTriangle className="h-4 w-4" aria-hidden />
                    {state.message}
                  </motion.p>
                )}
              </div>
            </motion.form>

            {/* Google Maps embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="overflow-hidden rounded-2xl border border-white/[0.08]"
              style={{ height: 220 }}
            >
              <iframe
                title="Ubicación de INTECOB en Alcorcón, Madrid"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3041.2707695984085!2d-3.8428!3d40.3459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd418a3f8e08f18f%3A0x1!2sTablas%20de%20Daimiel%202%2C%2028924%20Alcorcón%2C%20Madrid!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
                width="100%"
                height="220"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.7) brightness(0.85)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = 'text', required, autoComplete, error }: {
  name: string; label: string; type?: string;
  required?: boolean; autoComplete?: string; error?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
        {label}{required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type={type} name={name} required={required} autoComplete={autoComplete} maxLength={254}
        className={`mt-2 block w-full rounded-xl border bg-ink-surface px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-steel/60 focus:bg-ink focus:ring-1 focus:ring-steel/30 ${error ? 'border-red-500/60' : 'border-white/10'}`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <motion.button
      type="submit"
      disabled={pending}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition-all duration-300 hover:bg-steel-soft hover:shadow-[0_18px_50px_-15px_rgba(148,163,184,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="relative z-10">{pending ? 'Enviando…' : 'Enviar mensaje'}</span>
      <Send className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -inset-x-4 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.button>
  );
}
