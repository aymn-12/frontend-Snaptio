import { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: { platform: string } }): Promise<Metadata> {
  const p = params.platform.toLowerCase();
  
  const seoData: Record<string, { title: string, description: string }> = {
    tiktok: {
      title: "Download TikTok Videos Without Watermark | Snaptio",
      description: "Fastest way to download TikTok videos without watermark for free in HD quality. No signup required.",
    },
    instagram: {
      title: "Instagram Video & Reels Downloader | Snaptio",
      description: "Download Instagram Reels, Stories, and Videos anonymously in MP4 HD. Fast and secure.",
    },
    youtube: {
      title: "YouTube Video Downloader 4K/1080p | Snaptio",
      description: "Download YouTube videos and shorts in 1080p, 4K, or MP3. Fast, free, and no limits.",
    },
    twitter: {
      title: "Twitter Video & GIF Downloader | Snaptio",
      description: "Save Twitter (X) videos and GIFs directly to your device. High quality MP4 downloads.",
    },
    facebook: {
      title: "Facebook Video Downloader | Snaptio",
      description: "Download private and public Facebook videos easily in HD quality.",
    }
  };

  const data = seoData[p] || {
    title: `Download ${p.charAt(0).toUpperCase() + p.slice(1)} Videos | Snaptio`,
    description: `Download videos from ${p} quickly and easily for free.`
  };

  return {
    title: data.title,
    description: data.description,
  };
}

export default function PlatformDownloadPage({ params }: { params: { platform: string } }) {
  const p = params.platform.toLowerCase();
  const titleName = p.charAt(0).toUpperCase() + p.slice(1);
  
  return (
    <div className="w-full flex flex-col items-center justify-start min-h-screen pt-12 md:pt-24 px-4 pb-20">
      <div className="w-full max-w-4xl flex flex-col items-center text-center">
        
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Specialized Tool
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Download <span className="text-primary italic font-serif">{titleName}</span> Videos
            {p === 'tiktok' && " Without Watermark"}
            {p === 'instagram' && " Anonymously"}
            {p === 'youtube' && " in 4K"}
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl max-w-lg mx-auto mb-10 leading-relaxed">
            Paste your {titleName} link below to extract the highest quality video instantly.
          </p>

          <Link href="/" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-opacity">
            Go to Downloader
          </Link>
        </div>

      </div>
    </div>
  );
}
