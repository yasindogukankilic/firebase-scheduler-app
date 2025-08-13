import React, { useState } from 'react';
import { 
  Link, 
  Share2, 
  CreditCard, 
  Zap, 
  Award, 
  BarChart3,
  Building2,
  ArrowRight
} from 'lucide-react';

const FeaturesShowcase = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      id: 1,
      icon: Link,
      title: "Hızlı Linkler",
      description: "Sosyal medya platformlarında müşterilerinizi kaçırmayın.",
      details: "Instagram, Facebook, Twitter ve LinkedIn'de paylaşabileceğiniz özel linkler oluşturun.",
      color: "from-blue-600 to-blue-700",
      accentColor: "blue-600"
    },
    {
      id: 2,
      icon: CreditCard,
      title: "Paranız Anında Hesabınızda",
      description: "Biletlerinizi satarken ücretler direkt sizin hesabınıza geçer.",
      details: "Komisyon kesintisi yok, satış yaptığınız anda para hesabınızda.",
      color: "from-green-600 to-green-700",
      accentColor: "green-600"
    },
    {
      id: 3,
      icon: Zap,
      title: "Kolay Kurulum",
      description: "BiletInvite'a ilk biletinizi oluşturmak ve pazarlamak birkaç dakikanızı alır.",
      details: "3 adımda etkinliğinizi yayına alın: Bilgileri girin, tasarımı seçin, yayınlayın.",
      color: "from-yellow-600 to-orange-600",
      accentColor: "yellow-600"
    },
    {
      id: 4,
      icon: Award,
      title: "Sertifikalar",
      description: "Değerli eğitimlerinizle kullanıcılarınızı sertifikalandırmak artık hiç sorun değil.",
      details: "Dijital imzanıza sahip sertifikalar anında kullanıcılarınıza ulaşır. PDF formatında indirilebilir.",
      color: "from-purple-600 to-purple-700",
      accentColor: "purple-600"
    },
    {
      id: 5,
      icon: BarChart3,
      title: "Detaylı İstatistikler",
      description: "Etkinliklerinizin performansını gerçek zamanlı takip edin ve analiz edin.",
      details: "Satış grafikları, katılımcı demografisi, gelir raporları ve daha fazlası. Veri odaklı kararlar alın.",
      color: "from-red-600 to-red-700",
      accentColor: "red-600"
    },
    {
      id: 6,
      icon: Building2,
      title: "Küçük İşletme Dostu",
      description: "Girişimciler ve küçük işletmeler için özel olarak tasarlanmış ekonomik çözümler.",
      details: "Düşük maliyetli paketler, kolay kullanım, 7/24 destek. Büyürken yanınızdayız.",
      color: "from-indigo-600 to-indigo-700",
      accentColor: "indigo-600"
    }
  ];

  return (
    <section className="relative bg-black text-white py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Bir platform.{' '}
            <span className="text-red-600">Sınırsız</span>{' '}
            özellikler.
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            BiletInvite ile etkinlik yönetiminin her alanında güçlü araçlara sahip olun. 
            Satıştan pazarlamaya, analizden sertifikalandırmaya kadar her şey tek platformda.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            const isHovered = hoveredCard === feature.id;
            
            return (
              <div
                key={feature.id}
                className={`
                  relative group cursor-pointer transition-all duration-500
                  ${isHovered ? 'scale-105 -translate-y-2' : 'scale-100 translate-y-0'}
                `}
                onMouseEnter={() => setHoveredCard(feature.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card Container */}
                <div className="relative bg-[#1a1a1a] border border-gray-700 rounded-2xl p-6 h-full overflow-hidden">
                  
                  {/* Animated Background */}
                  <div className={`
                    absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500
                    ${feature.color}
                  `}></div>
                  
                  {/* Animated Border */}
                  <div className={`
                    absolute inset-0 rounded-2xl transition-all duration-500
                    ${isHovered 
                      ? `border-2 border-${feature.accentColor} shadow-lg shadow-${feature.accentColor}/20` 
                      : 'border border-gray-700'
                    }
                  `}></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`
                      inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-300
                      ${isHovered 
                        ? `bg-${feature.accentColor}/20 text-${feature.accentColor}` 
                        : 'bg-gray-800 text-gray-400'
                      }
                    `}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Title */}
                    <h3 className={`
                      text-xl font-semibold mb-3 transition-colors duration-300
                      ${isHovered ? 'text-white' : 'text-gray-200'}
                    `}>
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Details (shown on hover) */}
                    <div className={`
                      transition-all duration-300 overflow-hidden
                      ${isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}
                    `}>
                      <p className="text-gray-500 text-xs leading-relaxed mb-3">
                        {feature.details}
                      </p>
                    </div>

                    {/* Arrow (shown on hover) */}
                    <div className={`
                      flex items-center text-${feature.accentColor} text-sm font-medium transition-all duration-300
                      ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}
                    `}>
                      <span>Daha fazla bilgi</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>

                  {/* Floating Particles */}
                  {isHovered && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-4 right-4 w-1 h-1 bg-red-600 rounded-full animate-ping"></div>
                      <div className="absolute top-8 right-8 w-1 h-1 bg-red-600 rounded-full animate-ping delay-300"></div>
                      <div className="absolute bottom-8 left-6 w-1 h-1 bg-red-600 rounded-full animate-ping delay-500"></div>
                    </div>
                  )}
                </div>

                {/* Glow Effect */}
                <div className={`
                  absolute inset-0 rounded-2xl blur-xl transition-opacity duration-500 -z-10
                  ${isHovered ? 'opacity-20' : 'opacity-0'}
                  bg-gradient-to-br ${feature.color}
                `}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">
            Tüm bu özellikleri ve daha fazlasını keşfetmeye hazır mısınız?
          </p>
          <button className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/25">
            <span>Ücretsiz Başlayın</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </section>
  );
};

export default FeaturesShowcase;