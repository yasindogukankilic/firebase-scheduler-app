// src/components/common/TagInput.jsx
import React, { useState } from 'react';

const TagInput = ({ tags = [], setTags }) => {
  const [input, setInput] = useState('');

  const addTag = (e) => {
    e.preventDefault();
    const value = input.trim();
    if (value && !tags.includes(value)) {
      setTags([...tags, value]);
      setInput('');
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div>
      <label htmlFor="tagInput" className="block text-white font-medium mb-1">
        Etiketler
      </label>
      <div className="flex">
        <input
          id="tagInput"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTag(e)}
          placeholder="Enter ile etiket ekleyin"
          className="flex-1 py-2.5 px-4 bg-[#222222] border border-[#333333] rounded-l-md text-white"
        />
        <button
          onClick={addTag}
          className="bg-red-600 text-white px-4 rounded-r-md hover:bg-red-700"
        >
          Ekle
        </button>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((tag) => (
            <div
              key={tag}
              className="bg-red-700 text-white rounded-full px-3 py-1 flex items-center gap-2 text-sm"
            >
              {tag}
              <button onClick={() => removeTag(tag)} className="text-white hover:text-gray-300">
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagInput;
