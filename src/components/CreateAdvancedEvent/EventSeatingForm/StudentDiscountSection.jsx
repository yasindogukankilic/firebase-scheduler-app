import React from 'react';

const StudentDiscountSection = ({
  hasDiscount,
  toggleDiscount,
  discountType,
  setDiscountType,
  discountValue,
  setDiscountValue
}) => (
  <div className="pt-4 border-t border-[#333333]">
    <label className="flex items-center relative pl-9 cursor-pointer select-none mb-4">
      <input type="checkbox" checked={hasDiscount} onChange={toggleDiscount} className="absolute opacity-0 h-0 w-0" />
      <span className="absolute left-0 h-6 w-6 bg-[#222222] border border-[#444444] rounded hover:bg-[#333333]" />
      <span className="text-white text-lg font-medium">Öğrenci indirimi sunmak istiyorum</span>
    </label>

    {hasDiscount && (
      <div className="pl-9 flex flex-col gap-4">
        <div className="flex gap-4 flex-wrap md:flex-row flex-col">
          <div className="flex-1">
            <label className="block text-white mb-1.5">İndirim Türü</label>
            <select
              value={discountType}
              onChange={(e) => {
                setDiscountType(e.target.value);
                setDiscountValue('');
              }}
              className="w-full py-2.5 px-3.5 bg-[#222222] border border-[#333333] rounded-md text-white"
            >
              <option value="percentage">Yüzde İndirim (%)</option>
              <option value="fixed">Sabit İndirim (₺)</option>
            </select>
          </div>
          <div className="flex-1 relative">
            <label className="block text-white mb-1.5">İndirim Değeri</label>
            <input
              type="text"
              value={discountValue}
              onChange={(e) => {
                let val = e.target.value.replace(/[^0-9.]/g, '');
                if (discountType === 'percentage' && parseFloat(val) > 100) val = '100';
                setDiscountValue(val);
              }}
              placeholder={discountType === 'percentage' ? 'Örn: 25' : 'Örn: 50'}
              className="w-full py-2.5 px-3.5 bg-[#222222] border border-[#333333] rounded-md text-white"
            />
            <span className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-gray-400">
              {discountType === 'percentage' ? '%' : '₺'}
            </span>
          </div>
        </div>

        {discountValue && (
          <div className="bg-[#222222] rounded-md p-3 border-l-4 border-red-600">
            <p className="text-gray-300 text-sm">
              <span className="text-white font-medium">Örnek hesaplama:</span>{' '}
              100₺ için öğrenci {discountType === 'percentage' ? `%${discountValue}` : `${discountValue}₺`} indirimle{' '}
              {discountType === 'percentage'
                ? `${100 - parseFloat(discountValue)}₺`
                : `${Math.max(0, 100 - parseFloat(discountValue))}₺`} ödeyecek.
            </p>
          </div>
        )}
      </div>
    )}
  </div>
);

export default StudentDiscountSection;
