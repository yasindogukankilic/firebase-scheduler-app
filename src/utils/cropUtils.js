export const generateId = () => Math.random().toString(36).substr(2, 9);

export const getCroppedImg = (imageSrc, crop, imageSize) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const image = new Image();
    
    image.onload = () => {
      const scaleX = image.naturalWidth / imageSize.width;
      const scaleY = image.naturalHeight / imageSize.height;
      
      canvas.width = crop.width;
      canvas.height = crop.height;
      const ctx = canvas.getContext('2d');
      
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        crop.width,
        crop.height
      );
      
      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
    
    image.src = imageSrc;
  });
};
