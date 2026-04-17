import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Circle } from 'lucide-react';
import { slides } from './slides-data';
import { Slide } from './Slide';
import { PresenterControls } from './PresenterControls';

export function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showNotes, setShowNotes] = useState(true);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const toggleNotes = () => {
    setShowNotes(!showNotes);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        toggleNotes();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, showNotes]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4FBF7]">
      <PresenterControls showNotes={showNotes} onToggleNotes={toggleNotes} />
      
      {/* Progress bar */}
      <div className="w-full h-1 bg-gray-200">
        <div
          className="h-full bg-[#1F7A6B] transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Main slide area */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Slide slide={slides[currentSlide]} slideNumber={currentSlide + 1} totalSlides={slides.length} showNotes={showNotes} />
      </div>

      {/* Navigation controls */}
      <div className="pb-8 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Previous button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 text-[#1F7A6B]" />
            <span className="text-[#1A1A1A]">Previous</span>
          </button>

          {/* Progress indicators */}
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="group relative"
                aria-label={`Go to slide ${index + 1}`}
              >
                <Circle
                  className={`w-2.5 h-2.5 transition-all ${
                    index === currentSlide
                      ? 'fill-[#1F7A6B] text-[#1F7A6B]'
                      : 'fill-gray-300 text-gray-300 hover:fill-[#DFF5EA] hover:text-[#DFF5EA]'
                  }`}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1A1A1A] text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {slides[index].title}
                </div>
              </button>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-[#1F7A6B] text-white rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Keyboard navigation hint */}
      <div className="pb-4 text-center text-sm text-gray-500">
        Use arrow keys or spacebar • Press 'N' to toggle notes • Click dots to jump to slides
      </div>
    </div>
  );
}