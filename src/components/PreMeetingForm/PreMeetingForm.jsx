import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, Building, User, MessageSquare } from 'lucide-react';

const PreMeetingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    jobTitle: '',
    hearAbout: '',
    additionalInfo: '',
    privacyAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hearAboutOptions = [
    'Google araması',
    'Sosyal medya',
    'Arkadaş tavsiyesi',
    'Etkinlik/Konferans',
    'Blog/Makale',
    'Diğer'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'İsim alanı zorunludur';
    if (!formData.email.trim()) newErrors.email = 'E-posta alanı zorunludur';
    if (!formData.company.trim()) newErrors.company = 'İşletme adı alanı zorunludur';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Pozisyon alanı zorunludur';
    if (!formData.privacyAccepted) newErrors.privacyAccepted = 'Gizlilik politikasını kabul etmelisiniz';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Geçerli bir e-posta adresi giriniz';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Here you would normally send the data to your backend
    console.log('Form submitted:', formData);
    
    setIsSubmitting(false);
    // Show success message or redirect
    alert('Başvurunuz başarıyla gönderildi! Ekibimiz en kısa sürede sizinle iletişime geçecek.');
  };

  return (
    <div className="min-h-screen bg-black text-white py-16">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="text-red-600">Ön Görüşme</span>{' '}
            Formu
          </h1>
          <p className="text-gray-400 text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Bu formu doldurduktan sonra satış ekibimiz sizinle en kısa süre içinde iletişime geçecek. 
            Uygun bir tarih belirledikten sonra size 30 dakikalık bir tanıtım toplantısı düzenleyeceğiz. 
            Endişelenmeyin, bu süreç tamamen ücretsiz.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-[#1a1a1a] border border-gray-600 rounded-2xl p-8">
            
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Bilgilerinizi Paylaşın
              </h2>
              <p className="text-gray-400">
                Size en uygun çözümü sunabilmemiz için formu eksiksiz doldurun
              </p>
            </div>

            <div className="space-y-6">
              
              {/* Name Field */}
              <div>
                <label className="block text-white font-medium mb-2">
                  İsim Soyisim <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors ${
                      errors.name ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm mt-2">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-white font-medium mb-2">
                  E-posta <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors ${
                      errors.email ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="ornek@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* Company and Job Title Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Company Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    İşletme Adı <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors ${
                        errors.company ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="İşletme Adınız"
                    />
                  </div>
                  {errors.company && (
                    <p className="text-red-500 text-sm mt-2">{errors.company}</p>
                  )}
                </div>

                {/* Job Title Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    Pozisyon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 bg-[#0f0f0f] border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors ${
                      errors.jobTitle ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Pozisyonunuz"
                  />
                  {errors.jobTitle && (
                    <p className="text-red-500 text-sm mt-2">{errors.jobTitle}</p>
                  )}
                </div>
              </div>

              {/* How did you hear about us */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Bizi nasıl duydunuz?
                </label>
                <div className="relative">
                  <select
                    name="hearAbout"
                    value={formData.hearAbout}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-600 rounded-lg text-white focus:outline-none focus:border-red-600 transition-colors appearance-none"
                  >
                    <option value="">Seçiniz</option>
                    {hearAboutOptions.map((option) => (
                      <option key={option} value={option} className="bg-[#0f0f0f]">
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Ek Bilgiler
                </label>
                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors resize-none"
                  placeholder="Etkinlik türleriniz, beklentileriniz veya sorularınız hakkında bilgi verebilirsiniz..."
                />
              </div>

              {/* Privacy Policy */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="privacyAccepted"
                  checked={formData.privacyAccepted}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 text-red-600 bg-[#0f0f0f] border-gray-600 rounded focus:ring-red-600"
                />
                <label className="text-gray-400 text-sm">
                  Bu formu göndererek{' '}
                  <span className="text-red-600 underline cursor-pointer hover:text-red-500">
                    Gizlilik Politikamızı
                  </span>{' '}
                  kabul etmiş olursunuz.
                </label>
              </div>
              {errors.privacyAccepted && (
                <p className="text-red-500 text-sm">{errors.privacyAccepted}</p>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/25 flex items-center justify-center space-x-2 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <span>Randevu Talep Et</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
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

export default PreMeetingForm;  