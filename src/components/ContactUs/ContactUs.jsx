import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, User, MessageSquare, ChevronDown, Building } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subjectOptions = [
    'Genel Bilgi',
    'Teknik Destek',
    'Satış ve Planlar',
    'Faturalama',
    'Özellik Talebi',
    'Şikayet',
    'Diğer'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
    if (!formData.subject) newErrors.subject = 'Konu seçimi zorunludur';
    if (!formData.message.trim()) newErrors.message = 'Mesaj alanı zorunludur';
    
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
    
    console.log('Contact form submitted:', formData);
    
    setIsSubmitting(false);
    alert('Mesajınız başarıyla gönderildi! En kısa sürede sizinle iletişime geçeceğiz.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-black text-white py-16">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Bizimle{' '}
            <span className="text-red-600">İletişime</span>{' '}
            Geçin
          </h1>
          <p className="text-gray-400 text-xl mb-8 max-w-2xl mx-auto">
            Sorularınız, önerileriniz veya destek talepleriniz için buradayız. 
            Size en hızlı şekilde dönüş yapalım.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Company Info */}
            <div className="bg-[#1a1a1a] border border-gray-600 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">
                BiletInvite Organizasyon Reklam Kültür Turizm Sanayi Ticaret A.Ş
              </h2>
              
              <div className="space-y-8">
                
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">ADRES</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Çınarlı Mah, Ozan Abay Cd. (Ege Perla Avm) B Kule D:51-52 Konak - İzmir
                    </p>
                  </div>
                </div>

                {/* Registration Numbers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Building className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Mersis No</h3>
                      <p className="text-gray-400 font-mono text-sm">0381046807200001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Building className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Ticari Sicil No</h3>
                      <p className="text-gray-400 font-mono text-sm">195660</p>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">MÜŞTERİ HİZMETLERİ</h3>
                    <p className="text-gray-400">0850 303 87 82</p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Çalışma Saatleri</h3>
                    <div className="text-gray-400 space-y-1">
                      <p>Hafta içi: 09:00 - 21:00</p>
                      <p>Cumartesi - Pazar: 12:00 - 21:00</p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">E-Mail</h3>
                    <p className="text-gray-400">destek@biletinvite.com.tr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#1a1a1a] border border-gray-600 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Mesaj Gönderin
              </h2>
              <p className="text-gray-400 mb-8">
                Aşağıdaki formu doldurarak bizimle iletişime geçebilirsiniz
              </p>

              <div className="space-y-6">
                
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name Field */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Adınız Soyadınız <span className="text-red-500">*</span>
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
                        placeholder="Ad Soyad girin"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-2">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      E-Posta Adresiniz <span className="text-red-500">*</span>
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
                        placeholder="E-Posta adresi girin"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-2">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    Telefon Numaranız
                  </label>
                  <div className="flex">
                    <div className="flex items-center bg-[#0f0f0f] border border-gray-600 border-r-0 rounded-l-lg px-3">
                      <div className="w-6 h-4 bg-red-600 rounded-sm mr-2"></div>
                      <span className="text-gray-400">+90</span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="flex-1 px-4 py-3 bg-[#0f0f0f] border border-gray-600 rounded-r-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="5xx xxx xx xx"
                    />
                  </div>
                </div>

                {/* Subject Dropdown */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    Yardım Konusu <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-[#0f0f0f] border rounded-lg text-white focus:outline-none focus:border-red-600 transition-colors appearance-none ${
                        errors.subject ? 'border-red-500' : 'border-gray-600'
                      }`}
                    >
                      <option value="">Diğer Talepler</option>
                      {subjectOptions.map((option) => (
                        <option key={option} value={option} className="bg-[#0f0f0f]">
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-2">{errors.subject}</p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    Mesajınız <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className={`w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors resize-none ${
                        errors.message ? 'border-red-500' : 'border-gray-600'
                      }`}
                      placeholder="Mesajınızı girin"
                    />
                  </div>
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-2">{errors.message}</p>
                  )}
                </div>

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
                      <span>Gönder</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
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

export default Contact;