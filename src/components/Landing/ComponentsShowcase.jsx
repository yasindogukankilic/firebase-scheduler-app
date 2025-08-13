import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Pause, ArrowRight } from 'lucide-react';

// ========== 1. BUTTONS ==========

// Primary Button Component
const PrimaryButton = ({ 
  children, 
  onClick, 
  disabled = false, 
  size = 'md',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    sm: 'py-1.5 px-3 text-sm',
    md: 'py-2 px-4 text-base',
    lg: 'py-3 px-6 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg bg-red-600 text-white font-semibold
        hover:bg-red-700 hover:scale-105 active:scale-95
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

// Secondary Button Component
const SecondaryButton = ({ 
  children, 
  onClick, 
  disabled = false, 
  size = 'md',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    sm: 'py-1.5 px-3 text-sm',
    md: 'py-2 px-4 text-base',
    lg: 'py-3 px-6 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg border border-gray-700 bg-[#1A1A1A] text-white font-semibold
        hover:bg-[#2B2B2B] hover:scale-105 active:scale-95
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

// Link CTA Component
const LinkCTA = ({ 
  children, 
  onClick, 
  showArrow = true,
  className = '',
  ...props 
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        group flex items-center gap-2 text-red-600 font-medium
        hover:text-red-500 transition-colors duration-300
        ${className}
      `}
      {...props}
    >
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
      )}
    </button>
  );
};

// ========== 2. CARDS ==========

// Basic Card Component
const Card = ({ 
  children, 
  hover = true,
  glow = false,
  className = '',
  ...props 
}) => {
  return (
    <div
      className={`
        relative border border-white/20 bg-black/20 backdrop-blur-md rounded-lg
        ${hover ? 'hover:scale-105 transition-transform duration-300' : ''}
        ${glow ? 'hover:shadow-[0_0_15px_rgba(220,38,38,0.5)]' : ''}
        ${className}
      `}
      style={{ backgroundColor: '#1A1A1A' }}
      {...props}
    >
      {children}
    </div>
  );
};

// Animated Grid Card Component
const AnimatedGridCard = ({ 
  icon, 
  title, 
  active = false,
  onClick,
  className = '',
  ...props 
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer transition-all duration-500
        ${active ? 'scale-110 -translate-y-2' : 'scale-100'}
        ${className}
      `}
      {...props}
    >
      <div 
        className="relative backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center overflow-hidden shadow-2xl"
        style={{ backgroundColor: '#1A1A1A' }}
      >
        {/* Animated Border */}
        <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
          active 
            ? 'bg-gradient-to-br from-red-600/30 via-red-600/20 to-red-600/30 shadow-2xl shadow-red-600/25' 
            : 'bg-transparent'
        }`}></div>
        
        {/* Inner layer */}
        <div 
          className={`absolute inset-[2px] rounded-2xl transition-all duration-500 ${
            active ? 'shadow-inner shadow-red-600/20' : ''
          }`}
          style={{ backgroundColor: '#1A1A1A' }}
        ></div>
        
        {/* Floating particles */}
        <div className={`absolute inset-0 opacity-0 ${active ? 'opacity-100' : ''} transition-opacity duration-700`}>
          <div className="absolute top-4 left-4 w-1 h-1 bg-red-600 rounded-full animate-ping"></div>
          <div className="absolute top-6 right-6 w-1 h-1 bg-red-600 rounded-full animate-ping delay-300"></div>
          <div className="absolute bottom-4 left-6 w-1 h-1 bg-red-600 rounded-full animate-ping delay-500"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 space-y-3 flex flex-col items-center">
          {/* Icon */}
          <div className={`transition-all duration-500 transform ${
            active 
              ? 'scale-125 rotate-12 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]' 
              : 'scale-100 rotate-0'
          }`}>
            <div className={`text-red-600 ${
              active ? 'text-red-600 drop-shadow-[0_0_12px_rgba(220,38,38,0.8)]' : ''
            } transition-all duration-500`}>
              {icon}
            </div>
          </div>
          
          {/* Title */}
          <h3 className={`text-sm font-semibold leading-tight transition-all duration-500 ${
            active ? 'text-white scale-105 drop-shadow-lg' : 'text-gray-200'
          }`}>
            {title}
          </h3>
        </div>

        {/* Outer Glow */}
        <div className={`absolute -inset-3 rounded-2xl blur-2xl transition-all duration-700 -z-10 ${
          active ? 'bg-red-600/25 opacity-80' : 'opacity-0'
        }`}></div>
        
        {/* Gradient overlay */}
        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
          active ? 'opacity-100 bg-gradient-to-t from-red-950/20 via-transparent to-red-950/10' : 'opacity-0'
        }`}></div>
      </div>
    </div>
  );
};

// ========== 3. TYPOGRAPHY ==========

// Gradient Text Component
const GradientText = ({ 
  children, 
  size = 'xl',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl',
    '5xl': 'text-5xl',
    '6xl': 'text-6xl'
  };

  return (
    <span
      className={`
        bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent font-semibold
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

// Section Title Component
const SectionTitle = ({ 
  children, 
  subtitle,
  alignment = 'left',
  className = '',
  ...props 
}) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <div className={`space-y-3 ${alignmentClasses[alignment]} ${className}`} {...props}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
        {children}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

// ========== 4. LAYOUT ==========

// Section Container Component
const Section = ({ 
  children, 
  spacing = 'normal',
  background = 'default',
  className = '',
  ...props 
}) => {
  const spacingClasses = {
    tight: 'py-12',
    normal: 'py-20',
    loose: 'py-32'
  };

  const backgroundClasses = {
    default: '',
    red: 'bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5',
    dark: 'bg-gray-900/20'
  };

  return (
    <section
      className={`
        relative px-6 overflow-hidden
        ${spacingClasses[spacing]}
        ${backgroundClasses[background]}
        ${className}
      `}
      {...props}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
      
      {/* Background Effects */}
      {background === 'red' && (
        <>
          <div className="absolute top-20 left-20 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </>
      )}
    </section>
  );
};

// Grid Layout Component
const Grid = ({ 
  children, 
  cols = 3,
  gap = 6,
  className = '',
  ...props 
}) => {
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };

  const gapClasses = {
    2: 'gap-2',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-6',
    12: 'gap-12'
  };

  return (
    <div
      className={`
        grid ${colClasses[cols]} ${gapClasses[gap]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

// ========== 5. INTERACTIVE COMPONENTS ==========

// Auto-Rotating Grid Component
const AutoRotatingGrid = ({ items, interval = 1000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [items.length, interval]);

  return (
    <Grid cols={3}>
      {items.map((item, index) => (
        <AnimatedGridCard
          key={item.id || index}
          icon={item.icon}
          title={item.title}
          active={activeIndex === index}
        />
      ))}
    </Grid>
  );
};

// Video Player Component
const VideoPlayer = ({ 
  src, 
  poster,
  controls = true,
  autoPlay = true,
  loop = true,
  muted = true,
  className = '',
  ...props 
}) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [showControls, setShowControls] = useState(false);

  return (
    <div 
      className={`relative border border-[#30343C] rounded-lg overflow-hidden group ${className}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      {...props}
    >
      <video
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        className="w-full h-full object-cover"
      />
      
      {controls && (
        <div className={`
          absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4
          transition-opacity duration-300
          ${showControls ? 'opacity-100' : 'opacity-0'}
        `}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:text-red-600 transition-colors"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <div className="flex-1 h-1 bg-white/20 rounded-full">
              <div className="h-full bg-red-600 rounded-full w-1/3"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ========== 6. DEMO SHOWCASE ==========

const ComponentShowcase = () => {
  const gridItems = [
    { id: 1, icon: <ChevronRight className="w-6 h-6" />, title: 'Konser' },
    { id: 2, icon: <Play className="w-6 h-6" />, title: 'Atölye' },
    { id: 3, icon: <Pause className="w-6 h-6" />, title: 'Seminer' },
    { id: 4, icon: <ArrowRight className="w-6 h-6" />, title: 'Network' },
    { id: 5, icon: <ChevronRight className="w-6 h-6" />, title: 'Sanat' },
    { id: 6, icon: <Play className="w-6 h-6" />, title: 'Spor' }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Section spacing="loose" background="red">
        <SectionTitle 
          subtitle="Tüm UI bileşenlerimizi keşfedin"
          alignment="center"
        >
          Design System <GradientText>Showcase</GradientText>
        </SectionTitle>
        
        <div className="mt-16 space-y-20">
          {/* Buttons Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton size="sm">Small Primary</PrimaryButton>
              <PrimaryButton>Default Primary</PrimaryButton>
              <PrimaryButton size="lg">Large Primary</PrimaryButton>
              <SecondaryButton>Secondary</SecondaryButton>
              <LinkCTA>Link CTA</LinkCTA>
            </div>
          </div>

          {/* Cards Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Cards</h3>
            <Grid cols={3}>
              <Card hover glow className="p-6">
                <h4 className="text-lg font-semibold mb-2">Basic Card</h4>
                <p className="text-gray-300">Hover ve glow efektli temel kart bileşeni.</p>
              </Card>
              
              <Card className="p-6">
                <h4 className="text-lg font-semibold mb-2">Static Card</h4>
                <p className="text-gray-300">Efektsiz statik kart bileşeni.</p>
              </Card>

              <VideoPlayer 
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                className="aspect-video"
              />
            </Grid>
          </div>

          {/* Auto Rotating Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Auto Rotating Grid</h3>
            <AutoRotatingGrid items={gridItems} interval={1000} />
          </div>

          {/* Typography */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Typography</h3>
            <div className="space-y-3">
              <GradientText size="6xl">Hero Başlık</GradientText>
              <GradientText size="4xl">Section Başlık</GradientText>
              <GradientText size="2xl">Card Başlık</GradientText>
              <p className="text-lg text-gray-300">Normal paragraph text örneği.</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ComponentShowcase;