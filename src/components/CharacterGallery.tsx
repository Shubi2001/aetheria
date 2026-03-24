import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Character {
  id: string;
  name: string;
  bio: string;
  image: string;
}

export default function CharacterGallery({ characters }: { characters: Character[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".character-card-wrapper", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [characters]);

  return (
    <section 
      ref={containerRef}
      className="relative py-32 px-10 bg-navy"
    >
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl font-serif text-gold mb-4">The Dramatis Personae</h2>
        <p className="text-ivory/60 max-w-xl mx-auto italic">Meet the souls who shape the destiny of Aetheria.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {characters.map((character) => (
          <div 
            key={character.id}
            className="character-card-wrapper perspective-1000 h-[500px] group"
          >
            <div className="relative w-full h-full transition-transform duration-700 preserve-3d group-hover:rotate-y-180">
              {/* Front Side */}
              <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-teal/30 shadow-2xl shadow-navy/50">
                <img 
                  src={character.image} 
                  alt={character.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-80" />
                <div className="absolute bottom-10 left-10">
                  <h3 className="text-3xl font-serif text-gold mb-2">{character.name}</h3>
                  <div className="w-12 h-1 bg-gold/50" />
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-teal border border-gold/30 p-10 flex flex-col justify-center items-center text-center">
                <div className="mb-6">
                  <h3 className="text-3xl font-serif text-gold mb-2">{character.name}</h3>
                  <div className="w-12 h-1 bg-gold/50 mx-auto" />
                </div>
                <p className="text-ivory/80 leading-relaxed italic font-light">
                  {character.bio}
                </p>
                <div className="mt-10">
                  <button className="px-6 py-2 rounded-full border border-gold/50 text-gold text-sm uppercase tracking-widest hover:bg-gold hover:text-navy transition-all">
                    View Full Story
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
