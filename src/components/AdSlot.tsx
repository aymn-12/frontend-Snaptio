"use client";

import { useEffect, useRef } from "react";

export function AdSlot({ width, height, id }: { width: string, height: string, id: string }) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This is where you will inject the script from Adsterra or PropellerAds later
    // e.g., 
    // const script = document.createElement("script");
    // script.src = `//pl123456.pu.com/${id}/invoke.js`;
    // adRef.current.appendChild(script);
  }, [id]);

  return (
    <div 
      ref={adRef}
      className="flex items-center justify-center bg-muted/30 border border-dashed border-muted-foreground/30 rounded-xl my-4 text-muted-foreground/50 text-xs font-mono"
      style={{ width, height, minHeight: height }}
    >
      {/* Placeholder for the Ad */}
      [Ad Slot: {width} x {height}]
    </div>
  );
}
