// src/components/ui/SummaryBox.jsx
import React from 'react';

const SummaryBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-3xl font-semibold text-red-600">{value}</span>
    <span className="text-sm text-gray-400">{label}</span>
  </div>
);

export default SummaryBox;
