"use client";

import { useEffect, useState } from "react";
import "@blocknote/core/fonts/inter.css";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteEditor, PartialBlock } from "@blocknote/core";

interface ArticleEditorProps {
  initialContent?: PartialBlock[] | string;
  onChange: (blocks: PartialBlock[]) => void;
  theme?: "light" | "dark";
}

export default function ArticleEditor({ initialContent, onChange, theme = "dark" }: ArticleEditorProps) {
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(theme);

  // Auto-detect theme from tailwind 'dark' class if needed
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setSystemTheme(isDark ? "dark" : "light");

    const observer = new MutationObserver(() => {
      setSystemTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const editor: BlockNoteEditor = useCreateBlockNote({
    initialContent: initialContent && typeof initialContent !== "string" ? initialContent : undefined,
    uploadFile: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);

      try {
        const response = await fetch("http://localhost:5000/api/articles/upload-image", {
          method: "POST",
          // Add auth headers if needed: headers: { Authorization: `Bearer ${token}` }
          body: formData,
        });
        const data = await response.json();
        if (data.success === 1 && data.file?.url) {
          return data.file.url;
        }
        throw new Error("Upload failed");
      } catch (error) {
        console.error("Error uploading image:", error);
        return "";
      }
    },
  });

  return (
    <div className="w-full min-h-[500px] border border-gray-200 dark:border-gray-800 rounded-lg p-4 bg-white dark:bg-[#1a1a1a]">
      <BlockNoteView 
        editor={editor} 
        theme={systemTheme} 
        onChange={() => {
          onChange(editor.document);
        }}
      />
    </div>
  );
}
