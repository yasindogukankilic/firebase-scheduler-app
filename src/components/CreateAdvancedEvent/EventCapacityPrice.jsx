import React from 'react';

const EventCapacityPrice = ({
  capacity,
  onCapacityChange,
  capacityError,
  onCapacityBlur,
  price,
  onPriceChange,
  priceError,
  onPriceBlur
}) => {
  return (
    <div className="flex gap-4 flex-wrap md:flex-row flex-col">
      <div className="mb-0 flex-1 min-w-[160px]">
        <label htmlFor="capacity" className="block font-poppins font-medium text-base mb-1.5 text-white flex items-center">
          Kontenjan <span className="text-red-600 ml-1">*</span>
        </label>
        <input
          type="text"
          id="capacity"
          value={capacity}
          onChange={onCapacityChange}
          onBlur={onCapacityBlur}
          placeholder="Kişi sayısı giriniz"
          className={`w-full py-2.5 px-3.5 bg-[#1A1A1A] border border-[#333333] rounded-md text-white font-poppins text-base transition-all duration-300 focus:border-red-600 focus:outline-none focus:shadow-[0_0_0_2px_rgba(255,0,0,0.2)] placeholder-[#666666] ${capacityError ? 'border-red-600' : ''}`}
        />
        {capacityError && <div className="text-red-600 text-sm mt-1 font-normal">{capacityError}</div>}
      </div>

      <div className="mb-0 flex-1 min-w-[160px]">
        <label htmlFor="price" className="block font-poppins font-medium text-base mb-1.5 text-white flex items-center">
          Bilet Fiyatı (₺) <span className="text-red-600 ml-1">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            id="price"
            value={price}
            onChange={onPriceChange}
            onBlur={onPriceBlur}
            placeholder="0.00"
            className={`w-full py-2.5 px-3.5 bg-[#1A1A1A] border border-[#333333] rounded-md text-white font-poppins text-base transition-all duration-300 focus:border-red-600 focus:outline-none focus:shadow-[0_0_0_2px_rgba(255,0,0,0.2)] placeholder-[#666666] ${priceError ? 'border-red-600' : ''}`}
          />
          <span className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 font-medium">₺</span>
        </div>
        {priceError && <div className="text-red-600 text-sm mt-1 font-normal">{priceError}</div>}
      </div>
    </div>
  );
};

export default EventCapacityPrice;
