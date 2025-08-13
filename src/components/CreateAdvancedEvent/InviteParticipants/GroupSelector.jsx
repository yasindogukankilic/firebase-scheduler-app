// src/components/form/GroupSelector.jsx
import React from 'react';
import { FaUsers, FaHistory } from 'react-icons/fa';
import SelectableGroupPanel from '../../ui/SelectableGroupPanel';
import GroupCheckboxList from '../../ui/GroupCheckboxList';

const iconMap = {
  users: <FaUsers />,
  history: <FaHistory />
};

const GroupSelector = ({ title, icon = 'users', groups = [], selected = [], setSelected }) => {
  const toggleGroup = (groupId) => {
    setSelected(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  return (
    <SelectableGroupPanel title={title} icon={iconMap[icon]}>
      <GroupCheckboxList groups={groups} selected={selected} onToggle={toggleGroup} />
    </SelectableGroupPanel>
  );
};

export default GroupSelector;
