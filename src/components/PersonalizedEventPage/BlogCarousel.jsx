import React, { useState, useRef, useEffect } from 'react';
import { Button } from "../ui/UserUi/Button"
import { Badge } from "../ui/UserUi/Badge"
import { Card } from "../ui/UserUi/Card"
import { ImageWithOverlay } from "../ui/UserUi/ImageWithOverlay"
import { NavigationArrows } from "../ui/UserUi/NavigationArrows"
import { DotIndicators } from "../ui/UserUi/DotIndicators"
import { SectionHeader } from "../ui/UserUi/SectionHeader"
import { HorizontalScroll } from "../ui/UserUi/HorizontalScroll"
import { MetaInfo } from '../ui/UserUi/MetaInfo';
import { LineClampText } from '../ui/UserUi/LineClampText';
import { Tags } from '../ui/UserUi/Tags';



import { 
  Calendar, 
  Clock, 
  User, 
  BookOpen, 
  ArrowRight
} from 'lucide-react';

// 1. Blog Carousel Component
export const BlogCarousel = ({
  title = "Sana Özel Bloglar",
  blogs = [],
  showNavigationArrows = true,
  showNavigationDots = true,
  showReadTime = true,
  showAuthor = true,
  showDate = true,
  className = "",
  sectionId = "blog-carousel",
  onBlogClick = () => {},
  onAuthorClick = () => {}
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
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
    const maxIndex = blogs.length - 3;
    const newIndex = currentIndex < maxIndex ? currentIndex + 1 : maxIndex;
    scrollToIndex(newIndex);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Yoga': 'bg-purple-600',
      'Sağlık': 'bg-green-600',
      'Meditasyon': 'bg-blue-600',
      'Beslenme': 'bg-orange-600',
      'Yaşam': 'bg-pink-600',
      'Spor': 'bg-red-600',
      'Wellness': 'bg-teal-600'
    };
    return colors[category] || 'bg-gray-600';
  };

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  if (!blogs || blogs.length === 0) return null;

  return (
    <section id={sectionId} className={`bg-black text-white py-12 px-4 md:px-8 border-t border-gray-800/50 ${className}`}>
      <div className="max-w-6xl mx-auto">
        
        <SectionHeader
          title={title}
          icon={BookOpen}
          action={
            showNavigationArrows && blogs.length > 3 ? (
              <NavigationArrows
                onPrev={handlePrev}
                onNext={handleNext}
                canGoPrev={currentIndex > 0}
                canGoNext={currentIndex < blogs.length - 3}
              />
            ) : null
          }
        />

        <div className="relative">
          <HorizontalScroll ref={scrollRef} gap="gap-6">
            {blogs.map((blog) => (
              <div key={blog.id} className="flex-shrink-0 w-80 md:w-96 snap-start">
                <Card hover className="h-full flex flex-col cursor-pointer">
                  
                  <ImageWithOverlay 
                    src={blog.featuredImage}
                    alt={blog.title}
                    aspectRatio="wide"
                    onClick={() => onBlogClick(blog)}
                  >
                    {blog.category && (
                      <div className="absolute top-4 left-4">
                        <Badge className={getCategoryColor(blog.category)}>
                          {blog.category}
                        </Badge>
                      </div>
                    )}

                    {showReadTime && blog.readTime && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-black/80 backdrop-blur-md rounded-lg px-2 py-1 flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-white" />
                          <span className="text-white text-xs font-medium">
                            {blog.readTime}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </ImageWithOverlay>

                  <div className="p-6 flex-1 flex flex-col">
                    
                    <MetaInfo 
                      items={[
                        ...(showAuthor && blog.author ? [{
                          icon: blog.author.avatar ? null : User,
                          avatar: blog.author.avatar,
                          text: blog.author.name,
                          onClick: () => onAuthorClick(blog.author)
                        }] : []),
                        ...(showDate && blog.publishedAt ? [{
                          icon: Calendar,
                          text: formatDate(blog.publishedAt)
                        }] : [])
                      ]}
                      className="mb-3"
                    />

                    <h3 
                      className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors leading-tight line-clamp-2 cursor-pointer"
                      onClick={() => onBlogClick(blog)}
                    >
                      {blog.title}
                    </h3>

                    {blog.excerpt && (
                      <LineClampText 
                        text={blog.excerpt}
                        maxLength={120}
                        lines={2}
                        className="text-gray-300 text-sm mb-4 flex-1"
                      />
                    )}

                    {blog.tags && blog.tags.length > 0 && (
                      <Tags tags={blog.tags} className="mb-4" />
                    )}

                    <Button
                      variant="ghost"
                      className="self-start flex items-center space-x-2 group/btn"
                      onClick={() => onBlogClick(blog)}
                    >
                      <span>Devamını Oku</span>
                      <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </HorizontalScroll>
        </div>

        {showNavigationDots && blogs.length > 3 && (
          <DotIndicators
            total={Math.max(1, blogs.length - 2)}
            current={currentIndex}
            onDotClick={scrollToIndex}
          />
        )}
      </div>
    </section>
  );
};