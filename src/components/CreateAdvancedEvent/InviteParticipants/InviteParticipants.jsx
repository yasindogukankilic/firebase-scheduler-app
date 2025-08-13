import React, { useState } from 'react';
import InviteSummary from './InviteSummary';
import EmailInviteInput from '../../ui/EmailInviteInput';
import UserSearchBox from '../../ui/UserSearchBox';
import GroupSelector from './GroupSelector';
import InvitedUserList from './InvitedUserList';
import {
  followerGroups,
  customerGroups,
  userSearchResults
} from '../../../data/mockData';

const InviteParticipants = () => {
  const [email, setEmail] = useState(''); 
  const [emailError, setEmailError] = useState('');
  const [invitedUsers, setInvitedUsers] = useState([]);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedFollowerGroups, setSelectedFollowerGroups] = useState([]);
  const [selectedCustomerGroups, setSelectedCustomerGroups] = useState([]);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyApp, setNotifyApp] = useState(true);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const addUserByEmail = () => {
    if (!email || !validateEmail(email)) {
      setEmailError('Geçerli bir e-posta adresi giriniz');
      return;
    }
    if (invitedUsers.some(user => user.email === email)) {
      setEmailError('Bu kullanıcı zaten davet edildi');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: email.split('@')[0],
      email,
      type: 'email'
    };

    setInvitedUsers(prev => [...prev, newUser]);
    setEmail('');
    setEmailError('');
  };

  const addUserFromSearch = (user) => {
    if (!invitedUsers.some(u => u.id === user.id)) {
      setInvitedUsers(prev => [...prev, { ...user, type: 'user' }]);
    }
    setUserSearchQuery('');
  };

  const removeInvitedUser = (userId) => {
    setInvitedUsers(prev => prev.filter(user => user.id !== userId));
  };

  const calculateTotalInvitees = () => {
    const followerTotal = selectedFollowerGroups.reduce(
      (sum, id) => sum + (followerGroups.find(g => g.id === id)?.count || 0),
      0
    );
    const customerTotal = selectedCustomerGroups.reduce(
      (sum, id) => sum + (customerGroups.find(g => g.id === id)?.count || 0),
      0
    );
    return invitedUsers.length + followerTotal + customerTotal;
  };

  return (
    <div className="p-0 mb-0 shadow-none">
      <h2 className="font-semibold text-xl md:text-2xl mb-6 text-white border-b border-red-600 pb-2.5 inline-block">
        Davetliler
      </h2>

      <div className="flex flex-col gap-6">
        {/* Özet ve bildirim tercihleri */}
        <InviteSummary
          total={calculateTotalInvitees()}
          notifyEmail={notifyEmail}
          notifyApp={notifyApp}
          setNotifyEmail={setNotifyEmail}
          setNotifyApp={setNotifyApp}
        />

        <div className="flex flex-col gap-4">
          {/* Bireysel e-posta ile davet */}
          <EmailInviteInput
            email={email}
            setEmail={setEmail}
            emailError={emailError}
            addUserByEmail={addUserByEmail}
          />

          {/* Kullanıcı arama */}
          <UserSearchBox
            query={userSearchQuery}
            setQuery={setUserSearchQuery}
            results={userSearchResults}
            onUserSelect={addUserFromSearch}
          />

          {/* Takipçi ve müşteri grupları */}
          <GroupSelector
            title="Takipçi Grubu Seç"
            icon="users"
            groups={followerGroups}
            selected={selectedFollowerGroups}
            setSelected={setSelectedFollowerGroups}
          />
          <GroupSelector
            title="Geçmiş Müşteriler"
            icon="history"
            groups={customerGroups}
            selected={selectedCustomerGroups}
            setSelected={setSelectedCustomerGroups}
          />
        </div>

        {/* Seçilen kullanıcılar listesi */}
        <InvitedUserList invitedUsers={invitedUsers} removeUser={removeInvitedUser} />
      </div>
    </div>
  );
};

export default InviteParticipants;
