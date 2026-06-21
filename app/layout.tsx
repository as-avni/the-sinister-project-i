import type {Metadata} from 'next';
import { Anybody, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const anybody = Anybody({
  subsets: ['latin'],
  variable: '--font-anybody',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'THE SINISTER PROJECT | Where Chaos Finds Meaning',
  description: 'Architecture of the underworld. A production collective engineering high-frequency experiences.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anybody.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <body className="font-hanken bg-black text-[#e5e2e1] antialiased selection:bg-[#FF4D00] selection:text-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
