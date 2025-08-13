import React from 'react';
import { FaTrash, FaUpload } from 'react-icons/fa';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../../firebase'; // ✅ Storage import
import { v4 as uuidv4 } from 'uuid';

const SeatingImageUploader = ({ seatingImage, setSeatingImage, updateFormData, setErrorMessage }) => {
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Lütfen geçerli bir görsel dosyası yükleyin.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Görsel dosyası 5MB’dan küçük olmalıdır.');
      return;
    }

    try {
      const storageRef = ref(storage, `seatingImages/${uuidv4()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const downloadUrl = await getDownloadURL(storageRef);

      setSeatingImage(downloadUrl);
      updateFormData({ seatingImage: downloadUrl });
      setErrorMessage('');
    } catch (error) {
      console.error('❌ Görsel yükleme hatası:', error);
      setErrorMessage('Görsel yükleme sırasında hata oluştu.');
    }
  };

  return (
    <div className="mb-6">
      <label className="block font-poppins font-medium text-base mb-3 text-white">
        Oturma Düzeni Görseli (Opsiyonel)
      </label>
      <div className="flex flex-col items-center justify-center border-2 border-dashed border-[#333333] rounded-lg p-6 bg-[#222222] transition-colors duration-300 hover:border-red-600/50">
        {seatingImage ? (
          <div className="w-full relative">
            <img
              src={seatingImage}
              alt="Oturma Düzeni"
              className="max-h-64 max-w-full mx-auto object-contain rounded-md"
            />
            <button
              type="button"
              onClick={() => {
                setSeatingImage(null);
                updateFormData({ seatingImage: null });
              }}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1.5 hover:bg-red-700 transition-colors duration-300"
            >
              <FaTrash size={14} />
            </button>
          </div>
        ) : (
          <div className="w-full text-center">
            <FaUpload className="mx-auto text-3xl text-gray-400 mb-3" />
            <p className="text-gray-400 mb-2">Görseli buraya sürükleyin veya</p>
            <label className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md cursor-pointer transition-colors duration-300">
              Dosya Seç
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <p className="text-gray-500 text-sm mt-2">(Maks. 5MB - PNG, JPG)</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeatingImageUploader;
