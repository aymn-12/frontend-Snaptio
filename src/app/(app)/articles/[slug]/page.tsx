"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import "@blocknote/mantine/style.css";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface Article {
  _id: string;
  title: string;
  content: any;
  coverImage: string;
  readingTime: number;
  views: number;
  likes: string[];
  createdAt: string;
  author: {
    _id: string;
    name: string;
  };
}

export default function ReadArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setSystemTheme(isDark ? "dark" : "light");

    const fetchArticle = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/articles/${slug}`);
        const data = await res.json();
        if (data.success) {
          setArticle(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch article:", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (slug) fetchArticle();
  }, [slug]);

  // Create editor instance in read-only mode to render the blocks
  const editor = useCreateBlockNote({
    initialContent: article?.content?.blocks ? article.content.blocks : undefined,
  });

  if (isLoading) {
    return <div className="max-w-4xl mx-auto py-20 px-4 text-center animate-pulse text-gray-500">جاري تحميل المقال... 📖</div>;
  }

  if (!article) {
    return <div className="max-w-4xl mx-auto py-20 px-4 text-center text-red-500">المقال غير موجود أو تم حذفه.</div>;
  }

  return (
    <article className="max-w-4xl mx-auto py-12 px-4">
      {article.coverImage && (
        <div className="w-full h-80 md:h-[450px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
        </div>
      )}

      <header className="mb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
            <span>✍️ الكاتب:</span>
            <span className="font-bold text-gray-900 dark:text-white">{article.author?.name || "مجهول"}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">📅 {format(new Date(article.createdAt), "d MMMM yyyy", { locale: ar })}</span>
            <span className="flex items-center gap-1">⏱️ يستغرق {article.readingTime} دقائق</span>
            <span className="flex items-center gap-1">👁️ {article.views} قراءة</span>
          </div>
        </div>
      </header>

      {/* Cinematic Reading Mode: Render BlockNote Blocks */}
      <div className="article-content bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 md:p-12 border border-gray-100 dark:border-gray-800 shadow-xl">
        {article.content?.blocks ? (
          <BlockNoteView editor={editor} editable={false} theme={systemTheme} />
        ) : (
          <div className="text-center text-gray-500">محتوى المقال غير متوفر.</div>
        )}
      </div>

      {/* Interactions (Like + Comments section) would go here */}
      <div className="mt-12 flex justify-center">
        <button className="flex items-center gap-2 px-8 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors rounded-full font-bold text-lg shadow-sm">
          <span>❤️</span>
          <span>إعجاب بالمقال ({article.likes?.length || 0})</span>
        </button>
      </div>
    </article>
  );
}
