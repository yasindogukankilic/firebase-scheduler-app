// src/components/ui/EmailInviteInput.jsx
import React from 'react';

const EmailInviteInput = ({
  email = '',
  setEmail,
  emailError = '',
  onSubmit,
  placeholder = 'E-posta adresi giriniz',
  buttonLabel = 'Ekle',
  title = 'Bireysel Kullanıcı Ekle',
  icon = '+'
}) => {
  return (
    <div className="bg-[#1A1A1A] rounded-lg overflow-hidden">
      <div className="flex items-center p-4 border-b border-[#333333]">
        <div className="flex items-center justify-center w-9 h-9 bg-red-600 rounded-full mr-4 text-white">
          {icon}
        </div>
        <h3 className="font-poppins font-medium text-lg text-white m-0">{title}</h3>
      </div>

      <div className="p-4">
        <div className="md:flex mb-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className={`flex-1 py-3 px-4 bg-[#222222] border ${
              emailError ? 'border-red-600' : 'border-[#333333]'
            } md:rounded-l-md md:rounded-r-none rounded-md md:mb-0 mb-2 text-white transition 
              focus:border-red-600 focus:outline-none focus:shadow-[0_0_0_2px_rgba(255,0,0,0.2)]`}
          />
          <button
            onClick={onSubmit}
            className="py-3 px-6 bg-red-600 text-white font-medium md:rounded-r-md md:rounded-l-none rounded-md 
              transition-colors duration-300 hover:bg-red-700"
          >
            {buttonLabel}
          </button>
        </div>
        {emailError && <div className="text-red-600 text-sm mb-3">{emailError}</div>}
      </div>
    </div>
  );
};

export default EmailInviteInput;
