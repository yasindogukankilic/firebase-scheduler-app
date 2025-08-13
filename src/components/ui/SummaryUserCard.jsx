import React from 'react';
import { FaTrash } from 'react-icons/fa';

const SummaryUserCard = ({ user, onRemove }) => {
  const renderAvatar = () => {
    if (user.avatar) {
      return (
        <img
          src={user.avatar}
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover mr-3"
        />
      );
    }

    return (
      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-semibold mr-3">
        {user.name?.charAt(0).toUpperCase() || '?'}
      </div>
    );
  };

  return (
    <div className="flex items-center p-3 bg-[#222222] rounded-md">
      {renderAvatar()}
      <div className="flex-1">
        <div className="text-white font-medium text-[0.95rem]">{user.name}</div>
        {user.email && <div className="text-gray-400 text-xs">{user.email}</div>}
      </div>
      {onRemove && (
        <button
          onClick={() => onRemove(user.id)}
          className="text-gray-400 hover:text-red-600 p-2 transition-colors"
        >
          <FaTrash />
        </button>
      )}
    </div>
  );
};

export default SummaryUserCard;
