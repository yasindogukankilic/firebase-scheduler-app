import React from 'react';

const TestimonialSection = () => {
  return (
    <section className="relative bg-black text-white py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Quote Section - Left Side */}
          <div className="lg:col-span-2">
            {/* Opening Quote */}
            <div className="flex justify-start mb-8">
              <svg className="w-12 h-12 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            
            {/* Main Quote Text */}
            <div className="mb-8 ml-8">
              <h2 className="text-xl md:text-3xl lg:text-4xl font-light leading-tight text-gray-200">
                Etkinliklerimi, 
                {' '}
                <span className="text-red-600">geniş kitlelere duyurmamın</span>{' '}
                ve bilet satışlarımı {' '}
                <span className="text-red-600">artırmamın </span>{' '}
                bu kadar{' '}
                <span className="text-red-600">kolay</span>{' '}
                bir yolu olacağını hiç düşünmezdim.
              </h2>
            </div>
            
            {/* Closing Quote */}
            <div className="flex justify-end">
              <svg className="w-12 h-12 text-red-600 transform rotate-180" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
          </div>
          
          {/* Author Section - Right Side */}
          <div className="lg:col-span-1 flex justify-center lg:justify-end">
            <div className="flex flex-col items-center text-center">
              {/* Profile Avatar */}
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-6">
                EH
              </div>
              
              {/* Author Details */}
              <div>
                <div className="text-white font-semibold text-xl mb-2">
                  Elif Harmandalı
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-gray-400">Kurucu</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-red-600 font-medium">Elif'in Yoga Akademisi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
    </section>
  );
};

export default TestimonialSection;