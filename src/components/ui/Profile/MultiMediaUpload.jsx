import React, { useRef } from 'react';
import { Upload, FileImage, Video, Trash2, Camera } from 'lucide-react';

const MultiMediaUpload = ({
  title,
  description,
  media = [],
  onUpload,
  onRemove,
  type = 'image/video',
  maxItems = 5,
}) => {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleRemove = (e, id) => {
    e.stopPropagation();
    if (id) onRemove(id);
  };

  return (
    <div className="group">
      <label className="block text-sm font-medium text-gray-300 mb-3">{title}</label>

      <input
        type="file"
        ref={inputRef}
        className="hidden"
        accept={type === 'image/video' ? 'image/*,video/*' : 'image/*'}
        onChange={onUpload}
        multiple
      />

      {/* Boşsa placeholder kutusu */}
      {(!media || media.length === 0) && (
        <div
          onClick={handleClick}
          className={`
            relative border-2 border-dashed border-gray-600 rounded-xl
            h-48 bg-[#111111] hover:bg-[#181818] hover:border-gray-500
            transition-all duration-300 cursor-pointer flex flex-col items-center justify-center
            group-hover:border-red-600/60
          `}
        >
          <div className="flex flex-col items-center space-y-3">
            <div className="p-3 rounded-full bg-[#1a1a1a] group-hover:bg-red-600/10 transition-colors duration-300">
              <Upload className="w-6 h-6 text-gray-400 group-hover:text-red-600 transition-colors duration-300" />
            </div>
            <div className="text-center px-4">
              <p className="text-gray-400 text-sm font-medium">{description}</p>
              <p className="text-gray-500 text-xs mt-1">PNG, JPG, MP4 vb. medya kabul edilir</p>
            </div>
          </div>

          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1">
              <Upload className="w-3 h-3" />
              Yükle
            </div>
          </div>
        </div>
      )}

      {/* Galeri varsa önizleme grid'i */}
      {media && media.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {media.map((item, index) => (
            <div
              key={item.id || index}
              className="relative group aspect-square rounded-xl overflow-hidden border border-gray-600 hover:border-red-600/60 transition-all duration-300"
            >
              {item.type === 'image' ? (
                <img src={item.url} alt={`media-${index}`} className="w-full h-full object-cover" />
              ) : (
                <video src={item.url} className="w-full h-full object-cover" controls />
              )}

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <button
                  onClick={(e) => handleRemove(e, item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-2 left-2">
                <div className="bg-black/70 backdrop-blur-sm rounded-md px-2 py-1">
                  {item.type === 'image' ? (
                    <FileImage className="w-3 h-3 text-white" />
                  ) : (
                    <Video className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Eğer galeri 5’ten küçükse yeni yükleme kutusu */}
          {media.length < maxItems && (
            <div
              onClick={handleClick}
              className="relative border-2 border-dashed border-gray-600 rounded-xl h-full bg-[#111111] hover:bg-[#181818] hover:border-gray-500 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center group-hover:border-red-600/60"
            >
              <Camera className="w-6 h-6 text-gray-400 group-hover:text-red-600 transition-colors duration-300" />
              <p className="text-gray-400 text-xs mt-2">Yeni medya ekle</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiMediaUpload;
