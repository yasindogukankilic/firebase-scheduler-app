import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import tr from 'date-fns/locale/tr';

registerLocale('tr', tr);

const EventDateTime = ({ formData, updateFormData }) => {
  const [startDate, setStartDate] = useState(
    formData?.startDate ? new Date(formData.startDate) : null
  );
  const [endDate, setEndDate] = useState(
    formData?.endDate ? new Date(formData.endDate) : null
  );

  useEffect(() => {
    if (startDate && endDate) {
      updateFormData({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      });
    }
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-white mb-1 font-medium">Başlangıç Tarihi ve Saati</label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          showTimeSelect
          timeFormat="HH:mm"
          timeIntervals={15}
          dateFormat="Pp"
          placeholderText="Başlangıç tarihi seçin"
          locale="tr"
          className="bg-[#222222] border border-[#444444] text-white px-4 py-2 rounded-md"
        />
      </div>

      <div>
        <label className="block text-white mb-1 font-medium">Bitiş Tarihi ve Saati</label>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          showTimeSelect
          timeFormat="HH:mm"
          timeIntervals={15}
          dateFormat="Pp"
          placeholderText="Bitiş tarihi seçin"
          locale="tr"
          minDate={startDate}
          className="bg-[#222222] border border-[#444444] text-white px-4 py-2 rounded-md"
        />
      </div>
    </div>
  );
};

export default EventDateTime;
