// MediaUploadBlock.jsx
import React, { useRef } from 'react';
import { Camera, Upload, FileImage, Video, Trash2 } from 'lucide-react';

const MediaUploadBlock = ({
  title,
  description,
  type = 'image',
  media,
  onUpload,
  onRemove,
  multiple = false,
  preview = true,
  compact = false,
  progress = 0
}) => {
  const inputRef = useRef(null);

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
    <div className="space-y-3">
      <label className="block text-sm font-medium text-[#133E87]">{title}</label>
      
      <div className="relative">
        <input
          type="file"
          ref={inputRef}
          className="hidden"
          accept={accept[type]}
          onChange={onUpload}
          multiple={multiple}
        />

        {(!media || (Array.isArray(media) && media.length === 0)) && (
          <div 
            onClick={handleMediaClick}
            className={`
              relative border-2 border-dashed border-[#608BC1]/40 rounded-xl
              ${compact ? 'h-32' : 'h-48'}
              bg-[#F3F3E0] hover:bg-[#608BC1]/5 hover:border-[#133E87]
              transition-all duration-300 cursor-pointer
              flex flex-col items-center justify-center
              group
            `}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-xl bg-[#608BC1]/10 group-hover:bg-[#133E87]/10 transition-colors duration-300">
                <Upload className="w-6 h-6 text-[#608BC1] group-hover:text-[#133E87] transition-colors duration-300" />
              </div>
              <div className="text-center px-4">
                <p className="text-[#133E87] text-sm font-medium">{description}</p>
                <p className="text-[#608BC1]/70 text-xs mt-1">PNG, JPG veya GIF formatında</p>
              </div>
            </div>
            
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-[#133E87] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1">
                <Upload className="w-3 h-3" />
                Yükle
              </div>
            </div>
          </div>
        )}

        {preview && media && (
          <div className="relative">
            {Array.isArray(media) ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {media.map((item) => (
                  <div
                    key={item.id}
                    className="relative group aspect-square rounded-xl overflow-hidden border-2 border-[#608BC1]/30 hover:border-[#133E87] transition-all duration-300"
                  >
                    {item.type === 'image' ? (
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <video src={item.url} className="w-full h-full object-cover" />
                    )}
                    
                    <div className="absolute inset-0 bg-[#133E87]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <button
                        onClick={(e) => handleRemoveClick(e, item.id)}
                        className="bg-[#133E87] hover:bg-[#608BC1] text-white p-2 rounded-xl transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="absolute bottom-2 left-2">
                      <div className="bg-[#133E87]/70 backdrop-blur-sm rounded-lg px-2 py-1">
                        {item.type === 'image' ? 
                          <FileImage className="w-3 h-3 text-white" /> : 
                          <Video className="w-3 h-3 text-white" />
                        }
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative group">
                <div className="relative rounded-xl overflow-hidden border-2 border-[#608BC1]/30 bg-[#F3F3E0]">
                  {media.type === 'image' || typeof media === 'string' ? (
                    <img
                      src={media.url || media}
                      alt="Yüklenen"
                      className={`w-full ${compact ? 'h-32' : 'h-48'} object-cover`}
                    />
                  ) : (
                    <video
                      src={media.url}
                      controls
                      className={`w-full ${compact ? 'h-32' : 'h-48'} object-cover`}
                    />
                  )}
                  
                  {/* Progress Bar */}
                  {progress > 0 && progress < 100 && (
                    <div className="absolute inset-0 bg-[#133E87]/80 flex items-center justify-center">
                      <div className="w-3/4 bg-[#F3F3E0]/30 rounded-full h-2">
                        <div 
                          className="bg-white h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-[#133E87]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <button
                      onClick={(e) => handleRemoveClick(e)}
                      className="bg-[#133E87] hover:bg-[#608BC1] text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                      Kaldır
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={handleMediaClick}
                  className="absolute top-3 right-3 bg-[#F3F3E0] hover:bg-[#133E87] hover:text-white text-[#133E87] p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 border-2 border-[#608BC1]/30"
                >
                  <Camera className="w-4 h-4" />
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