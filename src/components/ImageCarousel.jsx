import React, { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageCarousel({
  slides = [],
  autoPlay = true,
  autoPlayInterval = 5000,
  heightClass = 'h-[360px] sm:h-[460px] md:h-[550px] lg:h-[620px]',
  showControls = true,
  showIndicators = true,
  overlay = true,
  className = '',
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const length = slides.length

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === length - 1 ? 0 : prev + 1))
  }, [length])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? length - 1 : prev - 1))
  }, [length])

  const goToSlide = (idx) => {
    setCurrentIndex(idx)
  }

  // Handle auto-play
  useEffect(() => {
    if (!autoPlay || isPaused || length <= 1) return
    const interval = setInterval(nextSlide, autoPlayInterval)
    return () => clearInterval(interval)
  }, [autoPlay, autoPlayInterval, isPaused, length, nextSlide])

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const distance = touchStartX.current - touchEndX.current
    if (distance > 50) {
      nextSlide()
    } else if (distance < -50) {
      prevSlide()
    }
    touchStartX.current = 0
    touchEndX.current = 0
  }

  if (!length) return null

  return (
    <div
      className={`relative w-full overflow-hidden select-none bg-neutral-900 group ${heightClass} ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={idx} className="relative w-full h-full shrink-0">
            <img
              src={slide.image || slide}
              alt={slide.title || `Femson slide ${idx + 1}`}
              className="w-full h-full object-cover"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />

            {/* Dark & Gold gradient overlay */}
            {overlay && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
            )}

            {/* Optional Slide Content (Title, Subtitle, CTA) */}
            {slide.title && (
              <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-12 text-center">
                <div className="max-w-3xl text-white transform transition-all duration-500">
                  {/* {slide.badge && (
                    // <span className="inline-block bg-[#D49B4D] text-black text-xs sm:text-sm font-ui font-bold px-3 py-1 rounded mb-4 tracking-wider uppercase">
                    //   {slide.badge}
                    // </span>
                  )} */}
                  <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wider leading-tight drop-shadow-md">
                    {slide.title}
                  </h2>
                  {slide.subtitle && (
                    <p className="mt-3 sm:mt-4 text-sm sm:text-lg md:text-xl font-montserrat text-neutral-200 max-w-xl mx-auto drop-shadow">
                      {slide.subtitle}
                    </p>
                  )}
                  {slide.buttonText && slide.buttonLink && (
                    <div className="mt-6">
                      <a
                        href={slide.buttonLink}
                        className="inline-block bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-semibold text-sm sm:text-base px-6 py-3 rounded uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
                      >
                        {slide.buttonText}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prev & Next Controls */}
      {showControls && length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-[#D49B4D] text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 opacity-80 group-hover:opacity-100 hover:scale-105 focus:outline-none"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-[#D49B4D] text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 opacity-80 group-hover:opacity-100 hover:scale-105 focus:outline-none"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Indicator Dots */}
      {showIndicators && length > 1 && (
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 bg-[#D49B4D]'
                  : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
