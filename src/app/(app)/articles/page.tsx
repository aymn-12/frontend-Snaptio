"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface Article {
  _id: string;
  title: string;
  slug: string;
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

export default function ArticlesGallery() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/articles?sort=newest");
        const data = await res.json();
        if (data.success) {
          setArticles(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">موسوعة المقالات 📚</h1>
          <p className="text-gray-600 dark:text-gray-400">اكتشف أفكاراً جديدة، أو شارك معرفتك مع العالم.</p>
        </div>
        <Link 
          href="/articles/write" 
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-bold transition shadow-lg shadow-purple-500/30"
        >
          أكتب مقالاً ✍️
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(n => (
            <div key={n} className="h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link key={article._id} href={`/articles/${article.slug}`} className="group flex flex-col bg-white dark:bg-[#1a1a1a] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition duration-300">
              {article.coverImage ? (
                <div className="h-48 overflow-hidden">
                  <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
              ) : (
                <div className="h-48 bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-4xl text-white opacity-50">📰</span>
                </div>
              )}
              
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">{article.title}</h2>
                <div className="mt-auto pt-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{article.author?.name || "كاتب مجهول"}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">⏱️ {article.readingTime} د</span>
                    <span className="flex items-center gap-1">👁️ {article.views}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
