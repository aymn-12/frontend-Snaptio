import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi" });

export const metadata: Metadata = {
  title: "Snaptio | Free TikTok, Instagram & Twitter Video Downloader",
  description: "The fastest free HD Video Downloader. Download TikTok videos without watermark, Instagram Reels, Twitter (X) videos, and more instantly in MP4/MP3 format.",
  keywords: [
    "tiktok video downloader", "tiktok downloader no watermark", "download tiktok videos",
    "instagram video downloader", "instagram reels download", "save ig video",
    "twitter video downloader", "download twitter video", "x video downloader",
    "facebook video downloader", "youtube shorts downloader",
    "free video downloader online", "hd video download", "mp4 downloader"
  ],
  alternates: {
    canonical: "https://snaptio.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Snaptio | Free TikTok, Instagram & Twitter Video Downloader",
    description: "The fastest free HD Video Downloader. Download videos without watermark instantly.",
    url: "https://snaptio.vercel.app",
    siteName: "Snaptio",
    images: [
      {
        url: "https://snaptio.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Snaptio Video Downloader"
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Snaptio | Free Video Downloader",
    description: "Download TikTok videos without watermark, Instagram Reels, and Twitter videos instantly.",
    images: ["https://snaptio.vercel.app/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Snaptio",
  "url": "https://snaptio.vercel.app",
  "description": "Free online video downloader for TikTok, Instagram, Twitter, and Facebook without watermark.",
  "applicationCategory": "MultimediaApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};

const apiOrigin = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1").origin;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark overflow-x-hidden">
      <head>
        <link rel="preconnect" href={apiOrigin} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href={apiOrigin} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${kufi.variable} font-sans antialiased overflow-x-hidden bg-background text-foreground`}>
        <div className="relative overflow-x-hidden w-full max-w-[100vw] min-h-screen">
          <Providers>{children}</Providers>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for(let registration of registrations) {
                    registration.unregister();
                  }
                });
              }
            `,
          }}
        />
        
        {/* Adsterra Social Bar */}
        <Script
          strategy="afterInteractive"
          src="//pl29746494.effectivecpmnetwork.com/38/c3/3b/38c33b24924cf1f750a9aad3adce331a.js"
        />
      </body>
    </html>
  );
}
