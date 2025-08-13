import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function CustomDatePicker({ label, selected, onChange, showTimeSelect = false }) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      {label && <label className="text-sm text-white">{label}</label>}
      <DatePicker
        selected={selected}
        onChange={onChange}
        showTimeSelect={showTimeSelect}
        dateFormat={showTimeSelect ? "Pp" : "P"}
        className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-700 focus:outline-none focus:ring focus:border-red-400"
      />
    </div>
  );
}
