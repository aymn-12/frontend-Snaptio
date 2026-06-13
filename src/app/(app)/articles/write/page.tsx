"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // They have sonner installed
import dynamic from "next/dynamic";
import { PartialBlock } from "@blocknote/core";

// Dynamically import the editor because it uses browser APIs and causes SSR issues
const ArticleEditor = dynamic(() => import("@/components/ArticleEditor"), { 
  ssr: false,
  loading: () => <div className="h-[500px] flex items-center justify-center border rounded-lg bg-gray-50 dark:bg-gray-900 animate-pulse text-gray-500">جاري تحميل المحرر السحري... ✨</div>
});

export default function WriteArticlePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState<PartialBlock[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePublish = async () => {
    if (!title.trim() || content.length === 0) {
      toast.error("يرجى كتابة عنوان ومحتوى للمقال قبل النشر");
      return;
    }

    setIsSubmitting(true);
    try {
      // In a real app, you would use axios and pass auth token from zustand or cookies
      const response = await fetch("http://localhost:5000/api/articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // "Authorization": `Bearer ${token}` // TODO: Add your auth token here
        },
        body: JSON.stringify({
          title,
          content: { blocks: content }, // Editor output
          status: "published" // Or "draft"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "فشل النشر");
      }

      if (data.message && data.message.includes("بانتظار مراجعة الإدارة")) {
         toast.warning(data.message, { duration: 6000 });
         router.push("/articles");
      } else {
         toast.success("تم نشر المقال بنجاح! 🚀");
         router.push(`/articles/${data.data.slug}`);
      }

    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">كتابة مقال جديد ✍️</h1>
        <button
          onClick={handlePublish}
          disabled={isSubmitting}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "جاري النشر..." : "نشر الآن"}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="عنوان المقال المبهر..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-4xl font-bold bg-transparent border-none outline-none placeholder-gray-400 dark:placeholder-gray-600 text-gray-900 dark:text-white mb-4"
        />
      </div>

      {/* BlockNote Editor */}
      <ArticleEditor onChange={setContent} />

    </div>
  );
}
