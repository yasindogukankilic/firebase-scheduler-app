// src/components/EmailBlock.jsx
import React, { useRef, useEffect } from 'react';
import { Copy, Trash2, ChevronUp, ChevronDown, Undo2, Redo2 } from 'lucide-react';

const EmailBlock = ({
  block,
  index,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  // Undo/Redo
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  // Resim kırpma
  onImageClick,
}) => {
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    // Delegasyon: img.editable-img tıklamalarını yakala
    const handleClick = (e) => {
      const img = e.target.closest('img.editable-img');
      if (!img || !el.contains(img)) return;
      const aspectRatio = parseFloat(img.getAttribute('data-aspect-ratio')) || 1;
      onImageClick?.(img, aspectRatio);
    };

    el.addEventListener('click', handleClick);
    // Hover’da el imlecini göstermek için:
    el.querySelectorAll('img.editable-img').forEach((img) => {
      img.style.cursor = 'pointer';
    });

    return () => {
      el.removeEventListener('click', handleClick);
    };
  }, [block.html, onImageClick]);

  return (
    <div className="relative group">
      {/* Email içeriği */}
      <div
        ref={contentRef}
        className="bg-white min-h-[80px] p-4 transition-all duration-200"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />

      {/* Hover overlay - sadece hover'da görünür */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
        {/* Subtle border efekti */}
        <div className="absolute inset-0 border-2 border-red-600/30 bg-red-600/5 pointer-events-none"></div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex gap-2 pointer-events-auto">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-2 bg-black/90 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg ${
              canUndo ? 'hover:bg-green-600' : 'opacity-50 cursor-not-allowed'
            }`}
            title={`Geri Al ${canUndo ? '' : '(kullanılamaz)'}`}
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-2 bg-black/90 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg ${
              canRedo ? 'hover:bg-green-600' : 'opacity-50 cursor-not-allowed'
            }`}
            title={`İleri Al ${canRedo ? '' : '(kullanılamaz)'}`}
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDuplicate(index)}
            className="p-2 bg-black/90 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg"
            title="Kopyala"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(block.id)}
            className="p-2 bg-black/90 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg"
            title="Sil"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {canMoveUp && (
            <button
              onClick={() => onMoveUp(index)}
              className="p-2 bg-black/90 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg"
              title="Yukarı Taşı"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}

          {canMoveDown && (
            <button
              onClick={() => onMoveDown(index)}
              className="p-2 bg-black/90 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200 backdrop-blur-sm shadow-lg"
              title="Aşağı Taşı"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailBlock;
