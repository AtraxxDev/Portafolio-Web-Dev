export const contactEmail = 'gametraxworks@gmail.com';
export const contactEmailUrl = `mailto:${contactEmail}`;

export const socialLinks = {
  github: 'https://github.com/atraxxdev',
  linkedin: 'https://www.linkedin.com/in/elliotreyes/',
  itch: 'https://atraxxdev.itch.io/',
  twitter: 'https://twitter.com/atraxxdev',
  instagram: 'https://www.instagram.com/AtraxxDev/',
  youtube: 'https://www.youtube.com/channel/UCG05WbmIX_S_6HC8oibnuzA',
  whatsapp: 'https://wa.me/525514699897',
};

export const socialLabels = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  itch: 'itch.io',
  twitter: 'Twitter',
  instagram: 'Instagram',
  youtube: 'YouTube',
  whatsapp: 'WhatsApp',
} satisfies Record<keyof typeof socialLinks, string>;
