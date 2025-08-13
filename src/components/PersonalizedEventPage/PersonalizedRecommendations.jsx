import React, { useState, useRef, useEffect } from 'react';
import { Button } from "../ui/UserUi/Button"
import { Badge } from "../ui/UserUi/Badge"
import { Card } from "../ui/UserUi/Card"
import { ImageWithOverlay } from "../ui/UserUi/ImageWithOverlay"
import { NavigationArrows } from "../ui/UserUi/NavigationArrows"
import { DotIndicators } from "../ui/UserUi/DotIndicators"
import { SectionHeader } from "../ui/UserUi/SectionHeader"
import { HorizontalScroll } from "../ui/UserUi/HorizontalScroll"
import { LikeButton } from '../ui/UserUi/LikeButton';
import { MetaInfo } from '../ui/UserUi/MetaInfo';
import { Rating } from '../ui/UserUi/Rating';
import { PriceDisplay } from '../ui/UserUi/PriceDisplay';

import { 
  Calendar, 
  Clock, 
  MapPin
} from 'lucide-react';
// 3. Personalized Recommendations Component
export const PersonalizedRecommendations = ({ 
  title = "Öneriler",
  events = [],
  showNavigationDots = true,
  showNavigationArrows = true,
  className = "",
  sectionId = "recommendations"
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedEvents, setLikedEvents] = useState(new Set());
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = scrollRef.current.offsetWidth / 2.5;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setCurrentIndex(newIndex);
    }
  };

  const scrollToIndex = (index) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth / 2.5;
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : 0;
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const maxIndex = events.length - 3;
    const newIndex = currentIndex < maxIndex ? currentIndex + 1 : maxIndex;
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

  const getBadgeColor = (badge) => {
    return 'bg-green-600';
  };

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  if (!events || events.length === 0) return null;

  return (
    <section id={sectionId} className={`bg-black text-white py-12 px-4 md:px-8 border-t border-gray-800/50 ${className}`}>
      <div className="max-w-6xl mx-auto">
        
        <SectionHeader
          title={title}
          action={
            showNavigationArrows && events.length > 3 ? (
              <NavigationArrows
                onPrev={handlePrev}
                onNext={handleNext}
                canGoPrev={currentIndex > 0}
                canGoNext={currentIndex < events.length - 3}
              />
            ) : null
          }
        />

        <div className="relative">
          <HorizontalScroll ref={scrollRef} gap="gap-4">
            {events.map((event) => (
              <div key={event.id} className="flex-shrink-0 w-72 md:w-80 snap-start">
                <Card hover className="h-full flex flex-col">
                  
                  <ImageWithOverlay 
                    src={event.image}
                    alt={event.title}
                    aspectRatio="video"
                  >
                    {event.badge && (
                      <div className="absolute top-3 left-3">
                        <Badge className={getBadgeColor(event.badge)}>
                          {event.badge}
                        </Badge>
                      </div>
                    )}

                    <div className="absolute top-3 right-3">
                      <LikeButton
                        isLiked={likedEvents.has(event.id)}
                        onToggle={() => handleLikeToggle(event.id)}
                      />
                    </div>

                    {event.price && (
                      <div className="absolute bottom-3 right-3">
                        <PriceDisplay 
                          price={event.price}
                          originalPrice={event.originalPrice}
                        />
                      </div>
                    )}
                  </ImageWithOverlay>

                  <div className="p-4 flex-1 flex flex-col">
                    
                    {event.category && (
                      <Badge variant="secondary" className="self-start mb-2">
                        {event.category}
                      </Badge>
                    )}

                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-400 transition-colors leading-tight line-clamp-2 h-14">
                      {event.title}
                    </h3>

                    {event.rating && (
                      <div className="mb-3">
                        <Rating 
                          rating={event.rating}
                          reviewCount={event.reviewCount}
                        />
                      </div>
                    )}

                    {event.instructor && (
                      <p className="text-gray-400 text-sm mb-3 h-5">
                        {event.instructor}
                      </p>
                    )}

                    <MetaInfo 
                      items={[
                        ...(event.location ? [{
                          icon: MapPin,
                          text: event.location
                        }] : []),
                        ...(event.date ? [{
                          icon: Calendar,
                          text: event.date
                        }] : []),
                        ...(event.time ? [{
                          icon: Clock,
                          text: event.time
                        }] : [])
                      ]}
                      size="xs"
                      className="mb-4 flex-1"
                    />

                    <Button variant="primary" className="w-full mt-auto">
                      {event.ctaText || 'Detayları İncele'}
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </HorizontalScroll>
        </div>

        {showNavigationDots && events.length > 3 && (
          <DotIndicators
            total={Math.max(1, events.length - 2)}
            current={currentIndex}
            onDotClick={scrollToIndex}
          />
        )}
      </div>
    </section>
  );
};
