import { Github, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-20 px-10 bg-navy border-t border-teal/30 overflow-hidden">
      {/* Subtle Glow Animation */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 blur-[150px] rounded-full animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-serif text-gold mb-2">Chronicles of Aetheria</h2>
          <p className="text-ivory/40 italic font-light">A journey through the neon wilderness.</p>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="text-ivory/60 hover:text-gold transition-colors"><Twitter size={24} /></a>
          <a href="#" className="text-ivory/60 hover:text-gold transition-colors"><Instagram size={24} /></a>
          <a href="#" className="text-ivory/60 hover:text-gold transition-colors"><Github size={24} /></a>
          <a href="#" className="text-ivory/60 hover:text-gold transition-colors"><Mail size={24} /></a>
        </div>

        <div className="text-center md:text-right">
          <p className="text-ivory/40 text-sm font-mono tracking-widest uppercase mb-2">© 2026 Chronicles of Aetheria</p>
          <div className="flex items-center justify-center md:justify-end gap-4 text-xs text-ivory/30">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Floating Particles (CSS only) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-gold/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </footer>
  );
}
