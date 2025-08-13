import React, { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';

const PhoneNotificationComponent = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotification, setShowNotification] = useState(false);

  // Zamanı güncelle
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Bildirim animasyonu - Loop
  useEffect(() => {
    const notificationLoop = () => {
      setShowNotification(false);
      setTimeout(() => {
        setShowNotification(true);
      }, 500);
    };

    // İlk bildirim
    const initialTimer = setTimeout(() => {
      setShowNotification(true);
    }, 2000);

    // Loop için interval - 3 saniyede bir
    const intervalTimer = setInterval(() => {
      notificationLoop();
    }, 3000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  // Tarih formatı
  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  // Saat formatı
  const formatTime = (date) => {
    return date.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section className="relative bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Phone */}
          <div className="lg:order-1 flex justify-center lg:justify-center ml-0 lg:ml-16">
            <div className="relative">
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
                    <div className="text-white text-sm font-medium">
                      {formatTime(currentTime)}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-3 border border-white/50 rounded-sm">
                        <div className="w-4 h-1.5 bg-white rounded-sm m-0.5"></div>
                      </div>
                    </div>
                  </div>

                  {/* Lock Screen Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
                    {/* Wallpaper Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-20 left-10 w-32 h-32 bg-red-600/20 rounded-full blur-3xl animate-pulse"></div>
                      <div className="absolute bottom-40 right-10 w-24 h-24 bg-red-600/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
                    </div>
                  </div>

                  {/* Lock Screen Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center h-full pt-12">
                    {/* Date & Time */}
                    <div className="text-center mb-8">
                      <div className="text-6xl font-light text-white mb-2">
                        {formatTime(currentTime)}
                      </div>
                      <div className="text-gray-300 text-lg capitalize">
                        {formatDate(currentTime)}
                      </div>
                    </div>
                  </div>

                  {/* Mail Notification */}
                  <div className={`
                    absolute top-20 left-4 right-4 transform transition-all duration-500 z-30
                    ${showNotification ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-full opacity-0 scale-95'}
                  `}>
                    <div className="relative bg-black/80 backdrop-blur-xl border border-red-600/30 rounded-2xl p-4 shadow-2xl shadow-red-600/20">
                      {/* Notification Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-red-600/5 rounded-2xl"></div>
                      
                      <div className="relative flex items-start gap-3">
                        {/* Mail Icon */}
                        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <Mail className="w-4 h-4 text-white" />
                        </div>
                        
                        {/* Notification Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-white font-semibold text-sm truncate">
                              Elif'in Yoga Akademisi
                            </h3>
                            <span className="text-gray-400 text-xs">
                              şimdi
                            </span>
                          </div>
                          <p className="text-gray-300 text-sm mb-1">
                            Balçova yoga kampı
                          </p>
                          <p className="text-gray-400 text-xs">
                            Yeni etkinlik bildirimi var
                          </p>
                        </div>
                      </div>

                      {/* Notification Indicator */}
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone Shadow */}
              <div className="absolute inset-0 bg-black/50 rounded-[3rem] blur-2xl transform translate-y-8 -z-10"></div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="lg:order-2 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                <span className="text-red-600">Boş koltuk</span>{' '}
                kalmasın!
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                Mail entegrasyonuyla{' '}
                <span className="text-red-600 font-semibold">binlerce kullanıcıyı</span>{' '}
                etkinliğinizden haberdar edin.
                Satışlarınızı{' '}
                <span className="text-red-600">katlayın.</span>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </section>
  );
};

export default PhoneNotificationComponent;