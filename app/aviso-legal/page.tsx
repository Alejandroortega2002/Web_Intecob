import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Aviso Legal',
  description: 'Aviso legal e información corporativa de INTECOB — Instalaciones Técnicas Ortega Bombín.',
  robots: { index: false, follow: false },
};

export default function AvisoLegalPage() {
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
          Aviso Legal
        </h1>
        <p className="mt-3 text-sm text-white/45">Última actualización: enero de 2025</p>

        <div className="prose prose-invert prose-sm mt-10 max-w-none text-white/70 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_p]:leading-relaxed">
          <h2>1. Titular del sitio web</h2>
          <p>
            <strong>Denominación social:</strong> Instalaciones Técnicas Ortega Bombín S.L.<br />
            <strong>Nombre comercial:</strong> INTECOB<br />
            <strong>Domicilio:</strong> Tablas de Daimiel 2, 28924 Alcorcón, Madrid<br />
            <strong>Email:</strong> intecob@gmail.com<br />
            <strong>Teléfono:</strong> +34 629 922 886
          </p>

          <h2>2. Objeto y ámbito de aplicación</h2>
          <p>
            El presente aviso legal regula el acceso y uso del sitio web intecob.com,
            titularidad de Instalaciones Técnicas Ortega Bombín S.L. El acceso y uso del sitio
            implica la aceptación de las presentes condiciones.
          </p>

          <h2>3. Propiedad intelectual</h2>
          <p>
            Todos los contenidos del sitio web (textos, imágenes, diseño, código fuente, marcas y logotipos)
            son propiedad de INTECOB o de sus licenciantes, y están protegidos por las leyes de
            propiedad intelectual e industrial vigentes. Queda prohibida su reproducción sin autorización expresa.
          </p>

          <h2>4. Responsabilidad</h2>
          <p>
            INTECOB no se responsabiliza de los daños o perjuicios que pudieran derivarse del uso
            del sitio web o de la imposibilidad de acceso al mismo por causas ajenas a su control.
          </p>

          <h2>5. Legislación aplicable</h2>
          <p>
            Las presentes condiciones se rigen por la legislación española. Para cualquier controversia,
            las partes se someten a los Juzgados y Tribunales de Madrid.
          </p>
        </div>
      </div>
    </div>
  );
}
