import LayoutWithLoader from '@/components/LayoutWithLoader';
import '@/styles/globals.css';
import { clsx } from 'clsx';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';

const inter = Inter({
  variable: '--font-sans',
  weight: ['100', '400', '600'],
  display: 'swap',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'PrimeAGApp',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={clsx('box-border scroll-smooth antialiased light', inter.variable)}>
      <body className="bg-gray-50 text-gray-900">
        <LayoutWithLoader>{children}</LayoutWithLoader>
      </body>
    </html>
  );
}
