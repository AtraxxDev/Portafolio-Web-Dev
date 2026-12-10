export type ContactChannel = 'email' | 'whatsapp';
export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}
export type ContactErrors = Partial<
  Record<keyof ContactFields | 'channel', string>
>;
export const messageLimit = { min: 10, max: 1500 } as const;

export function validateContact(
  fields: ContactFields,
  validEmail: boolean,
): ContactErrors {
  const errors: ContactErrors = {};
  if (!fields.name.trim()) errors.name = 'Escribe tu nombre.';
  if (!fields.email.trim() || !validEmail)
    errors.email = 'Escribe un correo electrónico válido.';
  if (!fields.subject.trim()) errors.subject = 'Escribe el asunto.';
  const length = fields.message.trim().length;
  if (length < messageLimit.min || length > messageLimit.max)
    errors.message = `Escribe entre ${messageLimit.min} y ${messageLimit.max} caracteres.`;
  return errors;
}

export function buildContactUrl(
  fields: ContactFields,
  channel: ContactChannel,
  email: string,
  number: string | null,
) {
  const subject = fields.subject.trim();
  const message = fields.message.trim().replace(/\r\n|\r|\n/g, '\r\n');
  const body = `Nombre: ${fields.name.trim()}\r\nCorreo: ${fields.email.trim()}\r\n\r\n${message}`;
  if (channel === 'email')
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(`Asunto: ${subject}\r\n${body}`)}`
    : null;
}
