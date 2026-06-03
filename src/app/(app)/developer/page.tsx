import Image from "next/image";
import Link from "next/link";
import { Mail, Code2, Rocket, Shield } from "lucide-react";

export const metadata = {
  title: "Developer | Viddly",
  description: "Official documentation of the developer behind Viddly.",
};

export default function DeveloperPage() {
  return (
    <div className="min-h-screen pt-12 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12">
          <span>&larr;</span> Back to Home
        </Link>
        
        <div className="bg-card/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">
            {/* Avatar Profile */}
            <div className="shrink-0 relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full p-2 border-4 border-primary/20 bg-background/50 backdrop-blur-sm relative z-10 overflow-hidden shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden relative bg-muted">
                  {/* We use standard img to avoid Next.js domain config errors if it's external, or they can put it in public */}
                  <img 
                    src="/developer.jpg" 
                    alt="Aymn - Lead Developer" 
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aymn';
                    }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                <Code2 className="w-3.5 h-3.5" />
                Creator
              </div>
            </div>

            {/* Content */}
            <div className="text-center md:text-left flex-1">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                Official Certification
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-serif text-foreground">
                Aymn
              </h1>
              <h2 className="text-xl text-primary font-medium mb-6">
                Full-Stack Software Engineer & Architect
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mb-8 max-w-2xl">
                This page serves as the official documentation confirming that <strong className="text-foreground">Aymn</strong> is the sole architect, designer, and full-stack developer behind the <strong>Viddly</strong> platform. 
                Built from the ground up utilizing cutting-edge technologies including Next.js, Node.js, and complex background processing architectures.
              </p>

              {/* Tech Stack Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-black/20 border border-white/5">
                  <Rocket className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">High Performance Backend</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-black/20 border border-white/5">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Secure Architecture</span>
                </div>
              </div>

              {/* Socials / Contact */}
              <div className="flex items-center justify-center md:justify-start gap-4">
                <button className="p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-all border border-white/5 hover:border-transparent">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </button>
                <button className="p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-all border border-white/5 hover:border-transparent">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                </button>
                <button className="p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-all border border-white/5 hover:border-transparent">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate signature */}
        <div className="mt-12 text-center text-sm text-muted-foreground/60 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4" />
          Officially verified by the Viddly System • {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}
