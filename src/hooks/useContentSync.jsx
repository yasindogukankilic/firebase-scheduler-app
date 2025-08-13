// hooks/useContentSync.js
import { useEffect, useCallback } from 'react';

export const useContentSync = (containerRef, blocks, updateBlocks) => {
  const syncContentEditables = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const updatedBlocks = blocks.map((block) => {
      const blockElement = container.querySelector(`[data-id="${block.id}"]`);
      if (!blockElement) return block;

      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = block.html;

      const originalEditables = tempDiv.querySelectorAll('[contenteditable="true"]');
      const liveEditables = blockElement.querySelectorAll('[contenteditable="true"]');

      let changed = false;

      originalEditables.forEach((orig, i) => {
        const live = liveEditables[i];
        if (live && orig.innerHTML !== live.innerHTML) {
          orig.innerHTML = live.innerHTML;
          changed = true;
        }
      });

      return changed ? { ...block, html: tempDiv.innerHTML } : block;
    });

    // Sadece değişiklik varsa güncelle
    const hasChanges = updatedBlocks.some((block, index) => 
      block.html !== blocks[index].html
    );

    if (hasChanges) {
      updateBlocks(updatedBlocks);
    }
  }, [containerRef, blocks, updateBlocks]);

  // Event listeners ekle
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Debounced sync (500ms sonra çalışır)
    let timeoutId;
    const debouncedSync = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(syncContentEditables, 500);
    };

    // Event handlers
    const handleInput = debouncedSync;
    const handleBlur = syncContentEditables; // Blur'da hemen sync et

    container.addEventListener('input', handleInput, true);
    container.addEventListener('blur', handleBlur, true);

    return () => {
      container.removeEventListener('input', handleInput, true);
      container.removeEventListener('blur', handleBlur, true);
      clearTimeout(timeoutId);
    };
  }, [syncContentEditables]);

  return { syncContentEditables };
};