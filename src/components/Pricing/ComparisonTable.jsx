import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';

const ComparisonTable = () => {
  const plans = [
    {
      name: 'Community',
      price: '₺0/aylık',
      description: 'Üniversite toplulukları için'
    },
    {
      name: 'Grow',
      price: '₺269/aylık',
      description: 'Büyüyen organizasyonlar için'
    },
    {
      name: 'Loyal',
      price: '₺229/aylık',
      description: 'En avantajlı paket'
    },
    {
      name: 'Enterprise',
      price: 'Konuşalım',
      description: 'Büyük ölçekli organizasyonlar'
    }
  ];

  const featureGroups = [
    {
      title: 'Platform Temelleri',
      features: [
        {
          name: 'Aylık mail limiti',
          community: '10,000 mail',
          grow: '20,000 mail',
          loyal: '20,000 mail',
          enterprise: 'Sınırsız'
        },
        {
          name: 'Komisyon oranı',
          community: '%0',
          grow: '%9',
          loyal: '%4',
          enterprise: 'Özel fiyat'
        },
        {
          name: 'Ücretsiz etkinlik sayısı',
          community: '-',
          grow: '10 etkinlik',
          loyal: '10 etkinlik',
          enterprise: '10 etkinlik'
        }
      ]
    },
    {
      title: 'Temel Özellikler',
      features: [
        {
          name: 'Hızlı linkler',
          community: true,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Anında ödeme',
          community: true,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Kolay kurulum',
          community: true,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Sertifika sistemi',
          community: true,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Detaylı istatistikler',
          community: false,
          grow: true,
          loyal: true,
          enterprise: true
        }
      ]
    },
    {
      title: 'Destek & Hizmetler',
      features: [
        {
          name: 'Community desteği',
          community: true,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'E-posta desteği',
          community: false,
          grow: true,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Öncelikli destek',
          community: false,
          grow: false,
          loyal: true,
          enterprise: true
        },
        {
          name: '7/24 telefon desteği',
          community: false,
          grow: false,
          loyal: false,
          enterprise: true
        }
      ]
    },
    {
      title: 'Gelişmiş Özellikler',
      features: [
        {
          name: 'API erişimi',
          community: false,
          grow: false,
          loyal: true,
          enterprise: true
        },
        {
          name: 'Özel entegrasyonlar',
          community: false,
          grow: false,
          loyal: false,
          enterprise: true
        },
        {
          name: 'Dedicated hesap yöneticisi',
          community: false,
          grow: false,
          loyal: false,
          enterprise: true
        },
        {
          name: 'SLA garantisi',
          community: false,
          grow: false,
          loyal: false,
          enterprise: true
        }
      ]
    }
  ];

  const renderFeatureValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-500" />
      ) : (
        <X className="w-5 h-5 text-red-500" />
      );
    }
    return <span className="text-sm text-gray-300 font-medium">{value}</span>;
  };

  return (
    <section className="relative bg-black text-white px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight">
            Özellikleri{' '}
            <span className="text-red-600">Karşılaştır</span>
          </h2>
          <p className="text-gray-400 text-xl mb-8 max-w-2xl mx-auto">
            Size en uygun planı seçmek için detaylı karşılaştırma tablosu
          </p>
        </div>

        {/* Table Container */}
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-2xl overflow-hidden">
          
          {/* Desktop Table */}
          <div className="hidden lg:block">
            {/* Table Header */}
            <div className="grid grid-cols-5 border-b border-gray-700 bg-[#0f0f0f]">
              <div className="p-6">
                <h3 className="text-white font-semibold text-lg">Özellikler</h3>
              </div>
              {plans.map((plan, index) => (
                <div key={plan.name} className={`p-6 text-center ${
                  index < plans.length - 1 ? 'border-r border-gray-700' : ''
                }`}>
                  <h4 className="text-white font-bold text-lg mb-1">{plan.name}</h4>
                  <p className="text-gray-400 text-sm mb-3">{plan.description}</p>
                  <p className="text-red-600 font-semibold mb-4">{plan.price}</p>
                  <button className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105">
                    Ön Görüşme
                  </button>
                </div>
              ))}
            </div>

            {/* Feature Groups */}
            {featureGroups.map((group, groupIndex) => (
              <div key={group.title}>
                
                {/* Group Header */}
                <div className="grid grid-cols-5 bg-[#151515] border-b border-gray-700">
                  <div className="p-4 border-r border-gray-700">
                    <h5 className="text-red-600 font-semibold text-sm uppercase tracking-wider">
                      {group.title}
                    </h5>
                  </div>
                  <div className="col-span-4"></div>
                </div>

                {/* Features */}
                {group.features.map((feature, featureIndex) => (
                  <div 
                    key={feature.name}
                    className={`grid grid-cols-5 hover:bg-[#1f1f1f] transition-colors duration-200 ${
                      featureIndex < group.features.length - 1 || groupIndex < featureGroups.length - 1 
                        ? 'border-b border-gray-700' 
                        : ''
                    }`}
                  >
                    {/* Feature Name */}
                    <div className="p-4 border-r border-gray-700 flex items-center">
                      <span className="text-gray-300 text-sm font-medium">{feature.name}</span>
                    </div>

                    {/* Community */}
                    <div className="p-4 border-r border-gray-700 flex items-center justify-center">
                      {renderFeatureValue(feature.community)}
                    </div>

                    {/* Grow */}
                    <div className="p-4 border-r border-gray-700 flex items-center justify-center">
                      {renderFeatureValue(feature.grow)}
                    </div>

                    {/* Loyal */}
                    <div className="p-4 border-r border-gray-700 flex items-center justify-center">
                      {renderFeatureValue(feature.loyal)}
                    </div>

                    {/* Enterprise */}
                    <div className="p-4 flex items-center justify-center">
                      {renderFeatureValue(feature.enterprise)}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Mobile & Tablet - Horizontal Scroll */}
          <div className="lg:hidden overflow-x-auto">
            <div className="min-w-[800px]">
              
              {/* Table Header */}
              <div className="grid grid-cols-5 border-b border-gray-700 bg-[#0f0f0f]">
                <div className="p-4">
                  <h3 className="text-white font-semibold text-base">Özellikler</h3>
                </div>
                {plans.map((plan, index) => (
                  <div key={plan.name} className={`p-4 text-center ${
                    index < plans.length - 1 ? 'border-r border-gray-700' : ''
                  }`}>
                    <h4 className="text-white font-bold text-base mb-1">{plan.name}</h4>
                    <p className="text-gray-400 text-xs mb-2">{plan.description}</p>
                    <p className="text-red-600 font-semibold text-sm mb-3">{plan.price}</p>
                    <button className="w-full py-2 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded transition-all duration-200">
                      Ön Görüşme
                    </button>
                  </div>
                ))}
              </div>

              {/* Feature Groups */}
              {featureGroups.map((group, groupIndex) => (
                <div key={group.title}>
                  
                  {/* Group Header */}
                  <div className="grid grid-cols-5 bg-[#151515] border-b border-gray-700">
                    <div className="p-3 border-r border-gray-700">
                      <h5 className="text-red-600 font-semibold text-xs uppercase tracking-wider">
                        {group.title}
                      </h5>
                    </div>
                    <div className="col-span-4"></div>
                  </div>

                  {/* Features */}
                  {group.features.map((feature, featureIndex) => (
                    <div 
                      key={feature.name}
                      className={`grid grid-cols-5 ${
                        featureIndex < group.features.length - 1 || groupIndex < featureGroups.length - 1 
                          ? 'border-b border-gray-700' 
                          : ''
                      }`}
                    >
                      {/* Feature Name */}
                      <div className="p-3 border-r border-gray-700 flex items-center">
                        <span className="text-gray-300 text-xs font-medium">{feature.name}</span>
                      </div>

                      {/* Community */}
                      <div className="p-3 border-r border-gray-700 flex items-center justify-center">
                        {renderFeatureValue(feature.community)}
                      </div>

                      {/* Grow */}
                      <div className="p-3 border-r border-gray-700 flex items-center justify-center">
                        {renderFeatureValue(feature.grow)}
                      </div>

                      {/* Loyal */}
                      <div className="p-3 border-r border-gray-700 flex items-center justify-center">
                        {renderFeatureValue(feature.loyal)}
                      </div>

                      {/* Enterprise */}
                      <div className="p-3 flex items-center justify-center">
                        {renderFeatureValue(feature.enterprise)}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Scroll Hint */}
        <div className="lg:hidden text-center mt-4">
          <p className="text-gray-500 text-sm flex items-center justify-center">
            <ArrowRight className="w-4 h-4 mr-2" />
            Tabloyu sağa kaydırarak tüm planları görüntüleyebilirsiniz
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">
            Hala karar veremiyor musunuz? Uzmanlarımızla konuşarak size en uygun planı belirleyin.
          </p>
          <button className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/25">
            <span>Ücretsiz Danışmanlık Al</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(239, 68, 68, 0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </section>
  );
};

export default ComparisonTable;