// src/components/CreateAdvancedEvent/InviteParticipants/InviteSummary.jsx
import React from 'react';
import { FaEnvelope, FaBell } from 'react-icons/fa';
import CheckboxWithLabel from '../../ui/CheckboxWithLabel';
import SummaryBox from '../../ui/SummaryBox';
import { inviteNotificationOptions } from '../../../data/mockData';

const InviteSummary = ({ total, notifyEmail, notifyApp, setNotifyEmail, setNotifyApp }) => {
  const toggles = {
    email: () => setNotifyEmail(!notifyEmail),
    app: () => setNotifyApp(!notifyApp),
  };

  return (
    <div className="flex justify-between items-center bg-[#1A1A1A] rounded-lg p-4 mb-6 flex-wrap gap-4">
      <SummaryBox value={total} label="Toplam Davetli" />
      <div className="flex gap-4 flex-wrap">
        {inviteNotificationOptions.map(({ key, label, icon }) => (
          <CheckboxWithLabel
            key={key}
            label={label}
            icon={icon}
            checked={key === 'email' ? notifyEmail : notifyApp}
            onChange={toggles[key]}
          />
        ))}
      </div>
    </div>
  );
};

export default InviteSummary;
