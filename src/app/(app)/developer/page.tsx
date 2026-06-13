import Link from "next/link";
import { Code2, Rocket, Shield } from "lucide-react";

export const metadata = {
  title: "Developer | Snaptio",
  description: "Official documentation of the developer behind Snaptio.",
};

export default function DeveloperPage() {
  return (
    <div className="min-h-screen pt-12 pb-24 px-4 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none animate-pulse duration-1000" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-all hover:-translate-x-1 mb-12">
          <span>&larr;</span> Back to Home
        </Link>
        
        {/* Premium Card Container */}
        <div className="relative group">
          {/* Animated gradient border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 via-primary/10 to-primary/50 rounded-[2.5rem] blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          
          <div className="bg-background/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
            
            <div className="flex flex-col md:flex-row gap-12 items-center md:items-start relative z-10">
              {/* Avatar Profile */}
              <div className="shrink-0 relative group/avatar">
                <div className="absolute inset-0 bg-primary/40 blur-3xl rounded-full scale-110 opacity-50 group-hover/avatar:opacity-100 transition-opacity duration-700" />
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full p-1.5 bg-gradient-to-tr from-primary via-primary/50 to-primary/10 relative z-10 shadow-2xl transition-transform duration-700 group-hover/avatar:scale-[1.02]">
                  <div className="w-full h-full rounded-full overflow-hidden relative bg-black border-4 border-background">
                    <picture>
                      <source srcSet="/image.webp" type="image/webp" />
                      <img 
                        src="/image.png" 
                        alt="Aymn - Lead Developer" 
                        className="w-full h-full object-cover object-center"
                      />
                    </picture>
                  </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-50 bg-primary text-primary-foreground text-[10px] sm:text-xs font-black px-5 py-2 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1.5 whitespace-nowrap border-4 border-background">
                  <Code2 className="w-4 h-4" />
                  Creator
                </div>
              </div>

              {/* Content */}
              <div className="text-center md:text-left flex-1 pt-6">
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.1)]">
                  Official Certification
                </div>
                <h1 className="text-5xl sm:text-7xl font-black mb-3 font-serif bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-transparent tracking-tight">
                  Aymen
                </h1>
                <h2 className="text-xl sm:text-2xl text-primary font-bold mb-6 tracking-wide">
                  Full-Stack Software Engineer & Architect
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mb-10 max-w-2xl font-medium">
                  This page serves as the official documentation confirming that <strong className="text-foreground">Aymen</strong> is the sole architect, designer, and full-stack developer behind the <strong>Snaptio</strong> platform. 
                  Built from the ground up utilizing cutting-edge technologies including Next.js, Node.js, and complex background processing architectures.
                </p>

                {/* Tech Stack Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all group/feature cursor-default shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover/feature:bg-primary group-hover/feature:text-primary-foreground transition-colors">
                      <Rocket className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold tracking-wide">High Performance Backend</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all group/feature cursor-default shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover/feature:bg-primary group-hover/feature:text-primary-foreground transition-colors">
                      <Shield className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold tracking-wide">Secure Architecture</span>
                  </div>
                </div>

                {/* Socials / Contact */}
                <div className="flex items-center justify-center md:justify-start gap-5">
                  {/* Instagram */}
                  <a href="https://www.instagram.com/code.edition1?igsh=YmxheXpzdjdsNzQ1" target="_blank" rel="noopener noreferrer" className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-red-500 hover:to-purple-500 text-foreground hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent hover:shadow-[0_10px_20px_rgba(225,48,108,0.4)] hover:-translate-y-1">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  {/* Telegram */}
                  <a href="https://t.me/gsap_100" target="_blank" rel="noopener noreferrer" className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-[#0088cc] text-foreground hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent hover:shadow-[0_10px_20px_rgba(0,136,204,0.4)] hover:-translate-y-1">
                    <svg className="w-7 h-7 -ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.223-.548.223l.188-2.85 5.18-4.686c.223-.195-.054-.285-.346-.094l-6.4 4.032-2.76-.86c-.6-.185-.613-.6.125-.89l10.793-4.158c.5-.18.96.115.828 1.011z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate signature */}
        <div className="mt-16 text-center text-sm font-medium text-muted-foreground/60 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-1 bg-white/5 rounded-full mb-2" />
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span>Officially verified by the Snaptio System • {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
