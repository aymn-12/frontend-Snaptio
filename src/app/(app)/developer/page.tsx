import Image from "next/image";
import Link from "next/link";
import { Github, Twitter, Mail, Code2, Rocket, Shield } from "lucide-react";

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
                  <Github className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-all border border-white/5 hover:border-transparent">
                  <Twitter className="w-5 h-5" />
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
