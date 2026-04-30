import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Información sobre el tratamiento de datos personales conforme al RGPD en INTECOB.',
  robots: { index: false, follow: false },
};

export default function PrivacidadPage() {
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
          Política de Privacidad
        </h1>
        <p className="mt-3 text-sm text-white/45">Última actualización: enero de 2025</p>

        <div className="prose prose-invert prose-sm mt-10 max-w-none text-white/70 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_p]:leading-relaxed">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            <strong>Instalaciones Técnicas Ortega Bombín S.L. (INTECOB)</strong><br />
            Domicilio: Tablas de Daimiel 2, 28924 Alcorcón, Madrid<br />
            Email: intecob@gmail.com<br />
            Teléfono: +34 629 922 886
          </p>

          <h2>2. Finalidad del tratamiento</h2>
          <p>
            Los datos personales recogidos a través del formulario de contacto se utilizan exclusivamente para atender
            su solicitud de información o presupuesto, y para el mantenimiento de la relación comercial derivada.
          </p>

          <h2>3. Base jurídica</h2>
          <p>
            El tratamiento se basa en el consentimiento explícito del interesado (art. 6.1.a RGPD) y,
            cuando proceda, en la ejecución de un contrato (art. 6.1.b RGPD).
          </p>

          <h2>4. Destinatarios</h2>
          <p>
            Los datos no serán cedidos a terceros salvo obligación legal. No se realizan transferencias
            internacionales de datos.
          </p>

          <h2>5. Plazo de conservación</h2>
          <p>
            Los datos se conservan durante el tiempo necesario para atender la solicitud y, posteriormente,
            durante los plazos legales aplicables (mínimo 5 años para documentación fiscal y mercantil).
          </p>

          <h2>6. Derechos del interesado</h2>
          <p>
            Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
            enviando un email a intecob@gmail.com con asunto &quot;Derechos RGPD&quot; junto con copia de su DNI.
            También tiene derecho a reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).
          </p>
        </div>
      </div>
    </div>
  );
}
