import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import CardGallery from './CardGallery';

// Anime couple card data with custom pastel artwork
// Use BASE_URL so images work on GitHub Pages (e.g. /Kimi_Agent_v1/) and locally
const base = import.meta.env.BASE_URL;
const defaultCards = [
  {
    id: 1,
    message: "Like Naruto and Hinata, my love for you grows stronger with every passing day. You are my strength, my reason to keep going.",
    image: `${base}naruto-hinata.jpg`
  },
  {
    id: 2,
    message: "Just like Kirito and Asuna, I'd fight through any world to be by your side. You are my partner in every adventure.",
    image: `${base}kirito-asuna.jpg`
  },
  {
    id: 3,
    message: "Like Vegeta and Bulma, we may be different, but our love is undeniable and unstoppable. You complete me.",
    image: `${base}vegeta-bulma.jpg`
  },
  {
    id: 4,
    message: "Under every star in the sky, I choose you. You are the dream I never want to wake up from.",
    image: `${base}couple-4.jpg`
  },
  {
    id: 5,
    message: "Happy Valentine's Day, my Fishyy! In a world full of stories, ours is my favorite. I love you endlessly!",
    image: `${base}couple-5.jpg`
  }
];

export default function MainPage() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f5f0e8] relative overflow-hidden">
      {/* Background floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-[#e8d5b5] animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
              transform: `scale(${0.3 + Math.random() * 0.5})`,
              opacity: 0.25 + Math.random() * 0.25,
            }}
            size={15 + Math.random() * 20}
            fill="#e8d5b5"
          />
        ))}
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col items-center justify-center px-4 py-8 transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header */}
        <header className="text-center mb-8">
          {/* Decorative elements */}
          <div className="flex justify-center items-center gap-4 mb-4">
            <Sparkles size={20} className="text-[#c9a86c]" />
            <Heart 
              size={28} 
              className="text-[#c9a86c] animate-heartbeat" 
              fill="#c9a86c"
              strokeWidth={1.5}
            />
            <Sparkles size={20} className="text-[#c9a86c]" />
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#5c4a3a] tracking-wide">
            Happy Valentine's Day
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#8b7355] mt-2 tracking-wider">
            my <span className="text-[#c9a86c] font-normal">Fishyy</span>
          </h2>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a86c]" />
            <Heart size={12} className="text-[#c9a86c]" fill="#c9a86c" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a86c]" />
          </div>
        </header>

        {/* Card Gallery */}
        <main className="w-full max-w-lg">
          <CardGallery cards={defaultCards} />
        </main>
      </div>

      {/* Bottom Heart Banner */}
      <footer className="w-full py-6 bg-gradient-to-t from-[#e8d5b5]/30 to-transparent">
        <div className="flex justify-center items-center gap-2 flex-wrap px-4">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={`banner-${i}`}
              size={10 + (i % 3) * 4}
              className="text-[#c9a86c]"
              fill="#c9a86c"
              style={{
                opacity: 0.4 + (i % 4) * 0.15,
                transform: `rotate(${(i % 2 === 0 ? 1 : -1) * (i % 15)}deg)`,
              }}
            />
          ))}
        </div>
        
        {/* Bottom text */}
        <p className="text-center text-[#a08060] text-xs mt-3 tracking-widest opacity-60">
          Made with love for you
        </p>
      </footer>
    </div>
  );
}
