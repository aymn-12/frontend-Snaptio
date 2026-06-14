import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import Link from "next/link";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | Snaptio Blog`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="w-full max-w-3xl mx-auto py-12 px-4 min-h-screen">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Back to Blog
      </Link>

      <header className="mb-12 text-center">
        <div className="text-primary font-mono text-sm mb-4">{post.date} • By {post.author}</div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">{post.title}</h1>
        <p className="text-xl text-muted-foreground">{post.description}</p>
      </header>

      {/* High-visibility Ad Injection for organic SEO traffic */}
      <div className="my-8 flex justify-center w-full overflow-hidden rounded-2xl bg-card border border-border p-4 shadow-sm">
        <AdSlot width="300" height="250" adKey="b6b383abc48d3bad9f8cd9255b5ff0b7" />
      </div>

      <div 
        className="prose prose-lg dark:prose-invert prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <div className="mt-16 pt-8 border-t border-border flex justify-between items-center">
        <div className="text-sm text-muted-foreground">Thanks for reading!</div>
        <Link href="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          Download a Video Now
        </Link>
      </div>
    </article>
  );
}
