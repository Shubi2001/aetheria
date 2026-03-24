import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Hero from "./components/Hero";
import ChapterCards from "./components/ChapterCards";
import CharacterGallery from "./components/CharacterGallery";
import Timeline from "./components/Timeline";
import QuoteWall from "./components/QuoteWall";
import ImmersiveScene from "./components/ImmersiveScene";
import Footer from "./components/Footer";
import { Moon, Sun, Search, User } from "lucide-react";

export default function App() {
  const [stories, setStories] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [user, setUser] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [storiesRes, charactersRes, timelineRes, authRes] = await Promise.all([
          fetch("/api/stories"),
          fetch("/api/characters"),
          fetch("/api/timeline"),
          fetch("/api/auth/me")
        ]);

        if (storiesRes.ok) setStories(await storiesRes.json());
        if (charactersRes.ok) setCharacters(await charactersRes.json());
        if (timelineRes.ok) setTimeline(await timelineRes.json());
        if (authRes.ok) setUser(await authRes.json());
        
        setIsAuthReady(true);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, []);

  const filteredStories = stories.filter((story: any) => 
    story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.teaserQuote.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isDarkMode ? "bg-navy text-ivory" : "bg-ivory text-navy"}`}>
      {/* Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between bg-gradient-to-b from-navy/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-serif text-gold tracking-tighter">Aetheria</h1>
        </div>

        <div className="flex items-center gap-6">
          {/* Search */}
          <div className="relative hidden md:block group">
            <input 
              type="text" 
              placeholder="Search chronicles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-teal/20 border border-teal/30 rounded-full px-4 py-1 text-sm focus:outline-none focus:border-gold/50 transition-all w-48 focus:w-64"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gold/50" size={16} />
          </div>

          {/* Dark/Light Toggle */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-teal/20 transition-colors text-gold"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* User Profile / Admin */}
          <button className="p-2 rounded-full hover:bg-teal/20 transition-colors text-gold">
            <User size={20} />
          </button>
        </div>
      </nav>

      {/* Narrative Sections */}
      <main>
        <Hero />
        
        <div id="chapters">
          <ChapterCards stories={filteredStories} />
        </div>

        <div id="characters">
          <CharacterGallery characters={characters} />
        </div>

        <div id="timeline">
          <Timeline events={timeline} />
        </div>

        <QuoteWall />

        <ImmersiveScene />
      </main>

      <Footer />

      {/* Ambient Glow (Global) */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal/5 blur-[150px] rounded-full animate-pulse" />
      </div>
    </div>
  );
}
