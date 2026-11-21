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
    <html lang={profile.locale}>
      <body className="flex min-h-dvh flex-col bg-neutral-50 text-neutral-950 antialiased">
        {children}
      </body>
    </html>
  );
}
