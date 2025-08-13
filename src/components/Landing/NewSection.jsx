import React, { useState, useEffect } from 'react';
import { ChevronRight, Music, Palette, Users, BookOpen, Camera, Utensils, Trophy, Plus } from 'lucide-react';

const EventPlatformSection = () => {
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 9);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const eventTypes = [
    {
      id: 'konser',
      title: 'Konser',
      icon: <Music className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'atolye',
      title: 'Atölye',
      icon: <Palette className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'seminer',
      title: 'Seminer',
      icon: <BookOpen className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'networking',
      title: 'Network',
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'sanat',
      title: 'Sanat',
      icon: <Camera className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'gastronomi',
      title: 'Gastronomi',
      icon: <Utensils className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'spor',
      title: 'Spor',
      icon: <Trophy className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'teknoloji',
      title: 'Teknoloji',
      icon: <ChevronRight className="w-6 h-6" />,
      gradient: 'from-red-600 to-red-600'
    },
    {
      id: 'more',
      title: 'Daha Fazlası',
      icon: <Plus className="w-6 h-6" />,
      gradient: 'from-gray-600 to-gray-700'
    }
  ];

  return (
    <section className="relative bg-black text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Main Headline */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Etkinliğinizi kolayca oluşturun,{' '}
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent">
                  biletlerinizi geniş kitlelere ulaştırın
                </span>
              </h2>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <p className="text-lg text-gray-300 leading-relaxed">
                Biletinvite ile etkinlik türü fark etmeksizin biletlerinizi 
                listeleyin, kampanyalarla satışınızı artırın.
              </p>
            </div>
          </div>

          {/* Right Cards Grid - 3x3 */}
          <div className="grid grid-cols-3 gap-6">
            {eventTypes.map((eventType, index) => (
              <div
                key={eventType.id}
                className={`relative group cursor-pointer transition-all duration-500 ${
                  activeCard === index ? 'scale-110 -translate-y-2' : 'scale-100'
                }`}
              >
                {/* Card Background */}
                <div className="relative backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center overflow-hidden shadow-2xl" style={{backgroundColor: '#1A1A1A'}}>
                  
                  {/* Animated Border */}
                  <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                    activeCard === index 
                      ? 'bg-gradient-to-br from-red-600/30 via-red-600/20 to-red-600/30 shadow-2xl shadow-red-600/25' 
                      : 'bg-transparent'
                  }`}></div>
                  
                  {/* Inner glow on active */}
                  <div className={`absolute inset-[2px] rounded-2xl transition-all duration-500 ${
                    activeCard === index ? 'shadow-inner shadow-red-600/20' : ''
                  }`} style={{backgroundColor: '#1A1A1A'}}></div>
                  
                  {/* Floating particles effect */}
                  <div className={`absolute inset-0 opacity-0 ${activeCard === index ? 'opacity-100' : ''} transition-opacity duration-700`}>
                    <div className="absolute top-4 left-4 w-1 h-1 bg-red-600 rounded-full animate-ping"></div>
                    <div className="absolute top-6 right-6 w-1 h-1 bg-red-600 rounded-full animate-ping delay-300"></div>
                    <div className="absolute bottom-4 left-6 w-1 h-1 bg-red-600 rounded-full animate-ping delay-500"></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="relative z-10 space-y-3 flex flex-col items-center">
                    {/* Icon */}
                    <div className={`transition-all duration-500 transform ${
                      activeCard === index 
                        ? 'scale-125 rotate-12 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]' 
                        : 'scale-100 rotate-0'
                    }`}>
                      <div className={`${
                        eventType.id === 'more' ? 'text-gray-400' : 'text-red-600'
                      } ${
                        activeCard === index 
                          ? eventType.id === 'more' 
                            ? 'text-gray-300 drop-shadow-[0_0_8px_rgba(156,163,175,0.4)]' 
                            : 'text-red-600 drop-shadow-[0_0_12px_rgba(220,38,38,0.8)]'
                          : ''
                      } transition-all duration-500`}>
                        {eventType.icon}
                      </div>
                    </div>
                    
                    {/* Title */}
                    <h3 className={`text-sm font-semibold leading-tight transition-all duration-500 ${
                      activeCard === index 
                        ? 'text-white scale-105 drop-shadow-lg' 
                        : 'text-gray-200'
                    }`}>
                      {eventType.title}
                    </h3>
                  </div>

                  {/* Outer Glow Effect */}
                  <div className={`absolute -inset-3 rounded-2xl blur-2xl transition-all duration-700 -z-10 ${
                    activeCard === index 
                      ? eventType.id === 'more'
                        ? 'bg-gray-500/20 opacity-60'
                        : 'bg-red-600/25 opacity-80'
                      : 'opacity-0'
                  }`}></div>
                  
                  {/* Subtle gradient overlay */}
                  <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
                    activeCard === index 
                      ? 'opacity-100 bg-gradient-to-t from-red-950/20 via-transparent to-red-950/10'
                      : 'opacity-0'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </section>
  );
};

export default EventPlatformSection;