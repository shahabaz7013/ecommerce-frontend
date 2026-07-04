import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

export default function HeroBanners() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      // Scroll by exactly one full banner width
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const heroes = [
    { id: 1, src: '/images/hero1.png', alt: 'Black Friday Super Sale' },
    { id: 2, src: '/images/hero2.png', alt: 'Big Sale' },
    { id: 3, src: '/images/hero3.png', alt: 'Special Offer' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 relative group">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {heroes.map((hero) => (
          <div key={hero.id} className="min-w-full snap-center flex-shrink-0 cursor-pointer rounded-xl overflow-hidden shadow-sm relative bg-[#f8f9fa] flex items-center justify-center">
            <img src={hero.src} alt={hero.alt} className="w-full h-[140px] sm:h-[220px] md:h-[320px] lg:h-[400px] object-cover object-center rounded-xl" />
          </div>
        ))}
      </div>
      
      {/* Navigation Arrows */}
      <button 
        onClick={() => scroll('left')}
        className="absolute top-1/2 left-8 transform -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10"
      >
        <ChevronLeft className="h-6 w-6 text-gray-800" />
      </button>
      <button 
        onClick={() => scroll('right')}
        className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10"
      >
        <ChevronRight className="h-6 w-6 text-gray-800" />
      </button>
    </div>
  );
}
