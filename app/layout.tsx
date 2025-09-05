import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HealthNav - Find, Understand, and Book Your Healthcare',
  description: 'Find, Understand, and Book Your Healthcare Seamlessly On-Chain.',
  keywords: ['healthcare', 'insurance', 'providers', 'appointments', 'web3'],
  authors: [{ name: 'HealthNav Team' }],
  openGraph: {
    title: 'HealthNav - Healthcare Navigation Made Simple',
    description: 'Find, Understand, and Book Your Healthcare Seamlessly On-Chain.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
