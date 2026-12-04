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
    <div className="container-custom mb-8 mt-4 sm:mb-10 sm:mt-5">
      <div className="group relative min-h-[520px] overflow-hidden rounded-[24px] bg-white shadow-[0_16px_45px_rgba(11,41,71,0.08)] sm:min-h-[560px] md:min-h-0 md:h-[350px] lg:h-[390px]">
        
        {/* Slides Track */}
        <div 
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {HERO_BANNERS.map((banner) => (
            <div key={banner.id} className="relative flex min-w-full flex-col-reverse md:h-full md:flex-row">
              
              {/* Left Content Area */}
              <div className={`relative z-10 flex w-full flex-1 flex-col justify-center px-7 pb-12 pt-8 sm:px-12 sm:pb-14 md:w-[44%] md:p-10 lg:p-12 ${banner.bgColor} transition-colors duration-500`}>
                <div className="max-w-md animate-slideUp" key={currentIndex}>
                  <span className={`mb-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] sm:text-xs ${banner.badgeColor}`}>
                    Explore {banner.category}
                  </span>
                  
                  <h2 className="mb-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-secondary font-heading sm:text-4xl lg:text-[42px]">
                    {banner.title}
                  </h2>
                  
                  <p className="mb-5 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base">
                    {banner.subtitle}
                  </p>
                  
                  <button
                    onClick={() => navigate(`/products?category=${encodeURIComponent(banner.category)}`)}
                    className="group/btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-primary/40 sm:w-auto"
                  >
                    {banner.cta}
                    <FiArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="relative h-[240px] w-full overflow-hidden bg-slate-100 sm:h-[280px] md:h-full md:w-[56%]">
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
