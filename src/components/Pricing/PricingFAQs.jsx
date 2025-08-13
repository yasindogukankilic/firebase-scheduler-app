import React, { useState } from 'react';
import { ChevronDown, HelpCircle, CreditCard, Mail, Zap, Shield, Users, Calendar } from 'lucide-react';

const PricingFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqData = [
    {
      question: "Komisyon oranları nasıl hesaplanıyor?",
      answer: "Komisyon oranları sadece satılan biletlerden alınır. Community planında %0, Grow planında %9, Loyal planında %4 komisyon alıyoruz. Enterprise planında özel anlaşmalar yapılabilir. Komisyon sadece başarılı satışlardan kesiliyor, herhangi bir ön ödeme yok.",
      icon: CreditCard
    },
    {
      question: "Mail limitleri aşılırsa ne oluyor?",
      answer: "Mail limitinizi aştığınızda ek mail gönderimleriniz için uygun fiyatlandırma seçenekleri sunuyoruz. Community planında 10.000, Grow ve Loyal planlarında 20.000 mail hakkınız var. Limit aşımında size önceden bilgi vererek çözüm önerileri sunuyoruz.",
      icon: Mail
    },
    {
      question: "Ücretsiz etkinlik sayısı nasıl işliyor?",
      answer: "Grow, Loyal ve Enterprise planlarında ilk 10 etkinliğiniz tamamen ücretsiz. Bu etkinliklerde komisyon alınmaz ve tüm platform özelliklerini kullanabilirsiniz. 10 etkinlik sonrasında normal komisyon oranları devreye girer.",
      icon: Zap
    },
    {
      question: "Plan değişikliği nasıl yapılır?",
      answer: "Planınızı istediğiniz zaman değiştirebilirsiniz. Yükseltme anında aktif olur, düşürme ise mevcut fatura döneminin sonunda geçerli olur. Ödediğiniz ücretler oran bazında hesaplanarak yeni plana aktarılır.",
      icon: Users
    },
    {
      question: "Ödeme ne zaman hesabıma geçer?",
      answer: "Bilet satışlarından gelen ücretler anında hesabınıza geçer. Herhangi bir bekleme süresi yoktur. Ödeme işlemi tamamlandığı anda paranız hesabınızda görünür ve kullanılabilir duruma gelir.",
      icon: Shield
    },
    {
      question: "İptal ve iade politikası nedir?",
      answer: "Aylık planları istediğiniz zaman iptal edebilirsiniz. Yıllık planlar için ilk 30 gün içinde tam iade garantisi var. Etkinlik iptallerinde bilet ücretleri otomatik olarak iade edilir, komisyon ücretleri iade edilmez.",
      icon: Calendar
    },
    {
      question: "Sertifika sistemi nasıl çalışıyor?",
      answer: "Tüm planlarda bulunan sertifika sistemi ile katılımcılarınıza otomatik olarak katılım sertifikası verebilirsiniz. Sertifikalar kişiselleştirilebilir ve PDF formatında indirilip paylaşılabilir. Sınırsız sertifika oluşturabilirsiniz.",
      icon: HelpCircle
    },
    {
      question: "Enterprise planında ne gibi özellikler var?",
      answer: "Enterprise planında özel komisyon oranları, sınırsız mail, dedicated hesap yöneticisi, 7/24 telefon desteği, özel entegrasyonlar ve SLA garantisi bulunuyor. Büyük organizasyonlar için özel çözümler geliştirilir.",
      icon: Shield
    }
  ];

  return (
    <section className="relative bg-black text-white py-32 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight">
            Sıkça Sorulan{' '}
            <span className="text-red-600">Sorular</span>
          </h2>
          <p className="text-gray-400 text-xl mb-8 max-w-2xl mx-auto">
            Fiyatlandırma ve özellikler hakkında merak ettikleriniz
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqData.map((faq, index) => {
            const IconComponent = faq.icon;
            const isOpen = openFAQ === index;
            
            return (
              <div
                key={index}
                className={`bg-[#1a1a1a] border rounded-xl transition-all duration-300 ${
                  isOpen 
                    ? 'border-red-600 shadow-lg shadow-red-600/10' 
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <button
                  onClick={() => setOpenFAQ(isOpen ? -1 : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-[#1f1f1f] transition-colors duration-200 rounded-xl"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isOpen ? 'bg-red-600/20' : 'bg-gray-600/20'
                    }`}>
                      <IconComponent className={`w-5 h-5 ${
                        isOpen ? 'text-red-600' : 'text-gray-400'
                      }`} />
                    </div>
                    <h3 className="text-white font-semibold text-lg">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-red-600' : ''
                  }`} />
                </button>
                
                {/* Answer Content */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6 pl-20">
                    <p className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Support */}
        <div className="mt-16 text-center bg-[#1a1a1a] border border-gray-600 rounded-2xl p-8">
          <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-white font-semibold text-2xl mb-4">
            Başka sorularınız var mı?
          </h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Fiyatlandırma veya özellikler hakkında daha fazla bilgi almak için uzmanlarımızla iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/25">
              Canlı Destek
            </button>
            <button className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-gray-300 hover:text-white px-8 py-3 rounded-lg font-semibold border border-gray-600 hover:border-gray-500 transition-all duration-300">
              E-posta Gönder
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">99.9%</div>
            <p className="text-gray-400 text-sm">Sistem Uptime</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">24/7</div>
            <p className="text-gray-400 text-sm">Destek Hizmeti</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">50K+</div>
            <p className="text-gray-400 text-sm">Başarılı Etkinlik</p>
          </div>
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

export default PricingFAQ;