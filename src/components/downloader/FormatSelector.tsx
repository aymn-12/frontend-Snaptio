"use client";

import type { VideoInfo, TaskProgress } from "@/store/download.store";
import { AdSlot } from "@/components/AdSlot";

interface Format {
  url?: string;
  ext: string;
  quality: string;
  hasVideo?: boolean;
  hasAudio?: boolean;
  formatId?: string;
  requiresMerge?: boolean;
  label: string;
  sublabel: string;
  type: "video" | "audio";
}

interface Props {
  formats: Format[];
  isNSFW: boolean;
  taskProgress: TaskProgress | null;
  onDownloadClick: (fmt: Format) => void;
  onCancel?: () => void;
}

export function FormatSelector({ formats, isNSFW, taskProgress, onDownloadClick, onCancel }: Props) {
  if (taskProgress) {
    return (
      <div className="w-full flex flex-col p-6 rounded-3xl bg-gradient-to-b from-card to-background/50 border border-border shadow-[0_8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(241,216,185,0.05)] relative overflow-hidden group">
        
        <div className="flex items-center justify-between mb-5 relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse blur-md" />
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary relative z-10 shadow-sm">
                {taskProgress.status === "preparing" && <div className="w-5 h-5 border-[3px] border-primary border-t-transparent rounded-full animate-spin" />}
                {taskProgress.status === "downloading" && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>}
                {taskProgress.status === "merging" && <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                {taskProgress.status === "done" && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>}
              </div>
            </div>
            
            <div>
              <p className="font-bold text-base md:text-lg capitalize text-foreground tracking-tight">
                {taskProgress.status === "downloading" ? "Downloading Media..." : taskProgress.status}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-[11px] md:text-xs text-muted-foreground font-semibold bg-muted px-2.5 py-0.5 rounded-full border border-border/50">
                  {taskProgress.status === "merging" ? "Applying highest quality" : taskProgress.speed || "Connecting..."}
                </span>
                {taskProgress.eta && (
                  <span className="text-[11px] md:text-xs text-muted-foreground font-semibold bg-muted px-2.5 py-0.5 rounded-full border border-border/50 flex items-center gap-1">
                    <svg className="w-3 h-3 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {taskProgress.eta}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="text-right flex flex-col items-end justify-center">
            <span className="text-3xl md:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/50 drop-shadow-sm">
              {taskProgress.percent.toFixed(1)}<span className="text-xl md:text-2xl opacity-70">%</span>
            </span>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-full h-3 md:h-4 bg-muted rounded-full overflow-hidden shadow-inner border border-border/40">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/80 via-primary to-primary/80 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${taskProgress.percent || 0}%` }}
          >
            <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse rounded-full" />
          </div>
        </div>

        {/* Ad Slot directly inside the processing state! High CTR */}
        <div className="flex justify-center mt-6">
          <AdSlot width="300" height="250" adKey="b6b383abc48d3bad9f8cd9255b5ff0b7" />
        </div>

        {/* Cancel Button */}
        {onCancel && taskProgress.status !== "done" && (
          <div className="flex justify-center mt-4">
            <button onClick={onCancel}
              className="flex items-center gap-2 px-5 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 text-sm font-bold shadow-sm hover:shadow-lg">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              Cancel Download
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {isNSFW ? (
        <div className="col-span-2 sm:col-span-3 text-center p-6 bg-red-500/10 border border-red-500/20 rounded-xl">
          <p className="text-red-500 font-bold">Downloads disabled for this content.</p>
        </div>
      ) : (
        <>
          {formats.map((fmt, i) => (
            <button key={i} onClick={() => onDownloadClick(fmt)} disabled={!!taskProgress}
              className="group flex flex-col items-center justify-center gap-0.5 py-3 px-2 rounded-2xl border border-border bg-background hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 shadow-sm hover:shadow-lg disabled:opacity-50">
              {fmt.type === "video"
                ? <svg className="w-5 h-5 mb-1 text-primary group-hover:text-primary-foreground transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                : <svg className="w-5 h-5 mb-1 text-primary group-hover:text-primary-foreground transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
              }
              <span className="text-sm font-bold">{fmt.label}</span>
              <span className="text-[10px] font-medium text-muted-foreground group-hover:text-primary-foreground/70 transition-colors">{fmt.sublabel}</span>
            </button>
          ))}
          {formats.length === 0 && (
            <p className="col-span-3 text-center text-muted-foreground text-sm py-4">No compatible formats found for direct download.</p>
          )}
        </>
      )}
    </div>
  );
}
