import React, { useState } from 'react';
import { Check, ArrowRight, ChevronDown, Mail, Zap, CreditCard, Award } from 'lucide-react';

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  
  const plans = [
    {
      name: 'Community',
      price: 0,
      commission: 0,
      period: 'ücretsiz',
      description: 'Üniversite toplulukları için',
      mailLimit: '10,000',
      features: [
        '10,000 ücretsiz mail',
        'Hızlı linkler',
        'Paranız anında hesabınızda',
        'Kolay kurulum',
        'Sertifika sistemi',
        'Detaylı istatistikler',
        'BiletInvite branding ile'
      ],
      buttonText: 'Ön Görüşme',
      buttonStyle: 'secondary',
      popular: false,
      freeEvents: null
    },
    {
      name: 'Grow',
      price: isAnnual ? 269 * 10 : 269,
      commission: 9,
      period: isAnnual ? 'yıllık' : 'aylık',
      description: 'Büyüyen organizasyonlar için',
      mailLimit: '20,000',
      features: [
        'İlk 10 etkinlik ücretsiz',
        '20,000 mail / ay',
        'Paranız anında hesabınızda',
        'Detaylı istatistikler',
        'Özel tasarım şablonları',
        'E-posta desteği',
        'Branding kaldırma'
      ],
      buttonText: 'Ön Görüşme',
      buttonStyle: 'primary',
      popular: true,
      freeEvents: 10
    },
    {
      name: 'Loyal',
      price: isAnnual ? 229 * 10 : 229,
      commission: 4,
      period: isAnnual ? 'yıllık' : 'aylık',
      description: 'Sadık müşteriler için özel',
      mailLimit: '20,000',
      features: [
        'İlk 10 etkinlik ücretsiz',
        '20,000 mail / ay',
        'Düşük komisyon oranı (%4)',
        'Sertifika sistemi',
        'Öncelikli destek',
        'API erişimi',
        'Gelişmiş analitikler'
      ],
      buttonText: 'Ön Görüşme',
      buttonStyle: 'primary',
      popular: false,
      freeEvents: 10,
      isLoyalty: true
    },
    {
      name: 'Enterprise',
      price: 'Özel',
      commission: 'Özel',
      period: 'fiyatlandırma',
      description: 'Büyük ölçekli organizasyonlar',
      mailLimit: 'Sınırsız',
      features: [
        'İlk 10 etkinlik ücretsiz',
        'Sınırsız mail gönderimi',
        'Özel komisyon oranları',
        'Dedicated hesap yöneticisi',
        'Özel entegrasyonlar',
        'SLA garantisi',
        '7/24 telefon desteği'
      ],
      buttonText: 'Ön Görüşme',
      buttonStyle: 'secondary',
      popular: false,
      hasDropdown: false,
      freeEvents: 10
    }
  ];

  return (
    <section className="relative bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight">
            Planlar ve Fiyatlandırma
          </h2>
          <p className="text-gray-400 text-xl mb-8 max-w-2xl mx-auto">
            Etkinlik yolculuğunuz için mükemmel planı seçin
          </p>
          
          {/* BiletInvite model availability update */}
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/30 rounded-full px-6 py-3 text-red-400 hover:bg-red-600/20 transition-all duration-200 cursor-pointer group">
            <span className="text-sm font-medium">BiletInvite platformu kullanılabilirlik güncellemesi</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center mb-16">
          <div className="flex items-center bg-[#1a1a1a] border border-gray-600 rounded-lg p-1">
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                !isAnnual 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Aylık
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 relative ${
                isAnnual 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yıllık
              {isAnnual && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white px-2 py-1 rounded-full">
                  2 Ay Bedava
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`relative bg-[#1a1a1a] border rounded-xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular 
                  ? 'border-red-600 shadow-2xl shadow-red-600/20' 
                  : plan.isLoyalty
                  ? 'border-red-600 shadow-xl shadow-red-600/20'
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                    En Popüler
                  </span>
                </div>
              )}

              {/* Loyalty Badge */}
              {plan.isLoyalty && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                    En Avantajlı
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                
                {/* Price & Commission */}
                <div className="space-y-2">
                  {plan.name === 'Enterprise' ? (
                    <div className="text-2xl font-bold text-white">
                      Özel Fiyatlandırma
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-bold text-white">
                          %{plan.commission}
                        </span>
                        <span className="text-gray-400">komisyon</span>
                      </div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold text-white">
                          {plan.price === 0 ? '₺0' : `₺${plan.price}`}
                        </span>
                        <span className="text-gray-400 text-sm">
                          {plan.period}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Mail Limit Highlight */}
                <div className="mt-4 flex items-center space-x-2 text-red-400">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm font-medium">{plan.mailLimit} mail</span>
                </div>

                {/* Free Events Highlight */}
                {plan.freeEvents && (
                  <div className="mt-2 flex items-center space-x-2 text-green-400">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">İlk {plan.freeEvents} etkinlik ücretsiz</span>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      plan.popular ? 'text-red-600' : 
                      plan.isLoyalty ? 'text-red-600' : 'text-red-600'
                    }`} />
                    <span className="text-sm text-gray-400">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                plan.buttonStyle === 'primary'
                  ? plan.isLoyalty 
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-600/25 hover:scale-105'
                    : 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-600/25 hover:scale-105'
                  : 'bg-[#2a2a2a] hover:bg-[#3a3a3a] text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500'
              }`}>
                <span>{plan.buttonText}</span>
                {plan.hasDropdown && (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">
            Hangi plan size uygun? Seçiminizi yapmakta zorlanıyorsanız bizimle iletişime geçin.
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/25">
            Uzman Desteği Alın
          </button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      
      {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">

        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(239, 68, 68, 0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </section>
  );
};

export default PricingSection;