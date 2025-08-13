// src/components/ui/GroupCheckboxList.jsx
import React from 'react';
import CheckboxWithLabel from './CheckboxWithLabel';

const GroupCheckboxList = ({ groups = [], selected = [], onToggle }) => (
  <div className="flex flex-col gap-3 p-4">
    {groups.map(group => (
      <div key={group.id} className="flex items-start">
        <CheckboxWithLabel
          label={`${group.name} (${group.count} kişi)`}
          checked={selected.includes(group.id)}
          onChange={() => onToggle(group.id)}
        />
      </div>
    ))}
  </div>
);

export default GroupCheckboxList;
