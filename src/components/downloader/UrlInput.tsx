"use client";

import { useRef, useEffect, ReactNode } from "react";
import api from "@/lib/axios";

interface Props {
  url: string;
  isLoading: boolean;
  error: ReactNode | string | null;
  onUrlChange: (url: string) => void;
  onPaste: (e: React.ClipboardEvent) => void;
  onFetch: (url: string) => void;
  onClear: () => void;
}

export function UrlInput({ url, isLoading, error, onUrlChange, onPaste, onFetch, onClear }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className={`relative flex items-center bg-card border-2 rounded-2xl shadow-xl transition-all duration-300 ${isLoading ? "border-primary/50" : "border-primary/40 hover:border-primary/60 focus-within:border-primary"}`}>
        <div className="pl-5 text-muted-foreground shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          onPaste={onPaste}
          onKeyDown={(e) => e.key === "Enter" && onFetch(url)}
          placeholder="Paste video link here..."
          className="flex-1 min-w-0 w-full px-3 sm:px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground/50 outline-none focus:outline-none ring-0 border-0 shadow-none text-sm sm:text-base"
          dir="ltr"
          disabled={isLoading}
        />
        {url && !isLoading && (
          <button onClick={onClear} className="p-2 mr-1 text-muted-foreground hover:text-foreground transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        <button
          onClick={() => onFetch(url)}
          disabled={isLoading || !url.trim()}
          className="m-1.5 sm:m-2 px-4 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 disabled:opacity-40 bg-foreground text-background hover:opacity-80"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
              <span className="hidden sm:inline">Analyzing...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden sm:inline">Fetch Video</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mt-3 flex items-center justify-center gap-2 text-destructive text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-300">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
}
