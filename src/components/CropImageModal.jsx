// src/components/CropImageModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { getCroppedImg } from '../utils/cropUtils';

const CropImageModal = ({ imageSrc, aspectRatio, onClose, onSave }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 200, height: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  // ESC tuşuna basınca modal’ı kapat
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // imageSrc değiştiğinde veya aspectRatio değiştiğinde kırpma kutusunu ortala
  useEffect(() => {
    if (!imageRef.current) return;

    const updateImageSize = () => {
      const img = imageRef.current;
      const maxWidth = 600;
      const maxHeight = 400;
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;
      const scaleX = maxWidth / naturalWidth;
      const scaleY = maxHeight / naturalHeight;
      const scale = Math.min(scaleX, scaleY, 1);

      const displayWidth = naturalWidth * scale;
      const displayHeight = naturalHeight * scale;

      img.style.width = `${displayWidth}px`;
      img.style.height = `${displayHeight}px`;
      setImageSize({ width: displayWidth, height: displayHeight });

      const defaultCropWidth = Math.min(displayWidth * 0.6, 250);
      const defaultCropHeight = defaultCropWidth / aspectRatio;
      const finalWidth = Math.min(defaultCropWidth, displayWidth * 0.9);
      const finalHeight = Math.min(defaultCropHeight, displayHeight * 0.9);

      setCrop({
        x: (displayWidth - finalWidth) / 2,
        y: (displayHeight - finalHeight) / 2,
        width: finalWidth,
        height: finalHeight,
      });
    };

    if (imageRef.current.complete && imageRef.current.naturalWidth > 0) {
      updateImageSize();
    } else {
      imageRef.current.onload = updateImageSize;
    }
  }, [imageSrc, aspectRatio]);

  // Kırpma kutusunu sürükle başlat
  const handleMouseDown = (e) => {
    e.preventDefault();
    const imgRect = imageRef.current.getBoundingClientRect();
    const mouseX = e.clientX - imgRect.left;
    const mouseY = e.clientY - imgRect.top;

    if (
      mouseX >= crop.x &&
      mouseX <= crop.x + crop.width &&
      mouseY >= crop.y &&
      mouseY <= crop.y + crop.height
    ) {
      setIsDragging(true);
      setDragStart({ x: mouseX - crop.x, y: mouseY - crop.y });
    }
  };

  // Kırpma kutusunu sürüklerken pozisyonu güncelle
  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const imgRect = imageRef.current.getBoundingClientRect();
    const mouseX = e.clientX - imgRect.left - dragStart.x;
    const mouseY = e.clientY - imgRect.top - dragStart.y;
    const maxX = imageSize.width - crop.width;
    const maxY = imageSize.height - crop.height;

    setCrop(prev => ({
      ...prev,
      x: Math.max(0, Math.min(mouseX, maxX)),
      y: Math.max(0, Math.min(mouseY, maxY)),
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Mouse tekerleği ile crop boyutunu büyüt / küçült
  const handleWheel = (e) => {
    e.preventDefault();
    if (!imageRef.current) return;

    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const centerX = crop.x + crop.width / 2;
    const centerY = crop.y + crop.height / 2;
    const newWidth = Math.max(30, Math.min(crop.width * delta, imageSize.width));
    const newHeight = newWidth / aspectRatio;

    if (newHeight <= imageSize.height) {
      setCrop({
        x: Math.max(0, Math.min(centerX - newWidth / 2, imageSize.width - newWidth)),
        y: Math.max(0, Math.min(centerY - newHeight / 2, imageSize.height - newHeight)),
        width: newWidth,
        height: newHeight,
      });
    }
  };

  // “Kaydet” butonuna basıldığında kırpmayı uygula
  const handleSave = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, crop, imageSize);
      onSave(croppedImage);
    } catch (error) {
      console.error('Crop işlemi başarısız:', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">📷 Görseli Kırp</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          Mouse ile crop alanını taşıyın, mouse tekerleği ile boyutlandırın
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto mb-6 bg-gray-100 overflow-hidden flex items-center justify-center"
          style={{ width: '600px', height: '400px', maxWidth: '90vw', maxHeight: '50vh' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <img
            ref={imageRef}
            src={imageSrc}
            alt="Crop"
            className="object-contain"
            draggable={false}
            style={{ maxWidth: '100%', maxHeight: '100%', display: 'block' }}
          />

          {imageSize.width > 0 && imageRef.current && (
            <>
              {/* Karartma alanı: crop bölgesi dışında kalan kısımları kapatır */}
              <div
                className="absolute bg-black bg-opacity-50 pointer-events-none"
                style={{
                  left: imageRef.current.offsetLeft,
                  top: imageRef.current.offsetTop,
                  width: imageSize.width,
                  height: imageSize.height,
                  clipPath: `
                    polygon(
                      0 0,
                      0 100%,
                      ${crop.x}px 100%,
                      ${crop.x}px ${crop.y}px,
                      ${crop.x + crop.width}px ${crop.y}px,
                      ${crop.x + crop.width}px ${crop.y + crop.height}px,
                      ${crop.x}px ${crop.y + crop.height}px,
                      ${crop.x}px 100%,
                      100% 100%,
                      100% 0
                    )
                  `,
                }}
              />

              {/* Crop çerçevesi */}
              <div
                className="absolute border-2 border-white border-dashed cursor-move"
                style={{
                  left: imageRef.current.offsetLeft + crop.x,
                  top: imageRef.current.offsetTop + crop.y,
                  width: crop.width,
                  height: crop.height,
                }}
              >
                <div className="absolute -top-1 -left-1 w-3 h-3 bg-white border border-gray-400"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white border border-gray-400"></div>
                <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white border border-gray-400"></div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white border border-gray-400"></div>
              </div>
            </>
          )}
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Crop boyutu: {Math.round(crop.width)} × {Math.round(crop.height)}
          </div>
          <div className="space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              İptal
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Kaydet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropImageModal;
