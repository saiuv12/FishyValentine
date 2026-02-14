import { useState, useEffect } from 'react';
import { Gift, Heart } from 'lucide-react';

interface GiftUnwrappingProps {
  onComplete: () => void;
}

export default function GiftUnwrapping({ onComplete }: GiftUnwrappingProps) {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Start unwrapping animation after a short delay
    const timer = setTimeout(() => {
      setIsUnwrapping(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isUnwrapping) {
      // Show the heart content after unwrapping starts
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 600);

      // Complete the animation
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 2200);

      return () => {
        clearTimeout(timer);
        clearTimeout(completeTimer);
      };
    }
  }, [isUnwrapping, onComplete]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f0e8] relative overflow-hidden">
      {/* Background hearts */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-[#c9a86c]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `scale(${0.5 + Math.random() * 0.8})`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
            size={20 + Math.random() * 30}
            fill="#c9a86c"
          />
        ))}
      </div>

      {/* Gift Box Container */}
      <div className="relative w-64 h-64">
        {/* Gift box base (always visible) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className={`w-48 h-48 bg-gradient-to-br from-[#e8d5b5] to-[#d4c4a8] rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-700 ${
              showContent ? 'scale-110' : 'scale-100'
            }`}
          >
            {showContent ? (
              <div className="animate-fade-in">
                <Heart 
                  size={80} 
                  className="text-[#c9a86c] animate-heartbeat" 
                  fill="#c9a86c"
                  strokeWidth={1.5}
                />
              </div>
            ) : (
              <Gift size={60} className="text-[#a08060]" strokeWidth={1.5} />
            )}
          </div>
        </div>

        {/* Wrapping flaps */}
        {!isUnwrapping && (
          <>
            {/* Top flap */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-24 bg-gradient-to-b from-[#f0e0c8] to-[#e0d0b0] rounded-t-xl origin-bottom shadow-lg z-10" />
            {/* Bottom flap */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-24 bg-gradient-to-t from-[#f0e0c8] to-[#e0d0b0] rounded-b-xl origin-top shadow-lg z-10" />
            {/* Left flap */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 h-44 bg-gradient-to-r from-[#f0e0c8] to-[#e0d0b0] rounded-l-xl origin-right shadow-lg z-10" />
            {/* Right flap */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-44 bg-gradient-to-l from-[#f0e0c8] to-[#e0d0b0] rounded-r-xl origin-left shadow-lg z-10" />
            
            {/* Ribbon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-8 bg-[#c9a86c] z-20 shadow-md" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-52 bg-[#c9a86c] z-20 shadow-md" />
            
            {/* Bow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="relative">
                <div className="absolute -left-8 -top-4 w-12 h-8 bg-[#c9a86c] rounded-full transform -rotate-45 shadow-md" />
                <div className="absolute -right-8 -top-4 w-12 h-8 bg-[#c9a86c] rounded-full transform rotate-45 shadow-md" />
                <div className="w-6 h-6 bg-[#b8956a] rounded-full relative z-10 shadow-md" />
              </div>
            </div>
          </>
        )}

        {/* Animated flaps */}
        {isUnwrapping && (
          <>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-24 bg-gradient-to-b from-[#f0e0c8] to-[#e0d0b0] rounded-t-xl origin-bottom shadow-lg z-10 animate-unwrap-top" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-24 bg-gradient-to-t from-[#f0e0c8] to-[#e0d0b0] rounded-b-xl origin-top shadow-lg z-10 animate-unwrap-bottom" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 h-44 bg-gradient-to-r from-[#f0e0c8] to-[#e0d0b0] rounded-l-xl origin-right shadow-lg z-10 animate-unwrap-left" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-44 bg-gradient-to-l from-[#f0e0c8] to-[#e0d0b0] rounded-r-xl origin-left shadow-lg z-10 animate-unwrap-right" />
          </>
        )}
      </div>

      {/* Unwrapping text */}
      <div className="absolute bottom-20 text-center">
        <p className={`text-[#8b7355] text-lg tracking-wider transition-opacity duration-500 ${isUnwrapping ? 'opacity-0' : 'opacity-100'}`}>
          Unwrapping your surprise...
        </p>
      </div>
    </div>
  );
}
