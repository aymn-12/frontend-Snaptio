"use client";

import { AdSlot } from "@/components/AdSlot";

interface Props {
  countdown: number;
}

export function DownloadProgress({ countdown }: Props) {
  if (countdown <= 0) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-card border shadow-2xl rounded-3xl p-8 text-center animate-in zoom-in-95 duration-300">
        <h2 className="text-2xl font-bold mb-2">Preparing Download</h2>
        <p className="text-muted-foreground text-sm mb-6">
          Please wait while we generate your secure download link...
        </p>

        <div className="text-5xl font-black text-primary mb-8 font-mono animate-pulse">
          {countdown}
        </div>

        <AdSlot width="300" height="250" adKey="b6b383abc48d3bad9f8cd9255b5ff0b7" />

        <div className="mt-6 text-xs text-muted-foreground/50">
          Advertisement supports our free service.
        </div>
      </div>
    </div>
  );
}
