import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'LiveMedConnect | Pitch Suite 2026',
  description: 'Transforming Healthcare Access with Advanced Technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
       <body suppressHydrationWarning={true} className="bg-slate-50">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
