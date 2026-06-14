import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Guides | Snaptio Video Downloader",
  description: "Read our latest guides, tips, and tutorials on how to download videos from TikTok, Instagram, Twitter, and more.",
};

export default function BlogIndex() {
  return (
    <div className="w-full max-w-4xl mx-auto py-16 px-4 min-h-[70vh]">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Snaptio Blog</h1>
        <p className="text-lg text-muted-foreground">The ultimate guides to downloading internet videos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative block overflow-hidden rounded-3xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-8">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-sm font-mono text-primary mb-3">{post.date}</div>
            <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">{post.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{post.author}</span>
              <span className="text-primary font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                Read More <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
