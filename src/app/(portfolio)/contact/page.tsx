import type { Metadata } from 'next';
import { ContactSection } from '@/features/portfolio/components/contact-section';
export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Formulario de contacto y perfiles de Elliot Reyes.',
};
export default function ContactPage() {
  return <ContactSection standalone />;
}
