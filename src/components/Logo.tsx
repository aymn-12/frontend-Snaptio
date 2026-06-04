import Link from "next/link";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["italic", "normal"] });

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex flex-col items-center justify-center group ${className}`}>
      <div className={`relative ${playfair.className} italic text-primary dark:text-[#F1D8B9] font-bold tracking-tight text-3xl leading-none mb-1.5 transition-transform group-hover:scale-[1.02]`}>
        Snaptio
        <svg className="absolute -bottom-[8px] left-0 w-full h-[6px] text-primary dark:text-[#F1D8B9] opacity-70" preserveAspectRatio="none" viewBox="0 0 100 10">
          <path d="M0,5 Q25,2 50,5 T100,5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    </Link>
  );
}
