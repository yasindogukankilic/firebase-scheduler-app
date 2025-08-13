import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const TagChip = ({ label, onRemove }) => (
  <div className="inline-flex items-center gap-1.5 bg-black border border-gray-800 rounded-lg py-1.5 px-3 text-sm text-white hover:border-gray-700">
    <span>{label}</span>
    {onRemove && (
      <button
        onClick={onRemove}
        className="bg-transparent border-none text-gray-500 p-0.5 rounded-full hover:text-red-500 transition-colors focus:outline-none"
        aria-label="Remove tag"
      >
        <FontAwesomeIcon icon={['fas', 'times']} size="xs" />
      </button>
    )}
  </div>
);

export default TagChip;