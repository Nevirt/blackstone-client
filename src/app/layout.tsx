import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import ClientThemeProvider from '../components/ThemeProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BlackStone - Tienda de Ropa Moderna',
  description: 'Descubre las últimas tendencias en moda con BlackStone. Calidad, elegancia y diseño en cada prenda.',
  keywords: ['ropa', 'moda', 'blackstone', 'tienda', 'online', 'elegante'],
  authors: [{ name: 'BlackStone Team' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className} suppressHydrationWarning>
        <ClientThemeProvider>
          {children}
        </ClientThemeProvider>
      </body>
    </html>
  );
} 