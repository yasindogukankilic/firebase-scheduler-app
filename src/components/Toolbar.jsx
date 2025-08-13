import React from 'react';

const Toolbar = ({ onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="space-x-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="px-3 py-1 bg-gray-300 hover:bg-gray-400 text-sm rounded disabled:opacity-50"
        >
          Geri Al (Undo)
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="px-3 py-1 bg-gray-300 hover:bg-gray-400 text-sm rounded disabled:opacity-50"
        >
          İleri Al (Redo)
        </button>
      </div>
    </div>
  );
};

export default Toolbar;