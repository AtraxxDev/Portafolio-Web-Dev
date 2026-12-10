import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { profile } from '@/content/profile';
import './globals.css';

export const metadata: Metadata = {
  title: { default: profile.seo.title, template: `%s | ${profile.alias}` },
  description: profile.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={profile.locale}
      className="motion-safe:scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col antialiased">{children}</body>
    </html>
  );
}
