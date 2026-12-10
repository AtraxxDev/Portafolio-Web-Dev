'use client';
import { useId, useState, type SubmitEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail, whatsappNumber } from '@/content/links';
import {
  buildContactUrl,
  validateContact,
  messageLimit,
  type ContactChannel,
  type ContactErrors,
  type ContactFields,
} from '../contact';
import { primary } from './editorial';

const fields = [
  {
    key: 'name',
    label: 'Nombre',
    type: 'text',
    autoComplete: 'name',
    max: 100,
  },
  {
    key: 'email',
    label: 'Correo electrónico',
    type: 'email',
    autoComplete: 'email',
    max: 254,
  },
  {
    key: 'subject',
    label: 'Asunto',
    type: 'text',
    autoComplete: 'off',
    max: 160,
  },
  {
    key: 'message',
    label: 'Mensaje',
    type: 'textarea',
    autoComplete: 'off',
    max: messageLimit.max,
  },
] as const;
const control =
  'mt-1.5 block w-full rounded-md border border-control-border bg-paper px-3 py-2.5 text-base text-ink placeholder:text-muted focus-visible:border-accent aria-invalid:border-error';
const hint = 'mt-1 text-sm font-medium text-error';

export function ContactForm() {
  const uid = useId();
  const [channel, setChannel] = useState<ContactChannel | null>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [notice, setNotice] = useState('');
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values: ContactFields = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
    };
    const emailField = form.elements.namedItem('email') as HTMLInputElement;
    const nextErrors = validateContact(values, emailField.validity.valid);
    if (!channel) nextErrors.channel = 'Selecciona cómo quieres continuar.';
    setErrors(nextErrors);
    setNotice('');
    const invalid = Object.keys(nextErrors)[0];
    if (invalid) {
      form.querySelector<HTMLElement>(`[name="${invalid}"]`)?.focus();
      return;
    }
    if (!channel) return;
    const url = buildContactUrl(values, channel, contactEmail, whatsappNumber);
    if (!url) return;
    setNotice(
      channel === 'email'
        ? 'Confirma el envío en tu aplicación de correo.'
        : 'Continúa en WhatsApp para revisar y enviar tu mensaje.',
    );
    if (channel === 'whatsapp')
      window.open(url, '_blank', 'noopener,noreferrer');
    else window.location.assign(url);
  }
  return (
    <form
      method="dialog"
      noValidate
      onSubmit={submit}
      onChange={() => {
        setNotice('');
      }}
      className="grid gap-5 rounded-xl border border-rule bg-surface p-5 sm:grid-cols-2 sm:p-8"
    >
      {fields.map((field) => {
        const id = uid + field.key;
        const error = errors[field.key];
        const shared = {
          id,
          name: field.key,
          required: true,
          maxLength: field.max,
          'aria-invalid': Boolean(error),
          'aria-describedby': error
            ? `${id}-error`
            : field.key === 'message'
              ? `${id}-help`
              : undefined,
          className: control,
        };
        return (
          <div
            key={field.key}
            className={
              field.key === 'subject' || field.key === 'message'
                ? 'sm:col-span-2'
                : ''
            }
          >
            <label htmlFor={id} className="text-sm font-semibold">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <>
                <textarea {...shared} rows={4} minLength={messageLimit.min} />
                <p id={id + '-help'} className="mt-1 text-xs text-muted">
                  {messageLimit.min} a {messageLimit.max} caracteres.
                </p>
              </>
            ) : (
              <input
                {...shared}
                type={field.type}
                autoComplete={field.autoComplete}
              />
            )}
            {error && (
              <p id={id + '-error'} className={hint}>
                {error}
              </p>
            )}
          </div>
        );
      })}
      <fieldset
        aria-describedby={errors.channel ? uid + '-channel-error' : undefined}
        className="sm:col-span-2"
      >
        <legend className="mb-2 text-sm font-semibold">
          ¿Cómo quieres enviarlo?
        </legend>
        <div className="flex flex-wrap gap-3">
          {(['email', 'whatsapp'] as const).map((value) => (
            <label
              key={value}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-rule bg-paper px-4 text-sm motion-safe:transition-colors has-checked:border-accent has-checked:bg-accent-soft has-checked:text-ink has-disabled:opacity-60"
            >
              <input
                type="radio"
                name="channel"
                value={value}
                required
                checked={channel === value}
                disabled={value === 'whatsapp' && !whatsappNumber}
                onChange={() => setChannel(value)}
                className="accent-accent"
              />
              {value === 'email' ? 'Email' : 'WhatsApp'}
            </label>
          ))}
        </div>
        {errors.channel && (
          <p id={uid + '-channel-error'} className={hint}>
            {errors.channel}
          </p>
        )}
        {!whatsappNumber && (
          <p className="mt-2 text-sm text-muted">
            WhatsApp no está disponible.
          </p>
        )}
      </fieldset>
      <div className="sm:col-span-2">
        <button type="submit" className={`${primary} cursor-pointer`}>
          Enviar
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p role="status" className="mt-2 text-sm text-muted">
          {notice}
        </p>
      </div>
      <noscript>
        Para escribir por correo, utiliza el enlace de contacto.
      </noscript>
    </form>
  );
}
