
import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Best Timber Suppliers in Mombasa | Quality Construction Timber | Coastal Timber Supply',
  description: 'Looking for high-quality timber in Mombasa? Coastal Timber Supply provides construction timber, wood planks, and bulk timber at affordable prices across Mombasa.',
  keywords: 'timber for sale in Mombasa, timber suppliers Mombasa, construction timber Mombasa, affordable timber Mombasa, wood suppliers Mombasa',
  openGraph: {
    title: 'Coastal Timber Supply - Best Timber in Mombasa',
    description: 'High-quality construction timber, wood planks, and beams in Mombasa.',
    url: 'https://coastaltimber.co.ke',
    siteName: 'Coastal Timber Supply',
    locale: 'en_KE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coastal Timber Supply | Premium Timber Mombasa',
    description: 'Supplying the best construction timber in Mombasa.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Coastal Timber Supply",
    "image": "https://coastaltimber.co.ke/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mikindani Road",
      "addressLocality": "Mombasa",
      "addressCountry": "KE"
    },
    "telephone": "+254700000000",
    "url": "https://coastaltimber.co.ke",
    "openingHours": "Mo-Sa 08:00-18:00"
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
