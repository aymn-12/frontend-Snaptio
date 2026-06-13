import type { Metadata } from "next";
import { Inter, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi" });

export const metadata: Metadata = {
  title: "Snaptio | Download Any Video Instantly",
  description: "Free and fast video downloader for TikTok, Instagram, Twitter, and Facebook. Download HD videos without watermark instantly.",
  keywords: ["video downloader", "tiktok video downloader no watermark", "instagram reels download", "twitter video downloader", "free video download"],
  openGraph: {
    title: "Snaptio | Download Any Video Instantly",
    description: "Fastest way to download TikTok, Instagram, and Twitter videos for free.",
    url: "https://snaptio.com",
    siteName: "Snaptio",
    images: [
      {
        url: "https://snaptio.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Snaptio | Download Any Video Instantly",
    description: "Fastest way to download TikTok, Instagram, and Twitter videos for free.",
    images: ["https://snaptio.com/og-image.jpg"],
  },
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
      </body>
    </html>
  );
}
