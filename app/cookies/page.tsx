import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Información sobre el uso de cookies en el sitio web de INTECOB.',
  robots: { index: false, follow: false },
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-ink px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </a>

        <h1 className="font-display text-4xl font-extrabold tracking-tightest text-white">
          Política de Cookies
        </h1>
        <p className="mt-3 text-sm text-white/45">Última actualización: enero de 2025</p>

        <div className="prose prose-invert prose-sm mt-10 max-w-none text-white/70 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_p]:leading-relaxed [&_table]:w-full [&_th]:text-left [&_th]:text-white [&_td]:py-2 [&_td]:text-white/65">
          <h2>1. ¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que los sitios web almacenan en tu dispositivo
            para recordar información sobre tu visita y mejorar tu experiencia de navegación.
          </p>

          <h2>2. Tipos de cookies que utilizamos</h2>
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Finalidad</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Técnicas (necesarias)</td>
                <td>Funcionamiento básico del sitio (preferencias de cookies)</td>
                <td>1 año</td>
              </tr>
            </tbody>
          </table>

          <p>
            Este sitio web utiliza únicamente cookies técnicas estrictamente necesarias.
            No utilizamos cookies de seguimiento, análisis ni publicidad de terceros.
          </p>

          <h2>3. Gestión de cookies</h2>
          <p>
            Puedes gestionar o eliminar las cookies desde la configuración de tu navegador.
            Desactivar las cookies necesarias puede afectar al funcionamiento del sitio.
          </p>

          <h2>4. Más información</h2>
          <p>
            Para más información sobre privacidad, consulta nuestra{' '}
            <a href="/privacidad" className="text-steel-soft underline">Política de Privacidad</a>.
            Para cualquier consulta, contacta con nosotros en intecob@gmail.com.
          </p>
        </div>
      </div>
    </div>
  );
}
