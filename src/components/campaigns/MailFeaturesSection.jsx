import React, { useState, useEffect } from 'react';
import { Sparkles, Check } from 'lucide-react';

const AIEmailSection = () => {
  const [useAiContent, setUseAiContent] = useState(false);
  const [fingerTap, setFingerTap] = useState(false);

  // Parmak animasyonu loop'u
  useEffect(() => {
    const fingerLoop = () => {
      setFingerTap(true);
      setTimeout(() => {
        setUseAiContent(true);
      }, 300);
      
      setTimeout(() => {
        setFingerTap(false);
        setUseAiContent(false);
      }, 2000);
    };

    // İlk animasyon
    const initialTimer = setTimeout(() => {
      fingerLoop();
    }, 1000);

    // Loop için interval
    const intervalTimer = setInterval(() => {
      fingerLoop();
    }, 3500);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  return (
    <section className="relative bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Phone */}
          <div className="lg:order-1 flex flex-col items-center">
            <div className="relative mb-8">
              {/* Phone Frame */}
              <div className="relative w-80 h-[640px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
                {/* Phone Border Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-red-600/20 rounded-[3rem] blur-xl"></div>
                
                {/* Screen */}
                <div className="relative w-full h-full bg-black rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="absolute top-0 left-0 right-0 h-12 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6 z-20">
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                    </div>
                    <div className="text-white text-sm font-medium">14:27</div>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-3 border border-white/50 rounded-sm">
                        <div className="w-4 h-1.5 bg-white rounded-sm m-0.5"></div>
                      </div>
                    </div>
                  </div>

                  {/* Email Templates Carousel */}
                  <div className="absolute inset-0 pt-12 overflow-hidden">
                    {/* Sliding Email Templates - True infinite loop */}
                    <div 
                      className="relative h-full flex"
                      style={{
                        animation: `slideAllEmails 12s linear infinite`,
                        width: '200%' // Exactly double width
                      }}
                    >
                      {/* First set of 5 emails */}
                      {[1, 2, 3, 4, 5].map((index) => (
                        <div
                          key={`set1-${index}`}
                          className="flex-shrink-0 px-1"
                          style={{ width: 'calc(100% / 2)' }} // 10% each
                        >
                          <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-600 p-3 shadow-xl">
                            <div className="h-full flex flex-col">
                              <div className="bg-red-600/20 rounded-lg p-2 mb-2">
                                <div className="flex items-center gap-1 mb-1">
                                  <div className="w-3 h-3 bg-red-600 rounded"></div>
                                  <div className="h-1.5 bg-gray-400 rounded flex-1"></div>
                                </div>
                                <div className="h-1.5 bg-gray-500 rounded w-3/4"></div>
                              </div>
                              
                              <div className="flex-1 space-y-2">
                                <div className="h-16 bg-gradient-to-r from-red-600/30 to-red-600/10 rounded-lg flex items-center justify-center">
                                  <div className="text-center">
                                    <div className="w-6 h-6 mx-auto mb-1 bg-red-600/40 rounded"></div>
                                    <div className="text-[10px] text-gray-400">Mail {index}</div>
                                  </div>
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="h-1 bg-gray-600 rounded w-full"></div>
                                  <div className="h-1 bg-gray-600 rounded w-4/5"></div>
                                  <div className="h-1 bg-gray-600 rounded w-3/5"></div>
                                </div>
                                
                                <div className="pt-1">
                                  <div className="bg-red-600/30 rounded-lg py-1 px-2">
                                    <div className="h-1 bg-red-400 rounded w-12 mx-auto"></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* Exact duplicate set for seamless loop */}
                      {[1, 2, 3, 4, 5].map((index) => (
                        <div
                          key={`set2-${index}`}
                          className="flex-shrink-0 px-1"
                          style={{ width: 'calc(100% / 10)' }} // 10% each
                        >
                          <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-600 p-3 shadow-xl">
                            <div className="h-full flex flex-col">
                              <div className="bg-red-600/20 rounded-lg p-2 mb-2">
                                <div className="flex items-center gap-1 mb-1">
                                  <div className="w-3 h-3 bg-red-600 rounded"></div>
                                  <div className="h-1.5 bg-gray-400 rounded flex-1"></div>
                                </div>
                                <div className="h-1.5 bg-gray-500 rounded w-3/4"></div>
                              </div>
                              
                              <div className="flex-1 space-y-2">
                                <div className="h-16 bg-gradient-to-r from-red-600/30 to-red-600/10 rounded-lg flex items-center justify-center">
                                  <div className="text-center">
                                    <div className="w-6 h-6 mx-auto mb-1 bg-red-600/40 rounded"></div>
                                    <div className="text-[10px] text-gray-400">Mail {index}</div>
                                  </div>
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="h-1 bg-gray-600 rounded w-full"></div>
                                  <div className="h-1 bg-gray-600 rounded w-4/5"></div>
                                  <div className="h-1 bg-gray-600 rounded w-3/5"></div>
                                </div>
                                
                                <div className="pt-1">
                                  <div className="bg-red-600/30 rounded-lg py-1 px-2">
                                    <div className="h-1 bg-red-400 rounded w-12 mx-auto"></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone Shadow */}
              <div className="absolute inset-0 bg-black/50 rounded-[3rem] blur-2xl transform translate-y-8 -z-10"></div>
            </div>

            {/* Phone Description */}
            <div className="text-center">
              <p className="text-gray-400 text-lg">
                10larca mail şablonu arasından{' '}
                <span className="text-red-600">dilediğinizi</span>{' '}
                seçin
              </p>
            </div>
          </div>

          {/* Right Side - AI Content */}
          <div className="lg:order-2 space-y-8">

            {/* Feature Cards */}
            <div className="space-y-6 w-full max-w-md mx-auto">
              
              {/* First Card: AI Content */}
              <div className="relative">
                {/* AI Card Container */}
                <div className="bg-[#1a1a1a] border border-gray-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300">
                  {/* AI Card Title */}
                  <div className="text-center mb-6">
                    <h3 className="text-3xl md:text-4xl font-bold">
                      Yapay zeka{' '}
                      <span className="text-red-600">her şeyi</span>{' '}
                      sizin için hallettsin.
                    </h3>
                  </div>

                  {/* AI Selection Container */}
                  <div className="relative">
                    <div 
                      className={`relative rounded-xl p-6 border-2 transition-all duration-300 cursor-pointer ${
                        useAiContent 
                          ? 'border-red-500 bg-gradient-to-r from-red-500/10 to-pink-500/10 transform scale-105' 
                          : 'border-gray-600 hover:border-red-400'
                      }`}
                    >
                      {/* Background effect */}
                      <div className={`absolute inset-0 rounded-xl transition-opacity duration-300 ${
                        useAiContent ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 rounded-xl"></div>
                        <div className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                      </div>
                      
                      <div className="relative flex items-center space-x-4">
                        {/* Custom Checkbox */}
                        <div className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                          useAiContent 
                            ? 'border-red-500 bg-red-500' 
                            : 'border-gray-600 hover:border-red-400'
                        }`}>
                          {useAiContent && (
                            <Check className="w-4 h-4 text-white" />
                          )}
                        </div>
                        
                        {/* Icon and Text */}
                        <div className="flex items-center space-x-3 flex-1">
                          <div className={`p-3 rounded-lg transition-all duration-300 ${
                            useAiContent 
                              ? 'bg-red-500/20' 
                              : 'bg-gray-700'
                          }`}>
                            <Sparkles className={`w-6 h-6 transition-colors duration-300 ${
                              useAiContent ? 'text-red-400' : 'text-gray-400'
                            }`} />
                          </div>
                          
                          <div>
                            <p className={`font-medium transition-colors duration-300 ${
                              useAiContent ? 'text-white' : 'text-gray-300'
                            }`}>
                              Yapay Zeka ile Mail Oluştur
                            </p>
                            <p className="text-sm text-gray-500">
                              AI, etkinlik detaylarınıza uygun özel içerik oluşturacak
                            </p>
                          </div>
                        </div>
                        
                        {/* Right side indicator */}
                        <div className={`flex-shrink-0 transition-transform duration-300 ${
                          useAiContent ? 'scale-110' : 'scale-100'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            useAiContent ? 'bg-red-400' : 'bg-gray-600'
                          }`}></div>
                        </div>
                      </div>
                    </div>

                    {/* Finger Animation - Bottom right of AI button */}
                    <div className={`
                      absolute -bottom-8 -right-4 transition-all duration-300 z-30
                      ${fingerTap ? 'scale-110 -translate-y-1' : 'scale-100 translate-y-0'}
                    `}>
                      <div className="relative">
                        {/* Single pointing finger */}
                        <div className="w-6 h-10 bg-gradient-to-b from-amber-200 to-amber-300 rounded-t-full shadow-lg">
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-amber-100 rounded-full opacity-70"></div>
                        </div>
                        
                        {/* Tap effect */}
                        {fingerTap && (
                          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 -translate-y-2">
                            <div className="w-3 h-3 bg-red-600/30 rounded-full animate-ping"></div>
                            <div className="absolute inset-0 w-3 h-3 bg-red-600/50 rounded-full animate-ping delay-75"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Second Card: Professional Email */}
              <div className="bg-[#1a1a1a] border border-gray-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300">
                {/* Professional Email Title */}
                <div className="text-center mb-6">
                  <h3 className="text-3xl md:text-4xl font-bold">
                    Size özel{' '}
                    <span className="text-red-600">@biletinvite.com</span>{' '}
                    mail adresi.{' '}
                    <span className="text-red-600">Profesyonel</span>{' '}
                    hissedin.
                  </h3>
                </div>

                {/* Sender Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Gönderici Mail
                  </label>
                  <div className="w-full px-4 py-3 bg-[#111111] text-gray-300 rounded-lg border border-gray-700 font-medium">
                    elifinyogakademisi@biletinvite.com
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes slideAllEmails {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </section>
  );
};

export default AIEmailSection;