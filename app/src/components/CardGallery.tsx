import { useState, useRef } from 'react';
import { Heart, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface Card {
  id: number;
  message: string;
  image: string;
}

interface CardGalleryProps {
  cards: Card[];
}

export default function CardGallery({ cards }: CardGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  const handleNext = () => {
    if (isAnimating) return;
    setDirection('left');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
      setDirection(null);
      setIsAnimating(false);
    }, 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setDirection('right');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
      setDirection(null);
      setIsAnimating(false);
    }, 500);
  };

  const getCardAnimationClass = () => {
    if (direction === 'left') return 'animate-slide-out-left';
    if (direction === 'right') return 'animate-slide-out-right';
    return '';
  };

  const getIncomingCardAnimationClass = () => {
    if (direction === 'left') return 'animate-slide-in-right';
    if (direction === 'right') return 'animate-slide-in-left';
    return '';
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card Container */}
      <div 
        className="relative h-[500px] w-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Current Card */}
        <div
          ref={cardRef}
          className={`
            absolute inset-0 w-full h-full
            ${getCardAnimationClass()}
          `}
        >
          <div className="w-full h-full bg-gradient-to-br from-[#faf6f0] to-[#f0e8dc] rounded-3xl shadow-2xl overflow-hidden border border-[#e8d5b5]">
            {/* Image Section */}
            <div className="h-3/5 w-full relative overflow-hidden">
              <img
                src={cards[currentIndex].image}
                alt={`Card ${currentIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#faf6f0]/50 to-transparent" />
              
              {/* Decorative corner */}
              <div className="absolute top-4 right-4">
                <Sparkles size={20} className="text-[#c9a86c]" />
              </div>
            </div>

            {/* Message Section */}
            <div className="h-2/5 p-6 flex flex-col justify-center items-center text-center relative">
              {/* Decorative hearts */}
              <Heart 
                size={16} 
                className="absolute top-4 left-4 text-[#e8d5b5]" 
                fill="#e8d5b5"
              />
              <Heart 
                size={12} 
                className="absolute bottom-4 right-6 text-[#e8d5b5]" 
                fill="#e8d5b5"
              />

              <p className="text-[#5c4a3a] text-lg leading-relaxed font-light">
                {cards[currentIndex].message}
              </p>

              {/* Card number indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <span className="text-[#c9a86c] text-sm font-medium">
                  {currentIndex + 1}
                </span>
                <span className="text-[#d4c4a8] text-sm">/</span>
                <span className="text-[#a08060] text-sm">
                  {cards.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Incoming Card (for animation) */}
        {isAnimating && (
          <div className={`absolute inset-0 w-full h-full ${getIncomingCardAnimationClass()}`}>
            <div className="w-full h-full bg-gradient-to-br from-[#faf6f0] to-[#f0e8dc] rounded-3xl shadow-2xl overflow-hidden border border-[#e8d5b5]">
              <div className="h-3/5 w-full relative overflow-hidden">
                <img
                  src={cards[(currentIndex + (direction === 'left' ? 1 : -1) + cards.length) % cards.length].image}
                  alt="Next card"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#faf6f0]/50 to-transparent" />
              </div>
              <div className="h-2/5 p-6 flex flex-col justify-center items-center text-center relative">
                <Heart size={16} className="absolute top-4 left-4 text-[#e8d5b5]" fill="#e8d5b5" />
                <Heart size={12} className="absolute bottom-4 right-6 text-[#e8d5b5]" fill="#e8d5b5" />
                <p className="text-[#5c4a3a] text-lg leading-relaxed font-light">
                  {cards[(currentIndex + (direction === 'left' ? 1 : -1) + cards.length) % cards.length].message}
                </p>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <span className="text-[#c9a86c] text-sm font-medium">
                    {(currentIndex + (direction === 'left' ? 1 : -1) + cards.length) % cards.length + 1}
                  </span>
                  <span className="text-[#d4c4a8] text-sm">/</span>
                  <span className="text-[#a08060] text-sm">{cards.length}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={isAnimating}
          className="
            w-12 h-12 rounded-full
            bg-gradient-to-br from-[#e8d5b5] to-[#d4c4a8]
            text-[#5c4a3a]
            flex items-center justify-center
            shadow-lg hover:shadow-xl
            transition-all duration-300
            hover:scale-110
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <ChevronLeft size={24} />
        </button>

        {/* Dot Indicators */}
        <div className="flex gap-2">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (isAnimating || index === currentIndex) return;
                setDirection(index > currentIndex ? 'left' : 'right');
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentIndex(index);
                  setDirection(null);
                  setIsAnimating(false);
                }, 500);
              }}
              className={`
                w-2.5 h-2.5 rounded-full transition-all duration-300
                ${index === currentIndex 
                  ? 'bg-[#c9a86c] w-8' 
                  : 'bg-[#e8d5b5] hover:bg-[#d4c4a8]'
                }
              `}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={isAnimating}
          className="
            w-12 h-12 rounded-full
            bg-gradient-to-br from-[#e8d5b5] to-[#d4c4a8]
            text-[#5c4a3a]
            flex items-center justify-center
            shadow-lg hover:shadow-xl
            transition-all duration-300
            hover:scale-110
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Swipe hint */}
      <p className="text-center text-[#a08060] text-sm mt-4 opacity-60">
        Swipe or click arrows to navigate
      </p>
    </div>
  );
}
