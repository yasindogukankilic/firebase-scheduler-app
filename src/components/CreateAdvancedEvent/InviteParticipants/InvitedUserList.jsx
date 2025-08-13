import React, { useState } from 'react';
import SummaryUserCard from '../../ui/SummaryUserCard';
import { invitedMockUsers } from '../../../data/mockData';

const InvitedUserList = () => {
  const [users, setUsers] = useState(invitedMockUsers);

  const handleRemove = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <div className="p-4 bg-[#111111] rounded-lg mt-6">
      <h3 className="text-white text-lg font-semibold mb-4">Davet Edilen Kullanıcılar</h3>
      <div className="flex flex-col gap-3">
        {users.map(user => (
          <SummaryUserCard key={user.id} user={user} onRemove={handleRemove} />
        ))}
      </div>
    </div>
  );
};

export default InvitedUserList;
