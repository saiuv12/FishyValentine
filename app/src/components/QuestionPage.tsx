import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface QuestionPageProps {
  onYesClick: () => void;
}

export default function QuestionPage({ onYesClick }: QuestionPageProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [showHearts, setShowHearts] = useState(false);

  const handleYesClick = () => {
    setShowHearts(true);
    setTimeout(() => {
      onYesClick();
    }, 800);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#f5f0e8] relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-[#e8d5b5] animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              transform: `scale(${0.4 + Math.random() * 0.6})`,
              opacity: 0.3 + Math.random() * 0.3,
            }}
            size={20 + Math.random() * 25}
            fill="#e8d5b5"
          />
        ))}
      </div>

      {/* Explosion hearts when clicked */}
      {showHearts && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={`explosion-${i}`}
              className="absolute text-[#c9a86c] animate-fade-in"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) rotate(${i * 18}deg) translateY(-${100 + Math.random() * 100}px)`,
                opacity: 0.8,
              }}
              size={30}
              fill="#c9a86c"
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 animate-fade-in">
        {/* Decorative top element */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <Heart 
              size={50} 
              className="text-[#c9a86c] animate-heartbeat" 
              fill="#c9a86c"
              strokeWidth={1.5}
            />
            <Sparkles 
              size={20} 
              className="absolute -top-2 -right-4 text-[#d4a574]"
            />
            <Sparkles 
              size={16} 
              className="absolute -bottom-1 -left-4 text-[#d4a574]"
            />
          </div>
        </div>

        {/* Question */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#5c4a3a] mb-4 tracking-wide">
          Do you want to be
        </h1>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#5c4a3a] mb-12 tracking-wide">
          my <span className="text-[#c9a86c] font-normal">valentine</span>?
        </h1>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
          {/* Yes Button */}
          <button
            onClick={handleYesClick}
            onMouseEnter={() => setHoveredButton('yes')}
            onMouseLeave={() => setHoveredButton(null)}
            className={`
              relative px-12 py-4 rounded-full text-lg tracking-wider
              bg-gradient-to-r from-[#e8d5b5] to-[#d4c4a8]
              text-[#5c4a3a] font-medium
              border-2 border-[#c9a86c]
              transition-all duration-300 ease-out
              shadow-lg hover:shadow-xl
              ${hoveredButton === 'yes' ? 'transform scale-105' : ''}
            `}
          >
            <span className="flex items-center gap-2">
              <Heart 
                size={18} 
                className={`transition-all duration-300 ${hoveredButton === 'yes' ? 'scale-125' : ''}`}
                fill={hoveredButton === 'yes' ? '#c9a86c' : 'none'}
              />
              Yes
            </span>
          </button>

          {/* Yessssss Button */}
          <button
            onClick={handleYesClick}
            onMouseEnter={() => setHoveredButton('yessss')}
            onMouseLeave={() => setHoveredButton(null)}
            className={`
              relative px-12 py-4 rounded-full text-lg tracking-wider
              bg-gradient-to-r from-[#c9a86c] to-[#b8956a]
              text-white font-medium
              border-2 border-[#b8956a]
              transition-all duration-300 ease-out
              shadow-lg hover:shadow-xl
              ${hoveredButton === 'yessss' ? 'transform scale-105' : ''}
            `}
          >
            <span className="flex items-center gap-2">
              <Heart 
                size={18} 
                className={`transition-all duration-300 ${hoveredButton === 'yessss' ? 'scale-125' : ''}`}
                fill="white"
              />
              Yessssss
            </span>
          </button>
        </div>

        {/* Subtle hint text */}
        <p className="mt-12 text-[#a08060] text-sm tracking-widest opacity-70">
          Choose your answer wisely...
        </p>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c9a86c] to-transparent opacity-30" />
    </div>
  );
}
