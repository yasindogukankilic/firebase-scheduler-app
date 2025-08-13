
// Image with overlay component
export const ImageWithOverlay = ({ 
  src, 
  alt, 
  aspectRatio = 'video', 
  children,
  className = '',
  ...props 
}) => {
  const aspectRatios = {
    video: 'aspect-video',
    square: 'aspect-square',
    wide: 'aspect-[16/10]',
    tall: 'aspect-[3/4]'
  };

  return (
    <div className={`relative ${aspectRatios[aspectRatio]} overflow-hidden ${className}`} {...props}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {children}
    </div>
  );
};