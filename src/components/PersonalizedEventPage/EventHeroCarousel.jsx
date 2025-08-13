import React, { useState, useRef, useEffect } from 'react';
import { Button } from "../ui/UserUi/Button"
import { Badge } from "../ui/UserUi/Badge"
import { DotIndicators } from "../ui/UserUi/DotIndicators"
import { HorizontalScroll } from "../ui/UserUi/HorizontalScroll"
import { LikeButton } from '../ui/UserUi/LikeButton';
import { Rating } from '../ui/UserUi/Rating';

import { 
  ChevronLeft, 
  ChevronRight, 
} from 'lucide-react';
// 2. Event Hero Carousel Component
export const EventHeroCarousel = ({ 
  events = [],
  autoPlay = true,
  autoPlayInterval = 5000,
  showDotIndicators = true,
  showSlideCounter = true,
  showNavigationArrows = true,
  className = "",
  sectionId = "hero-carousel"
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedEvents, setLikedEvents] = useState(new Set());
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = scrollRef.current.offsetWidth;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setCurrentIndex(newIndex);
    }
  };

  const scrollToIndex = (index) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : events.length - 1;
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex < events.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(newIndex);
  };

  const handleLikeToggle = (eventId) => {
    const newLikedEvents = new Set(likedEvents);
    if (newLikedEvents.has(eventId)) {
      newLikedEvents.delete(eventId);
    } else {
      newLikedEvents.add(eventId);
    }
    setLikedEvents(newLikedEvents);
  };

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || events.length <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [currentIndex, autoPlay, autoPlayInterval, events.length]);

  if (!events || events.length === 0) return null;

  if (events.length === 1) {
    const event = events[0];
    return (
      <section id={sectionId} className={`relative bg-black text-white overflow-hidden pt-6 ${className}`}>
        <div className="relative flex items-center justify-center px-4 md:px-8 pt-4 pb-0">
          <div className="relative w-full max-w-7xl mx-auto">
            
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden group">
              <div className="relative h-[500px] md:h-[400px] w-full bg-gradient-to-br from-[#1a1a1a] via-[#1a1a1a] to-[#1a1a1a] rounded-2xl md:rounded-3xl overflow-hidden">
                
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${event.image})` }}
                ></div>

                <div className="relative h-full flex flex-col justify-between p-4 md:p-8 lg:p-12">
                  
                  <div className="flex justify-between items-start flex-shrink-0">
                    {event.category && (
                      <div className="md:hidden">
                        <Badge variant="secondary">{event.category}</Badge>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 md:space-x-4 ml-auto">
                      {event.rating && (
                        <div className="bg-black/60 backdrop-blur-md rounded-lg md:rounded-xl px-2 md:px-4 py-1 md:py-2 border border-white/10">
                          <Rating rating={event.rating} reviewCount={event.reviewCount} />
                        </div>
                      )}

                      <LikeButton
                        isLiked={likedEvents.has(event.id)}
                        onToggle={() => handleLikeToggle(event.id)}
                        size="lg"
                      />
                    </div>
                  </div>

                  <div className="max-w-2xl flex-shrink-0 h-32 md:h-40 flex flex-col justify-end">
                    {event.category && (
                      <div className="hidden md:block mb-4">
                        <Badge variant="secondary">{event.category}</Badge>
                      </div>
                    )}

                    <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-8 leading-tight">
                      {event.title}
                    </h1>

                    <div className="flex items-center">
                      <Button variant="primary" size="lg">
                        {event.ctaText || 'Bilet Al'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 md:-top-10 -left-5 md:-left-10 w-16 md:w-32 h-16 md:h-32 bg-red-600/20 rounded-full blur-2xl md:blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-5 md:-bottom-10 -right-5 md:-right-10 w-24 md:w-48 h-24 md:h-48 bg-red-600/20 rounded-full blur-2xl md:blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      </section>
    );
  }

  return (
    <section id={sectionId} className={`relative bg-black text-white overflow-hidden pt-6 ${className}`}>
      <div className="relative">
        
        {showNavigationArrows && (
          <>
            <Button
              variant="icon"
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </Button>
            
            <Button
              variant="icon"
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </Button>
          </>
        )}

        <HorizontalScroll ref={scrollRef} gap="gap-0">
          {events.map((event, index) => (
            <div key={event.id} className="min-w-full snap-center">
              <div className="relative flex items-center justify-center px-4 md:px-8 pt-4 pb-0">
                <div className="relative w-full max-w-7xl mx-auto">
                  
                  <div className="relative rounded-2xl md:rounded-3xl overflow-hidden group">
                    <div className="relative h-[500px] md:h-[400px] w-full bg-gradient-to-br from-[#1a1a1a] via-[#1a1a1a] to-[#1a1a1a] rounded-2xl md:rounded-3xl overflow-hidden">
                      
                      <div 
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${event.image})` }}
                      ></div>

                      <div className="relative h-full flex flex-col justify-between p-4 md:p-8 lg:p-12">
                        
                        <div className="flex justify-between items-start flex-shrink-0">
                          {event.category && (
                            <div className="md:hidden">
                              <Badge variant="secondary">{event.category}</Badge>
                            </div>
                          )}

                          <div className="flex items-center space-x-2 md:space-x-4 ml-auto">
                            {event.rating && (
                              <div className="bg-black/60 backdrop-blur-md rounded-lg md:rounded-xl px-2 md:px-4 py-1 md:py-2 border border-white/10">
                                <Rating rating={event.rating} reviewCount={event.reviewCount} />
                              </div>
                            )}

                            <LikeButton
                              isLiked={likedEvents.has(event.id)}
                              onToggle={() => handleLikeToggle(event.id)}
                              size="lg"
                            />
                          </div>
                        </div>

                        <div className="max-w-2xl flex-shrink-0 h-32 md:h-40 flex flex-col justify-end">
                          {event.category && (
                            <div className="hidden md:block mb-4">
                              <Badge variant="secondary">{event.category}</Badge>
                            </div>
                          )}

                          <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-8 leading-tight">
                            {event.title}
                          </h1>

                          <div className="flex items-center">
                            <Button variant="primary" size="lg">
                              {event.ctaText || 'Bilet Al'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -top-5 md:-top-10 -left-5 md:-left-10 w-16 md:w-32 h-16 md:h-32 bg-red-600/20 rounded-full blur-2xl md:blur-3xl animate-pulse"></div>
                  <div className="absolute -bottom-5 md:-bottom-10 -right-5 md:-right-10 w-24 md:w-48 h-24 md:h-48 bg-red-600/20 rounded-full blur-2xl md:blur-3xl animate-pulse delay-1000"></div>
                </div>
              </div>
            </div>
          ))}
        </HorizontalScroll>

        {showDotIndicators && events.length > 1 && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <DotIndicators
              total={events.length}
              current={currentIndex}
              onDotClick={scrollToIndex}
              className="flex"
            />
          </div>
        )}

        {showSlideCounter && events.length > 1 && (
          <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20">
            <div className="bg-black/60 backdrop-blur-md rounded-lg px-3 py-1 border border-white/10">
              <span className="text-white text-sm font-medium">
                {currentIndex + 1} / {events.length}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
    </section>
  );
};