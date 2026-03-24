import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power4.out" }
      )
      .to(titleRef.current, {
        duration: 2,
        text: "Chronicles of Aetheria",
        ease: "none",
      })
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.5"
      );

      // Parallax effect
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 200,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-navy"
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy opacity-80" />
        <img 
          src="https://picsum.photos/seed/aetheria/1920/1080?blur=2" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold text-gold mb-6 tracking-tighter"
        >
          {/* Text will be animated in via TextPlugin */}
        </h1>
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-ivory/80 max-w-2xl mx-auto font-light italic"
        >
          Where magic and technology converge in the heart of the neon wilderness.
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gold/30 flex justify-center">
          <div className="w-1 h-4 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
}
