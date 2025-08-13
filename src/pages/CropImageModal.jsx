import React, { useRef, useState, useEffect } from 'react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../utils/cropImageHelper';
import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";
import { v4 as uuidv4 } from "uuid";
import { storage } from "../firebase"; // kendi firebase.js dosyandan alınmalı


const CropImageModal = ({ imageSrc, aspectRatio, onClose, onSave }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

const handleSave = async () => {
  const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);

  try {
    const storageRef = ref(storage, `emailImages/${uuidv4()}.png`);
    await uploadString(storageRef, croppedImage, 'data_url');
    const downloadURL = await getDownloadURL(storageRef);

    onSave(downloadURL); // Artık base64 değil, gerçek URL gönderiyoruz
  } catch (error) {
    console.error("🔥 Görsel kaydetme hatası:", error);
  }
};


  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center"
    >
      <div className="bg-white rounded-md shadow-lg w-full max-w-3xl p-6 relative">
        <h2 className="text-lg font-semibold mb-4">📷 Görseli Kırp</h2>
        <div className="relative w-full h-[400px] bg-gray-200">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspectRatio}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            showGrid={false}
            cropShape="rect"
            objectFit="contain"
            restrictPosition={false}
            style={{
              cropAreaStyle: {
                border: '2px dashed #333',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
              },
            }}
          />
        </div>

        <div className="flex justify-between items-center mt-4">
          <label className="flex items-center gap-2">
            Yakınlaştır
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-48"
            />
          </label>

          <div className="space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Vazgeç
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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
