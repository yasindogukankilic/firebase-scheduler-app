import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FaImage, FaVideo, FaTrash } from 'react-icons/fa';

const MediaUploadBlock = ({
  title,
  description,
  type = 'image',
  media,
  onUpload,
  onRemove,
  multiple = false,
  preview = true
}) => {
  const inputRef = useRef(null);

  const iconType = {
    image: ['fas', 'image'],
    'image/video': ['fas', 'photo-video'],
    gallery: ['fas', 'images'],
  };

  const accept = {
    image: 'image/*',
    'image/video': 'image/*,video/*',
    gallery: 'image/*,video/*',
  };

  const handleMediaClick = (e) => {
    e.stopPropagation();
    inputRef.current.click();
  };

  const handleRemoveClick = (e, id) => {
    e.stopPropagation();
    id ? onRemove(id) : onRemove();
  };

  return (
    <div className="bg-black border border-gray-800 rounded-lg p-5 shadow-md mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <button
          onClick={handleMediaClick}
          className="bg-black border border-gray-700 rounded-lg py-2 px-4 text-white flex items-center gap-2 hover:border-red-500 focus:outline-none"
        >
          <FontAwesomeIcon icon={['fas', 'upload']} className="text-gray-500" />
          <span>Medya Yükle</span>
        </button>
      </div>

      <div
        className="overflow-x-auto border border-gray-800 rounded-lg"
        onClick={handleMediaClick}
      >
        <input
          type="file"
          ref={inputRef}
          className="hidden"
          accept={accept[type]}
          onChange={onUpload}
          multiple={multiple}
        />

        {/* Empty State */}
        {(!media || (Array.isArray(media) && media.length === 0)) && (
          <div className="min-h-[150px] flex flex-col items-center justify-center py-8 px-4 text-center cursor-pointer hover:bg-gray-900/20">
            <FontAwesomeIcon icon={iconType[type]} className="text-red-600 text-4xl mb-4" />
            <p className="text-gray-400 text-base font-normal">{description}</p>
          </div>
        )}

        {/* Preview */}
        {preview && media && (
          <div className="w-full">
            {Array.isArray(media) ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-black">
                {media.map((item) => (
                  <div
                    key={item.id}
                    className="relative h-[150px] rounded-lg overflow-hidden border border-gray-800 hover:border-red-500 transition-colors"
                  >
                    {item.type === 'image' ? (
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <video src={item.url} className="w-full h-full object-cover" controls />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => handleRemoveClick(e, item.id)}
                        className="absolute top-2 right-2 bg-red-600 text-white w-[30px] h-[30px] rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700"
                      >
                        <FaTrash />
                      </button>
                      <span className="absolute bottom-2 left-2 bg-black/70 rounded px-1.5 py-1 text-white">
                        {item.type === 'image' ? <FaImage /> : <FaVideo />}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center p-6 border-gray-800">
                <div className="relative max-w-full rounded-lg overflow-hidden border border-gray-800 mb-4">
                  {media.type === 'image' || typeof media === 'string' ? (
                    <img
                      src={media.url || media}
                      alt="Yüklenen"
                      className="max-w-full max-h-[300px] object-contain"
                    />
                  ) : (
                    <video
                      src={media.url}
                      controls
                      className="max-w-full max-h-[300px] object-contain"
                    />
                  )}
                </div>
                <button
                  onClick={(e) => handleRemoveClick(e)}
                  className="bg-red-600 text-white py-2 px-4 rounded font-medium flex items-center gap-2 hover:bg-red-700"
                >
                  <FaTrash /> Kaldır
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaUploadBlock;
