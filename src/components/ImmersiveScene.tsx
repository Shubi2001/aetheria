import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ImmersiveScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: 200,
        ease: "none",
      });

      // Midground parallax
      gsap.to(midRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -100,
        ease: "none",
      });

      // Foreground parallax
      gsap.to(fgRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -300,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-[150vh] bg-navy overflow-hidden"
    >
      {/* Background Layer */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://picsum.photos/seed/mountain/1920/1080?blur=5" 
          alt="Background" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Midground Layer */}
      <div 
        ref={midRef}
        className="absolute inset-0 z-10 flex items-center justify-center"
      >
        <div className="text-center px-10">
          <h2 className="text-7xl md:text-9xl font-serif text-gold/20 mb-4 uppercase tracking-tighter">The Convergence</h2>
          <p className="text-ivory/40 max-w-xl mx-auto italic">Where the ancient magic meets the neon future.</p>
        </div>
      </div>

      {/* Foreground Layer */}
      <div 
        ref={fgRef}
        className="absolute inset-0 z-20 flex items-end justify-center pb-40"
      >
        <div className="relative p-12 rounded-2xl bg-teal/30 border border-gold/30 backdrop-blur-xl shadow-2xl shadow-gold/10 max-w-4xl mx-10">
          <h3 className="text-4xl font-serif text-gold mb-6">The Prophecy of the Neon Druid</h3>
          <p className="text-ivory/80 leading-relaxed italic font-light text-xl">
            "When the last tree of the Whispering Woods begins to glow with the light of a thousand circuits, the world shall know the true meaning of the Convergence. For in that moment, the soul of the forest and the heart of the machine shall become one."
          </p>
          <div className="mt-10 flex items-center gap-6">
            <div className="w-12 h-1 bg-gold/50" />
            <span className="text-gold text-sm font-mono tracking-widest uppercase">Ancient Text, Fragment 42</span>
          </div>
        </div>
      </div>

      {/* Ambient Particles (CSS only) */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
