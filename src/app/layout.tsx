import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'InnovateTerms - Terms of Service, Reimagined',
  description: 'A revolutionary way to understand what you\'re agreeing to. No more walls of legal text.',
  keywords: ['terms of service', 'legal', 'privacy', 'transparency', 'user rights'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased bg-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
