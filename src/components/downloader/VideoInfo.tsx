"use client";

import api from "@/lib/axios";
import type { VideoInfo } from "@/store/download.store";

interface Props {
  videoInfo: VideoInfo;
  isNSFW: boolean;
  formatDuration: (s: number) => string;
}

export function VideoInfoCard({ videoInfo, isNSFW, formatDuration }: Props) {
  return (
    <div className="w-full h-48 sm:h-64 md:h-80 relative overflow-hidden group bg-muted">
      <img
        key={`${videoInfo.platform}-${videoInfo.title}`}
        src={`${api.defaults.baseURL}/download/thumbnail?url=${encodeURIComponent(videoInfo.thumbnail || "")}&v=2`}
        alt={videoInfo.title}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className={`w-full h-full object-cover transition-all duration-500 ${isNSFW ? "blur-2xl grayscale" : ""}`}
      />
      {isNSFW && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white p-4 text-center z-10">
          <svg className="w-12 h-12 text-red-500 mb-2 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-lg font-bold text-red-400">Policy Violation Detected</h3>
          <p className="text-sm opacity-90 mt-1 max-w-xs">This content contains visual elements that violate our policies.</p>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wide backdrop-blur-sm z-20">{videoInfo.platform}</span>
        <span className="px-3 py-1 rounded-full bg-black/40 text-white text-xs font-mono backdrop-blur-sm z-20">⏱ {formatDuration(videoInfo.duration)}</span>
      </div>
    </div>
  );
}
