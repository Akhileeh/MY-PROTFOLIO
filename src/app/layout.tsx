import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Akhil Chandran | Full-Stack & AI Engineer Portfolio',
  description: 'Explore the modern portfolio of Akhil Chandran, a Full-Stack Developer and AI Enthusiast. Designed with high-performance animations, sleek grids, and modern architecture.',
  keywords: ['Full-Stack Developer', 'AI Integration', 'Next.js Portfolio', 'TypeScript Engineer', 'Creative Frontend'],
  authors: [{ name: 'Akhil Chandran' }],
  creator: 'Akhil Chandran',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://akhilchandran.com',
    title: 'Akhil Chandran | Full-Stack & AI Engineer Portfolio',
    description: 'Explore the modern portfolio of Akhil Chandran, a Full-Stack Developer and AI Enthusiast.',
    siteName: 'Akhil Chandran Portfolio',
    images: [
      {
        url: '/profile.png',
        width: 1200,
        height: 630,
        alt: 'Akhil Chandran Profile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akhil Chandran | Premium Portfolio',
    description: 'Sleek, modern developer portfolio featuring clean code, modern animations, and professional design.',
    images: ['/profile.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
export { RootLayout };
