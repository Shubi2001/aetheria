import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
}

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line drawing animation
      gsap.fromTo(
        lineRef.current,
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          },
          ease: "none",
        }
      );

      // Event panels animation
      gsap.utils.toArray(".timeline-panel").forEach((panel: any, i) => {
        gsap.from(panel, {
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
          },
          x: i % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [events]);

  return (
    <section 
      ref={containerRef}
      className="relative py-32 px-10 bg-navy overflow-hidden"
    >
      <div className="text-center mb-32">
        <h2 className="text-5xl md:text-7xl font-serif text-gold mb-4">The Tapestry of Time</h2>
        <p className="text-ivory/60 max-w-xl mx-auto italic">A history of the world, woven through the ages.</p>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* SVG Connector Line */}
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 z-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <path 
              ref={lineRef}
              d="M 2 0 L 2 10000" 
              className="stroke-gold/30 stroke-2 fill-none"
            />
          </svg>
        </div>

        <div className="space-y-32">
          {events.map((event, i) => (
            <div 
              key={event.id}
              className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold shadow-2xl shadow-gold/50 z-10" />

              {/* Panel */}
              <div className={`timeline-panel w-[45%] p-8 rounded-2xl bg-teal/20 border border-teal/30 shadow-xl backdrop-blur-sm transition-all duration-500 hover:border-gold/50 hover:bg-teal/30`}>
                <div className="mb-4">
                  <span className="text-gold text-sm font-mono tracking-widest uppercase">{event.date}</span>
                  <h3 className="text-3xl font-serif text-ivory mb-2">{event.title}</h3>
                  <div className="w-12 h-1 bg-gold/50" />
                </div>
                <p className="text-ivory/60 italic font-light leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* Spacer */}
              <div className="w-[45%]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
