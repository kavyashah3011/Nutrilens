import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NeutriLens — AI Culinary Intelligence Platform',
  description: 'A cinematic AI-powered recipe platform with scroll-driven frame animation and futuristic culinary intelligence.'
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0
};

import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
