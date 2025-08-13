// src/components/ui/UserSearchBox.jsx
import React from 'react';
import { FaSearch } from 'react-icons/fa';

const UserSearchBox = ({
  query = '',
  setQuery,
  results = [],
  onSelect,
  placeholder = 'İsim veya e-posta ile ara',
  maxResultsHeight = '220px'
}) => {
  const filtered = results.filter(user =>
    user.name.toLowerCase().includes(query.toLowerCase()) ||
    user.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative mt-2">
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full py-3 px-4 pl-10 bg-[#222222] border border-[#333333] rounded-md text-white 
            text-[0.95rem] transition-all duration-300 focus:border-red-600 focus:outline-none 
            focus:shadow-[0_0_0_2px_rgba(255,0,0,0.2)]"
        />
      </div>

      {query && (
        <div
          className="absolute top-full left-0 right-0 bg-[#222222] border border-[#333333] rounded-b-md shadow-md z-10 overflow-y-auto -mt-px"
          style={{ maxHeight: maxResultsHeight }}
        >
          {filtered.map(user => (
            <div
              key={user.id}
              className="flex items-center p-3 cursor-pointer hover:bg-[#333333] transition-colors"
              onClick={() => onSelect(user)}
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover mr-3"
                />
              ) : (
                <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1">
                <div className="text-white font-medium text-[0.95rem]">{user.name}</div>
                <div className="text-gray-400 text-xs">{user.email}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserSearchBox;
