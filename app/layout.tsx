import type {Metadata} from 'next';
import {Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono} from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aurum & Blade — Bespoke Barbershop & Grooming House',
  description:
    'Architectural haircuts, traditional hot-towel straight-razor shaves, and small-batch botanical apothecary in SoHo, New York.',
  openGraph: {
    title: 'Aurum & Blade — Bespoke Barbershop & Grooming House',
    description:
      'Architectural haircuts, traditional hot-towel straight-razor shaves, and small-batch botanical apothecary in SoHo, New York.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurum & Blade — Bespoke Barbershop & Grooming House',
    description:
      'Architectural haircuts, traditional hot-towel straight-razor shaves, and small-batch botanical apothecary in SoHo, New York.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0C0B0A] text-[#F5F2EB] font-sans antialiased selection:bg-[#C89D54] selection:text-[#0C0B0A]"
      >
        {children}
      </body>
    </html>
  );
}
