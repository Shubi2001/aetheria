import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Story {
  id: string;
  title: string;
  chapterNum: number;
  teaserQuote: string;
  coverImage: string;
  category: string;
}

export default function ChapterCards({ stories }: { stories: Story[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".chapter-card");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: scrollRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollRef.current?.offsetWidth,
        },
      });

      // Entrance animation for cards
      gsap.from(".chapter-card", {
        scrollTrigger: {
          trigger: scrollRef.current,
          start: "top center",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
      });
    }, scrollRef);

    return () => ctx.revert();
  }, [stories]);

  return (
    <section 
      ref={scrollRef}
      className="relative h-screen flex items-center overflow-hidden bg-navy py-20"
    >
      <div className="absolute top-20 left-10 z-10">
        <h2 className="text-4xl md:text-6xl font-serif text-gold mb-2">The Chronicles</h2>
        <div className="w-24 h-1 bg-gold/50" />
      </div>

      <div className="flex flex-nowrap h-full items-center px-10 gap-10">
        {stories.map((story) => (
          <div 
            key={story.id}
            className="chapter-card min-w-[300px] md:min-w-[450px] h-[60vh] relative group cursor-pointer overflow-hidden rounded-2xl bg-teal/20 border border-teal/30 transition-all duration-500 hover:border-gold/50 hover:shadow-2xl hover:shadow-gold/10"
          >
            {/* Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src={story.coverImage} 
                alt={story.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
              <div className="mb-4">
                <span className="text-gold text-sm font-mono tracking-widest uppercase">Chapter {story.chapterNum}</span>
                <h3 className="text-3xl font-serif text-ivory mb-2">{story.title}</h3>
                <p className="text-ivory/60 italic line-clamp-3 font-light">"{story.teaserQuote}"</p>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-teal/40 text-xs text-gold border border-gold/20 uppercase tracking-tighter">
                  {story.category}
                </span>
                <div className="flex items-center text-gold group-hover:translate-x-2 transition-transform">
                  <span className="text-sm mr-2">Read More</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
