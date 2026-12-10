export const contactEmail = 'gametraxworks@gmail.com';
export const contactEmailUrl = `mailto:${contactEmail}`;

// Un número vacío o inválido deshabilita WhatsApp en el formulario.
const configuredNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '525514699897';
export const whatsappNumber = /^[1-9]\d{6,14}$/.test(configuredNumber)
  ? configuredNumber
  : null;

export const socialLinks = {
  github: 'https://github.com/atraxxdev',
  linkedin: 'https://www.linkedin.com/in/elliotreyes/',
  itch: 'https://atraxxdev.itch.io/',
  x: 'https://x.com/atraxxdev',
  instagram: 'https://www.instagram.com/AtraxxDev/',
};

export const socialLabels = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  itch: 'itch.io',
  x: 'X',
  instagram: 'Instagram',
} satisfies Record<keyof typeof socialLinks, string>;
