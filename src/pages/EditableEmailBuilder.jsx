import { useEffect, useRef, useState, useCallback } from 'react';
import { doc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useOrganization } from '../contexts/OrganizationContext';

import { 
  Copy, 
  Trash2, 
  ChevronUp, 
  ChevronDown, 
  Undo2, 
  Redo2,
  X,
  Save,
  Image,
  MousePointer2
} from 'lucide-react';

import { useImageEditor } from '../hooks/useImageEditor';
import { useUndoRedo }    from '../hooks/useUndoRedo';
import { useContentSync } from '../hooks/useContentSync';

import {
  compileTemplate,
  getTemplateMeta,
} from '../emailTemplates/templateLoader';

import {
  buildPlaceholderMapFirebase,
} from '../utils/placeholderMaps';

import { generateId } from '../utils/cropUtils';
import { getCroppedImg } from '../utils/cropUtils';

// EmailBlock Component - Updated Design
const EmailBlock = ({
  block,
  index,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onImageClick,
}) => {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current) return;
    wrapperRef.current.innerHTML = block.html;

    const imgs = wrapperRef.current.querySelectorAll('img.editable-img');
    imgs.forEach(img => {
      img.style.cursor = 'pointer';
      img.onclick = () => {
        const aspectRatio = parseFloat(img.getAttribute('data-aspect-ratio')) || 1;
        onImageClick(img, aspectRatio);
      };
    });
  }, [block.html, onImageClick]);

  return (
    <div className="relative group">
      {/* Email content */}
      <div
        className="bg-white min-h-[80px] p-4 transition-all duration-200 border-2 border-transparent group-hover:border-[#608BC1]/30 rounded-xl"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
        <div className="absolute inset-0 bg-[#133E87]/5 pointer-events-none rounded-xl"></div>
        
        {/* Action buttons container */}
        <div className="absolute top-3 right-3 flex gap-2 pointer-events-auto">
          {/* Undo */}
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 text-[#133E87] rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm ${
              canUndo 
                ? 'hover:border-[#133E87] hover:bg-[#133E87] hover:text-white' 
                : 'opacity-50 cursor-not-allowed'
            }`}
            title={`Geri Al ${canUndo ? '' : '(kullanılamaz)'}`}
          >
            <Undo2 className="w-4 h-4" />
          </button>

          {/* Redo */}
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 text-[#133E87] rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm ${
              canRedo 
                ? 'hover:border-[#133E87] hover:bg-[#133E87] hover:text-white' 
                : 'opacity-50 cursor-not-allowed'
            }`}
            title={`İleri Al ${canRedo ? '' : '(kullanılamaz)'}`}
          >
            <Redo2 className="w-4 h-4" />
          </button>

          {/* Duplicate */}
          <button
            onClick={() => onDuplicate(index)}
            className="p-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 text-[#133E87] rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm hover:border-[#133E87] hover:bg-[#133E87] hover:text-white"
            title="Kopyala"
          >
            <Copy className="w-4 h-4" />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(block.id)}
            className="p-2 bg-[#F3F3E0] border-2 border-red-300 text-red-600 rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm hover:border-red-600 hover:bg-red-600 hover:text-white"
            title="Sil"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* Move Up */}
          {canMoveUp && (
            <button
              onClick={() => onMoveUp(index)}
              className="p-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 text-[#133E87] rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm hover:border-[#133E87] hover:bg-[#133E87] hover:text-white"
              title="Yukarı Taşı"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}

          {/* Move Down */}
          {canMoveDown && (
            <button
              onClick={() => onMoveDown(index)}
              className="p-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 text-[#133E87] rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm hover:border-[#133E87] hover:bg-[#133E87] hover:text-white"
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

// CropImageModal Component - Updated Design
const CropImageModal = ({ imageSrc, aspectRatio, onClose, onSave }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 200, height: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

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

  const handleSave = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, crop, imageSize);
      onSave(croppedImage);
    } catch (error) {
      console.error('Crop işlemi başarısız:', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#133E87]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F3F3E0] rounded-2xl shadow-2xl w-full max-w-4xl border-2 border-[#608BC1]/30 animate-[scaleIn_0.3s_ease-in-out]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-[#608BC1]/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#133E87]/10 rounded-xl flex items-center justify-center">
              <Image className="w-6 h-6 text-[#133E87]" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#133E87]">Görseli Kırp</h2>
              <p className="text-sm text-[#608BC1]">Mouse ile alanı taşıyın, tekerlek ile boyutlandırın</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-xl text-[#608BC1] hover:text-[#133E87] hover:bg-[#608BC1]/10 transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Image cropping area */}
        <div className="p-6">
          <div className="bg-[#608BC1]/10 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 text-sm text-[#608BC1] mb-4">
              <MousePointer2 className="w-4 h-4" />
              <span>Mouse ile kırpma alanını taşıyın, mouse tekerleği ile boyutlandırın</span>
            </div>
            
            <div
              ref={containerRef}
              className="relative mx-auto bg-white rounded-xl overflow-hidden flex items-center justify-center border-2 border-[#608BC1]/20"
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
                  {/* Darken overlay */}
                  <div
                    className="absolute bg-[#133E87] bg-opacity-40 pointer-events-none"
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

                  {/* Crop frame */}
                  <div
                    className="absolute border-2 border-[#133E87] bg-[#133E87]/10 cursor-move rounded-lg"
                    style={{
                      left: imageRef.current.offsetLeft + crop.x,
                      top: imageRef.current.offsetTop + crop.y,
                      width: crop.width,
                      height: crop.height,
                    }}
                  >
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#133E87] border border-white rounded-sm"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#133E87] border border-white rounded-sm"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-[#133E87] border border-white rounded-sm"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#133E87] border border-white rounded-sm"></div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Info and controls */}
          <div className="flex justify-between items-center">
            <div className="bg-[#608BC1]/10 px-4 py-2 rounded-xl">
              <span className="text-sm text-[#133E87] font-medium">
                Kırpma boyutu: {Math.round(crop.width)} × {Math.round(crop.height)}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-6 py-3 border-2 border-[#608BC1]/30 text-[#608BC1] rounded-xl hover:border-[#608BC1] hover:bg-[#608BC1]/5 transition-all duration-200"
              >
                İptal
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] transition-all duration-200 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Kaydet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main EditableEmailBuilder Component - Updated Design
export default function EditableEmailBuilder({
  templateId,
  campaignId,
  serviceId,
  aiPatch = {},
  onSave,
}) {
  const { organizationId } = useOrganization();
  const containerRef = useRef(null);

  const [selectedTplId, setSelectedTplId] = useState(templateId);
  const [basePlaceholders, setBasePlaceholders] = useState({});
  const [aiPatchState,     setAiPatchState]     = useState(aiPatch);
  const [loading,          setLoading]          = useState(true);

  const {
    blocks,
    setBlocks,
    updateStateWithUndo,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useUndoRedo([]);

  const {
    modalImage,
    cropAspect,
    showModal,
    handleImageClick,
    handleModalClose,
    handleCropSave,
  } = useImageEditor(blocks, setBlocks);

  const { syncContentEditables } = useContentSync(
    containerRef,
    blocks,
    updateStateWithUndo
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let tid;
    const debounced = () => {
      clearTimeout(tid);
      tid = setTimeout(syncContentEditables, 500);
    };

    el.addEventListener('input', debounced, true);
    el.addEventListener('blur',  syncContentEditables, true);

    return () => {
      el.removeEventListener('input', debounced, true);
      el.removeEventListener('blur',  syncContentEditables, true);
      clearTimeout(tid);
    };
  }, [syncContentEditables]);

  const stripBraces = (v) =>
    typeof v === 'string' ? v.replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '') : v;

  const loadTemplate = useCallback(async () => {
    if (!organizationId) return;
    setLoading(true);

    const ph = await buildPlaceholderMapFirebase(organizationId, serviceId);
    setBasePlaceholders(ph);

    const cleanAi = {};
    Object.entries(aiPatchState).forEach(([k, v]) => (cleanAi[k] = stripBraces(v)));

  const newBlocks = compileTemplate(
    selectedTplId,
    { ...ph, ...cleanAi },
    { cleanup: true }              
  ).map((b) => ({ ...b, id: generateId() }));
    setBlocks(newBlocks);
    setLoading(false);
  }, [organizationId, serviceId, selectedTplId, aiPatchState, setBlocks]);

  useEffect(() => {
    loadTemplate();
  }, [loadTemplate]);

  const save = async () => {
    const htmlFinal = blocks
      .map((b) => {
        const el = containerRef.current?.querySelector(`[data-id="${b.id}"]`);
        return el ? el.outerHTML : b.html;
      })
      .join('\n');

    await updateDoc(
      doc(db, 'organizations', organizationId, 'mailCampaigns', campaignId),
      {
        finalHtml:   htmlFinal,
        templateId:  selectedTplId,
        customizedAt: Timestamp.now(),
        placeholders: { ...basePlaceholders, ...aiPatchState },
      }
    );
    onSave?.();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F3E0] flex items-center justify-center">
        <div className="bg-white border-2 border-[#608BC1]/30 rounded-2xl p-8">
          <p className="text-[#133E87] text-lg font-medium">Şablon yükleniyor…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F3E0] p-4 md:p-6">
      {/* Email Preview Container */}
      <div className="bg-white border-2 border-[#608BC1]/30 rounded-2xl mb-6 shadow-lg max-h-[70vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#133E87] border-b border-[#608BC1]/20 flex-shrink-0">
          <h2 className="text-lg font-semibold text-white">E-mail Önizleme</h2>
          <p className="text-sm text-white/80 mt-1">
            Metni düzenlemek için içerik alanlarına tıklayın
          </p>
        </div>

        {/* Email Blocks */}
        <div
          ref={containerRef}
          className="relative bg-[#608BC1]/5 flex-1 overflow-y-auto"
          onClick={(e) => {
            const tgt = e.target;
            if (tgt.tagName === 'IMG' && tgt.classList.contains('editable-img')) {
              handleImageClick(tgt);
            }
          }}
        >
          {blocks.map((block, idx) => (
            <EmailBlock
              key={block.id}
              block={block}
              index={idx}
              onDuplicate={() => {
                const clone = { ...block, id: generateId() };
                updateStateWithUndo([
                  ...blocks.slice(0, idx + 1),
                  clone,
                  ...blocks.slice(idx + 1),
                ]);
              }}
              onDelete={() =>
                updateStateWithUndo(blocks.filter((b) => b.id !== block.id))
              }
              onMoveUp={() =>
                idx > 0 && updateStateWithUndo(move(blocks, idx, idx - 1))
              }
              onMoveDown={() =>
                idx < blocks.length - 1 &&
                updateStateWithUndo(move(blocks, idx, idx + 1))
              }
              canMoveUp={idx > 0}
              canMoveDown={idx < blocks.length - 1}
              canUndo={canUndo}
              canRedo={canRedo}
              onUndo={undo}
              onRedo={redo}
              onImageClick={handleImageClick}
            />
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={save}
          className="px-8 py-4 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg border-2 border-transparent hover:border-[#133E87]"
        >
          <Save className="w-5 h-5" />
          Kaydet ve Kampanyaya Dön
        </button>
      </div>

      {/* Crop Modal */}
      {showModal && (
        <CropImageModal
          imageSrc={modalImage}
          aspectRatio={cropAspect}
          onClose={handleModalClose}
          onSave={(url) => handleCropSave(url, updateStateWithUndo)}
        />
      )}

      <style jsx>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

function move(arr, from, to) {
  const copy = [...arr];
  const [el] = copy.splice(from, 1);
  copy.splice(to, 0, el);
  return copy;
}