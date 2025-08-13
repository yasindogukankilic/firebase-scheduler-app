import React from 'react';
import { Target, Users, Zap, Heart, Award } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: Users,
      title: "Topluluk Odaklı",
      description: "Her organizasyonun benzersiz ihtiyaçlarını anlıyor ve ona göre çözümler sunuyoruz."
    },
    {
      icon: Zap,
      title: "Hızlı & Güvenilir",
      description: "Anında ödeme sistemi ve 7/24 destek ile etkinliklerinizi kesintisiz yönetiyoruz."
    },
    {
      icon: Heart,
      title: "Kullanıcı Deneyimi",
      description: "Hem organizatörler hem katılımcılar için en sezgisel ve keyifli deneyimi yaratıyoruz."
    },
    {
      icon: Award,
      title: "Yenilikçi Çözümler",
      description: "Sertifika sistemi, detaylı analitikler ve özel entegrasyonlarla fark yaratıyoruz."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-16">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Misyonumuz
          </h1>
          <div className="text-xl md:text-2xl leading-relaxed text-gray-300 space-y-6">
            <p>
              Etkinlik organizatörleri potansiyellerinin sınırlarına ulaşamamış durumda. 
              Organizasyonlar ise daha da potansiyellerinden uzaklar. Adım adım, en karmaşık 
              senaryolarda bile çalışan ürünler sunarak{' '}
              <span className="text-red-600 font-semibold">
                herkesi sürekli daha büyük hayaller kurmaya güçlendiriyoruz
              </span>
              , en karmaşık senaryolarda bile.
            </p>
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-32 h-32 mx-auto mb-12 bg-red-600/20 rounded-3xl flex items-center justify-center">
            <div className="text-6xl font-bold text-red-600">B</div>
          </div>
          
          <div className="bg-[#1a1a1a] border border-gray-600 rounded-2xl p-8 text-left">
            <p className="text-lg md:text-xl leading-relaxed text-gray-300 mb-6">
              <span className="text-red-600 font-semibold">BiletInvite</span>, etkinlik yönetiminin geleceğini inşa etmek için 
              araştırmacılar ve mühendislerden oluşan bir ekip tarafından geliştirildi. 
              Son teknoloji altyapımız ve kullanıcı odaklı tasarım yaklaşımımızın birleşiminin, 
              organizatörlere en düşük maliyetle (idealinde ücretsiz) en kaliteli hizmeti 
              sunabileceğini fark ettik.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-gray-300">
              Bu farkındalığın sonucu{' '}
              <span className="text-red-600 font-semibold">BiletInvite</span>'tır.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Değerlerimiz
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              BiletInvite'ı oluşturan temel prensipler ve yaklaşımlarımız
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={index}
                  className="bg-[#1a1a1a] border border-gray-600 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* Vision Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-red-600/10 to-red-600/5 border border-red-600/30 rounded-2xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Target className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Vizyonumuz
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300 mb-8">
              Türkiye'nin ve dünyanın en güvenilir etkinlik yönetim platformu olmak. 
              Her organizasyonun, büyüklüğü ne olursa olsun, profesyonel düzeyde 
              etkinlikler düzenleyebilmesini sağlamak.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Hikayemizin{' '}
            <span className="text-red-600">Parçası</span>{' '}
            Olun
          </h2>
          <p className="text-gray-400 text-xl mb-8">
            Daha büyük hayallere sahip organizatörlerle birlikte geleceği inşa ediyoruz
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/25">
            Hemen Başlayın
          </button>
        </div>
      </section>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(239, 68, 68, 0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </div>
  );
};

export default AboutUs;