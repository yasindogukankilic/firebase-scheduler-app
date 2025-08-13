// hooks/useUndoRedo.js
import { useState, useCallback } from 'react';

export const useUndoRedo = (initialBlocks) => {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  const updateStateWithUndo = useCallback((newBlocks) => {
    // Functional updates kullan - stale closure problemini çözer
    setUndoStack(prevUndoStack => {
      setBlocks(prevBlocks => {
        // Yeni blocks ile eskisi aynıysa güncelleme yapma
        if (JSON.stringify(prevBlocks) === JSON.stringify(newBlocks)) {
          return prevBlocks;
        }
        
        // Önceki state'i undo stack'e ekle
        return newBlocks;
      });
      
      return [...prevUndoStack, blocks];
    });
    
    // Redo stack'i temizle
    setRedoStack([]);
    
    // Yeni state'i set et
    setBlocks(newBlocks);
  }, [blocks]);

  const undo = useCallback(() => {
    setUndoStack(prevUndoStack => {
      if (prevUndoStack.length === 0) return prevUndoStack;
      
      const previous = prevUndoStack[prevUndoStack.length - 1];
      
      // Mevcut state'i redo stack'e ekle
      setRedoStack(prevRedoStack => [blocks, ...prevRedoStack]);
      
      // Önceki state'i geri yükle
      setBlocks(previous);
      
      // Undo stack'ten son elementi çıkar
      return prevUndoStack.slice(0, -1);
    });
  }, [blocks]);

  const redo = useCallback(() => {
    setRedoStack(prevRedoStack => {
      if (prevRedoStack.length === 0) return prevRedoStack;
      
      const next = prevRedoStack[0];
      
      // Mevcut state'i undo stack'e ekle
      setUndoStack(prevUndoStack => [...prevUndoStack, blocks]);
      
      // Sonraki state'i geri yükle
      setBlocks(next);
      
      // Redo stack'ten ilk elementi çıkar
      return prevRedoStack.slice(1);
    });
  }, [blocks]);

  return {
    blocks,
    setBlocks,
    updateStateWithUndo,
    undo,
    redo,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0
  };
};