"use client";

interface Props {
  isNSFW: boolean;
}

export function NSFWOverlay({ isNSFW }: Props) {
  if (!isNSFW) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white p-4 text-center z-10">
      <svg className="w-12 h-12 text-red-500 mb-2 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <h3 className="text-lg font-bold text-red-400">Policy Violation Detected</h3>
      <p className="text-sm opacity-90 mt-1 max-w-xs">This content contains visual elements that violate our policies.</p>
    </div>
  );
}
