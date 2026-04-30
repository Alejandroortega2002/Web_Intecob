'use server';

import { headers } from 'next/headers';
import { clean, isEmail, isPhone } from '@/lib/sanitize';
import { allow } from '@/lib/rate-limit';
import { Resend } from 'resend';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  errors?: Partial<Record<'name' | 'email' | 'phone' | 'message' | 'consent', string>>;
};

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot — bots fill hidden fields. Silently succeed to waste their time.
  const honey = clean(formData.get('company'), 100);
  if (honey) return { status: 'success', message: 'Gracias, te contactaremos en breve.' };

  // Rate limit by IP
  const h = await headers();
  const ip =
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    'unknown';
  const gate = allow(`contact:${ip}`);
  if (!gate.ok) {
    return {
      status: 'error',
      message: `Demasiados intentos. Vuelve a intentarlo en ${gate.retryAfter}s.`,
    };
  }

  const name = clean(formData.get('name'), 80);
  const email = clean(formData.get('email'), 254);
  const phone = clean(formData.get('phone'), 25);
  const message = clean(formData.get('message'), 2000);
  const consent = formData.get('consent') === 'on';

  const errors: NonNullable<ContactState['errors']> = {};
  if (name.length < 2) errors.name = 'Indica tu nombre.';
  if (!isEmail(email)) errors.email = 'Email no válido.';
  if (!isPhone(phone)) errors.phone = 'Teléfono no válido.';
  if (message.length < 10) errors.message = 'Cuéntanos un poco más (mín. 10 caracteres).';
  if (!consent) errors.consent = 'Debes aceptar la política de privacidad.';

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Revisa los campos marcados.', errors };
  }

  // Check if Resend API key is configured
  if (!process.env.RESEND_API_KEY) {
    console.error('Missing RESEND_API_KEY. Contact form payload:', { name, email, phone, message });
    return {
      status: 'error',
      message: 'Error interno del servidor. Por favor, contáctanos por WhatsApp.',
    };
  }

  try {
    const data = await resend.emails.send({
      from: 'Web INTECOB <onboarding@resend.dev>', // Update this when you have a verified domain
      to: ['intecob@gmail.com'], // Replace with actual company email
      replyTo: email,
      subject: `Nuevo Presupuesto Web - ${name}`,
      html: `
        <h2>Nuevo contacto desde Intecob.com</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone || 'No especificado'}</p>
        <hr />
        <h3>Mensaje:</h3>
        <p>${message.replace(/\n/g, '<br />')}</p>
      `,
    });

    if (data.error) {
      console.error('Resend error:', data.error);
      return { status: 'error', message: 'Hubo un error al enviar tu mensaje.' };
    }

    return {
      status: 'success',
      message: 'Mensaje recibido. Te contactaremos en menos de 24h laborables.',
    };
  } catch (err) {
    console.error('Error sending email:', err);
    return { status: 'error', message: 'Error de servidor. Inténtalo más tarde.' };
  }
}

