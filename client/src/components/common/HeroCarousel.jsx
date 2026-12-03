import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { HERO_BANNERS } from '../../utils/constants';

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? HERO_BANNERS.length - 1 : prev - 1));

  return (
    <div className="container-custom mt-6 mb-10 md:mb-14">
      <div className="group relative min-h-[600px] overflow-hidden rounded-2xl bg-white shadow-sm sm:min-h-[680px] md:min-h-0 md:h-[500px] lg:h-[560px]">
        
        {/* Slides Track */}
        <div 
          className="flex h-full w-full transition-transform duration-1000 cubic-bezier(0.25, 1, 0.5, 1)"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {HERO_BANNERS.map((banner) => (
            <div key={banner.id} className="relative flex min-w-full flex-col-reverse md:h-full md:flex-row">
              
              {/* Left Content Area */}
              <div className={`relative z-10 flex w-full flex-1 flex-col justify-center px-6 pb-12 pt-6 sm:px-10 sm:pb-14 md:w-1/2 md:p-10 lg:p-16 ${banner.bgColor} transition-colors duration-500`}>
                <div className="max-w-md animate-slideUp" key={currentIndex}>
                  <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${banner.badgeColor}`}>
                    {banner.category} Collection
                  </span>
                  
                  <h2 className="text-3xl font-bold font-heading text-secondary mb-5 leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                    {banner.title}
                  </h2>
                  
                  <p className="text-base text-slate-600 mb-8 leading-relaxed sm:text-lg">
                    {banner.subtitle}
                  </p>
                  
                  <button
                    onClick={() => navigate(`/products?category=${encodeURIComponent(banner.category)}`)}
                    className="group/btn inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-7 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 w-full sm:w-auto cursor-pointer"
                  >
                    {banner.cta}
                    <FiArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="relative h-[240px] w-full overflow-hidden bg-slate-100 sm:h-[280px] md:h-full md:w-1/2">
                <img 
                  src={banner.image} 
                  alt={banner.title} 
                  className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-[10s] ease-out"
                />
                {/* Subtle gradient overlay to blend edges if needed */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent mix-blend-overlay"></div>
              </div>

            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous promotion"
          className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition hover:bg-white md:flex"
        >
          <FiChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next promotion"
          className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition hover:bg-white md:flex"
        >
          <FiChevronRight className="h-5 w-5" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-3 md:bottom-6 md:left-1/4">
          {HERO_BANNERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIndex ? 'w-3 h-3 bg-primary shadow-sm' : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default HeroCarousel;
