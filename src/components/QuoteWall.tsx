import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quotes = [
  { text: "The stars are but the campfires of the gods, and we are but the sparks that rise from them.", author: "The First Chronicler" },
  { text: "In the neon glow, we found our light, but in the shadows, we found our truth.", author: "Jax Sterling" },
  { text: "Magic is not a gift, it is a memory of a world that once was.", author: "Elara Moonwhisper" },
];

export default function QuoteWall() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".quote-item").forEach((quote: any) => {
        gsap.from(quote, {
          scrollTrigger: {
            trigger: quote,
            start: "top 80%",
          },
          y: 50,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-40 px-10 bg-navy overflow-hidden"
    >
      <div className="max-w-4xl mx-auto space-y-32">
        {quotes.map((quote, i) => (
          <div 
            key={i}
            className="quote-item text-center group"
          >
            <div className="mb-8 opacity-30 group-hover:opacity-100 transition-opacity duration-700">
              <svg className="w-12 h-12 mx-auto fill-gold" viewBox="0 0 24 24">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L14.017 3C14.017 1.89543 14.9124 1 16.017 1H19.017C21.2261 1 23.017 2.79086 23.017 5V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H3C1.89543 8 1 7.10457 1 6V3L1 3C1 1.89543 1.89543 1 3 1H6C8.20914 1 10 2.79086 10 5V15C10 18.3137 7.31371 21 4 21H1Z" />
              </svg>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-ivory leading-tight mb-8 italic font-light">
              "{quote.text}"
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-px bg-gold/30" />
              <span className="text-gold text-sm font-mono tracking-widest uppercase">{quote.author}</span>
              <div className="w-12 h-px bg-gold/30" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
