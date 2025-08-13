import React, { useState, useEffect } from 'react';
import {
  Plus, Briefcase, Clock, DollarSign, Eye, EyeOff, Globe, Trash2,
  Ticket, Video, MessageCircle, Settings, FileText, Upload, X, Image, Play
} from 'lucide-react';

import Button      from '../ui/Button';
import InputGroup  from '../ui/Profile/InputGroup';
import { useOrganization } from '../../contexts/OrganizationContext';

import {
  getServices,
  addService,
  updateService,
  deleteService,
  uploadOrgImage,
} from '../../lib/firebaseHelpers.ts';

const Services = () => {
  const { organizationId } = useOrganization();

  /* ---------- State ---------- */
  const [services,        setServices]        = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isEditing,       setIsEditing]       = useState(false);
  const [saving,          setSaving]          = useState(false);
  const [deleting,        setDeleting]        = useState(false);
  const [uploading,       setUploading]       = useState(false);

  /* ---------- Renkler ---------- */
  const serviceColors = [
    { name: 'Koyu Yeşil', value: '#004030' },
    { name: 'Deniz Yeşili', value: '#4A9782' },
    { name: 'Altın Sarısı', value: '#A16D28' },
    { name: 'Mor', value: '#320A6B' },
    { name: 'Orman Yeşili', value: '#3E5F44' },
    { name: 'Bordo', value: '#640D5F' },
    { name: 'Çimen Yeşili', value: '#0A400C' },
    { name: 'Kırmızı', value: '#B12C00' },
    { name: 'Pembe', value: '#D92C54' },
    { name: 'Vişne', value: '#932F67' },
  ];

  /* ---------- Form ---------- */
  const emptyGallery = { images: [], video: null };
  const defaultForm  = {
    name: '',
    description: '',
    duration: '',
    price: '',
    color: '#4A9782',
    isActive: true,
    showOnStore: true,
    showPrice: true,
    hasDiscount: false,
    discountCode: '',
    discountPercent: '',
    discountExpiry: '',
    onlineConsultation: false,
    onlinePreConsultation: false,
    gallery: emptyGallery,
  };

  const [formData, setFormData] = useState(defaultForm);

  /* ============================================================
     FIRESTORE: Hizmetleri çek
  ============================================================ */
  useEffect(() => {
    if (!organizationId) return;
    (async () => {
      const list = await getServices(organizationId);
      setServices(list);
    })();
  }, [organizationId]);

  /* ============================================================
     Handler: Form değişimi
  ============================================================ */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  /* ============================================================
     Handler: Medya upload (& remove)
  ============================================================ */
  const handleFileUpload = async (e, mediaType) => {
    if (!organizationId) return;
    const files = Array.from(e.target.files);
    setUploading(true);

    try {
      if (mediaType === 'images') {
        const remain = 4 - formData.gallery.images.length;
        if (files.length > remain) {
          alert(`En fazla ${remain} resim ekleyebilirsiniz (toplam 4).`);
          return;
        }

        for (const file of files) {
          if (!file.type.startsWith('image/')) {
            alert('Sadece resim dosyası seçebilirsiniz.');
            continue;
          }
          const url = await uploadOrgImage(organizationId, file, 'service_image');
          setFormData((p) => ({
            ...p,
            gallery: {
              ...p.gallery,
              images: [...p.gallery.images, { id: Date.now() + Math.random(), url, originalName: file.name }],
            },
          }));
        }
      }

      if (mediaType === 'video') {
        const file = files[0];
        if (!file || !file.type.startsWith('video/')) {
          alert('Sadece video dosyası seçebilirsiniz.');
          return;
        }
        const url = await uploadOrgImage(organizationId, file, 'service_video');
        setFormData((p) => ({
          ...p,
          gallery: { ...p.gallery, video: { id: Date.now(), url, originalName: file.name } },
        }));
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Dosya yüklenemedi.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveMedia = (id, mediaType) => {
    if (mediaType === 'image') {
      setFormData((p) => ({
        ...p,
        gallery: { ...p.gallery, images: p.gallery.images.filter((img) => img.id !== id) },
      }));
    } else if (mediaType === 'video') {
      setFormData((p) => ({ ...p, gallery: { ...p.gallery, video: null } }));
    }
  };

  /* ============================================================
     Yeni hizmet – Hizmet seçimi
  ============================================================ */
  const handleNewService = () => {
    setSelectedService(null);
    setFormData(defaultForm);
    setIsEditing(true);
  };

  const handleSelectService = (svc) => {
    setSelectedService(svc);
    setFormData({ ...defaultForm, ...svc });
    setIsEditing(true);
  };

  /* ============================================================
     Kaydet
  ============================================================ */
  const handleSave = async () => {
    if (!organizationId) return;
    if (!formData.name.trim() || !formData.description.trim()) {
      alert('Hizmet adı ve tanıtımı zorunludur.');
      return;
    }

    setSaving(true);
    try {
      if (selectedService) {
        // Güncelle
        await updateService(organizationId, selectedService.id, formData);
        setServices((old) =>
          old.map((s) => (s.id === selectedService.id ? { ...s, ...formData } : s))
        );
      } else {
        // Ekle
        const added = await addService(organizationId, formData);
        setServices((old) => [...old, added]);
      }
      setIsEditing(false);
      setSelectedService(null);
      setFormData(defaultForm);
    } catch (err) {
      console.error('Save error:', err);
      alert('Hizmet kaydedilemedi.');
    } finally {
      setSaving(false);
    }
  };

  /* ============================================================
     Sil
  ============================================================ */
  const handleDelete = async () => {
    if (!selectedService || !organizationId) return;
    if (!window.confirm('Bu hizmeti silmek istediğinize emin misiniz?')) return;

    setDeleting(true);
    try {
      await deleteService(organizationId, selectedService.id);
      setServices((old) => old.filter((s) => s.id !== selectedService.id));
      setSelectedService(null);
      setIsEditing(false);
      setFormData(defaultForm);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Hizmet silinemedi.');
    } finally {
      setDeleting(false);
    }
  };

  // Sol listede hızlı sil
  const handleQuickDelete = async (id) => {
    if (!organizationId) return;
    if (!window.confirm('Bu hizmeti silmek istediğinize emin misiniz?')) return;
    try {
      await deleteService(organizationId, id);
      setServices((old) => old.filter((s) => s.id !== id));
      if (selectedService?.id === id) {
        setSelectedService(null);
        setIsEditing(false);
        setFormData(defaultForm);
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Hizmet silinemedi.');
    }
  };
    /* ============================================================
    İptal (formu sıfırla ve düzenleme modundan çık)
  ============================================================ */
  const handleCancel = () => {
    setIsEditing(false);
    setSelectedService(null);
    setFormData(defaultForm);   // varsayılan boş form
  };

  return (
    <div className="flex-1 p-6">
      <div className="flex gap-6 h-full">
        {/* Sol Taraf - Hizmetler Listesi */}
        <div className="w-1/3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl overflow-hidden">
          {/* Başlık */}
          <div className="flex items-center gap-3 p-6 border-b border-[#608BC1]/20">
            <div className="w-10 h-10 bg-[#133E87] rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-[#133E87]">Hizmetler</h1>
            
            <button
              onClick={handleNewService}
              className="ml-auto p-2 rounded-xl bg-[#F3F3E0] border-2 border-[#608BC1]/30 hover:border-[#133E87] hover:bg-[#133E87]/5 transition-all duration-300 text-[#608BC1] hover:text-[#133E87]"
              title="Yeni Hizmet"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Hizmetler Listesi */}
          <div className="p-6">
            {services.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-[#608BC1]/50 mx-auto mb-3" />
                <p className="text-[#608BC1] mb-4">Henüz hizmet eklenmemiş</p>
                <Button onClick={handleNewService}>İlk Hizmetinizi Ekleyin</Button>
              </div>
            ) : (
              <div className="space-y-2">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => handleSelectService(service)}
                    className={`p-4 cursor-pointer transition-all duration-300 hover:bg-[#608BC1]/5 rounded-xl border-2 border-transparent ${
                      selectedService?.id === service.id ? 'bg-[#133E87]/5 border-[#133E87]' : 'hover:border-[#608BC1]/30'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#133E87] mb-1 flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: service.color || '#4A9782' }}
                          ></div>
                          {service.name}
                        </h3>
                        
                        {/* Hizmet Tanıtımı */}
                        {service.description && (
                          <p className="text-[#608BC1] text-sm mb-2 leading-relaxed">
                            {service.description.length > 60 
                              ? `${service.description.substring(0, 60)}...` 
                              : service.description
                            }
                          </p>
                        )}
                        
                        <div className="flex items-center gap-4 text-sm text-[#608BC1]">
                          {service.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {service.duration} dk
                            </div>
                          )}
                          {service.price && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              ₺{service.price}
                              {service.hasDiscount && service.discountPercent && (
                                <span className="text-green-600 text-xs">
                                  (-{service.discountPercent}%)
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                          service.isActive 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {service.isActive ? 'Aktif' : 'Deaktif'}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleQuickDelete(service.id);
                          }}
                          className="p-2 rounded-xl bg-[#F3F3E0] border-2 border-[#608BC1]/30 hover:border-red-500 hover:bg-red-50 transition-all duration-300 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sağ Taraf - Hizmet Düzenleme */}
        <div className="flex-1">
          {!isEditing ? (
            <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-8 text-center h-full flex items-center justify-center">
              <div>
                <Settings className="w-16 h-16 text-[#608BC1]/50 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#133E87] mb-2">
                  Hizmet Düzenle
                </h3>
                <p className="text-[#608BC1]">
                  Düzenlemek için sol taraftan bir hizmet seçin veya yeni hizmet ekleyin
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6 space-y-6">
              {/* Başlık */}
              <div className="border-b border-[#608BC1]/20 pb-4">
                <h2 className="text-xl font-semibold text-[#133E87]">
                  {selectedService ? 'Hizmet Düzenle' : 'Yeni Hizmet Ekle'}
                </h2>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Hizmet Adı */}
                <InputGroup
                  name="name"
                  label="Hizmet Adı"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Örn: Saç Kesimi, Masaj, Danışmanlık"
                />

                {/* Hizmet Tanıtımı */}
                <div>
                  <label className="block text-sm font-medium text-[#133E87] mb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Hizmet Tanıtımı
                    </div>
                  </label>
                  <div className="relative">
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      maxLength={250}
                      rows={3}
                      className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300 resize-none"
                      placeholder="Hizmetinizi kısaca tanıtın..."
                    />
                    <div className="absolute bottom-2 right-2 text-xs text-[#608BC1]/70">
                      {formData.description.length}/250
                    </div>
                  </div>
                  <p className="text-[#608BC1]/70 text-xs mt-2">
                    Bu tanıtım online mağazada ve randevu sisteminde gösterilecektir
                  </p>
                </div>

                {/* Hizmet Galerisi */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
                    <Image className="w-5 h-5" />
                    Hizmet Galerisi
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Resim Yükleme */}
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-[#133E87]">
                        Resimler ({formData.gallery.images.length}/4)
                      </label>
                      
                      {/* Resim Yükleme Butonu */}
                      {formData.gallery.images.length < 4 && (
                        <label className={`flex items-center justify-center w-full h-20 border-2 border-dashed border-[#608BC1]/30 rounded-xl hover:border-[#608BC1] transition-all duration-300 cursor-pointer bg-[#608BC1]/5 hover:bg-[#608BC1]/10 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          <div className="flex items-center gap-2 text-[#608BC1]">
                            <Upload className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              {uploading ? 'Yükleniyor...' : 'Resim Ekle'}
                            </span>
                          </div>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, 'images')}
                            className="hidden"
                            disabled={uploading}
                          />
                        </label>
                      )}
                      
                      {/* Yüklenen Resimler */}
                      {formData.gallery.images.length > 0 && (
                        <div className="grid grid-cols-2 gap-2">
                          {formData.gallery.images.map((image) => (
                            <div key={image.id} className="relative group">
                              <img
                                src={image.url}
                                alt="Hizmet resmi"
                                className="w-full h-16 object-cover rounded-lg border-2 border-[#608BC1]/20"
                              />
                              <button
                                onClick={() => handleRemoveMedia(image.id, 'image')}
                                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Video Yükleme */}
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-[#133E87]">
                        Video ({formData.gallery.video ? '1' : '0'}/1)
                      </label>
                      
                      {/* Video Yükleme Butonu */}
                      {!formData.gallery.video && (
                        <label className={`flex items-center justify-center w-full h-20 border-2 border-dashed border-[#608BC1]/30 rounded-xl hover:border-[#608BC1] transition-all duration-300 cursor-pointer bg-[#608BC1]/5 hover:bg-[#608BC1]/10 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          <div className="flex items-center gap-2 text-[#608BC1]">
                            <Video className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              {uploading ? 'Yükleniyor...' : 'Video Ekle'}
                            </span>
                          </div>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => handleFileUpload(e, 'video')}
                            className="hidden"
                            disabled={uploading}
                          />
                        </label>
                      )}
                      
                      {/* Yüklenen Video */}
                      {formData.gallery.video && (
                        <div className="relative group">
                          <div className="relative w-full h-20 bg-[#608BC1]/10 rounded-lg border-2 border-[#608BC1]/20 flex items-center justify-center">
                            <Play className="w-6 h-6 text-[#608BC1]" />
                            <span className="absolute bottom-1 left-2 text-xs text-[#608BC1] font-medium">
                              Video
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemoveMedia(formData.gallery.video.id, 'video')}
                            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hizmet Rengi */}
                <div>
                  <label className="block text-sm font-medium text-[#133E87] mb-3">
                    Hizmet Rengi
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {serviceColors.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                        className={`relative w-12 h-12 rounded-xl border-4 transition-all duration-300 ${
                          formData.color === color.value
                            ? 'border-[#133E87] scale-110 shadow-lg'
                            : 'border-[#608BC1]/30 hover:border-[#608BC1] hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {formData.color === color.value && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-[#608BC1]/70 text-xs mt-2">
                    Bu renk takvimde randevu kartlarında kullanılacak
                  </p>
                </div>

                {/* Süre ve Fiyat */}
                <div className="grid md:grid-cols-2 gap-6">
                  <InputGroup
                    name="duration"
                    label="Süre (dakika)"
                    type="number"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="60"
                  />
                  <InputGroup
                    name="price"
                    label="Fiyat (₺)"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="100"
                  />
                </div>

                {/* Ayarlar - 2 Sütun */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2">
                    Ayarlar
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Hizmet Aktif */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        {formData.isActive ? (
                          <Eye className="w-4 h-4 text-[#608BC1]" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-[#608BC1]" />
                        )}
                        <span className="font-medium text-[#133E87] text-sm">Hizmet Aktif</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="isActive"
                          checked={formData.isActive}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>

                    {/* Online Mağaza */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#608BC1]" />
                        <span className="font-medium text-[#133E87] text-sm">Online Mağaza</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="showOnStore"
                          checked={formData.showOnStore}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>

                    {/* Fiyat Göster */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#608BC1]" />
                        <span className="font-medium text-[#133E87] text-sm">Fiyat Göster</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="showPrice"
                          checked={formData.showPrice}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>

                    {/* İndirim Kuponu */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-4 h-4 text-[#608BC1]" />
                        <span className="font-medium text-[#133E87] text-sm">İndirim Kuponu</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="hasDiscount"
                          checked={formData.hasDiscount}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>

                    {/* Online Görüşme */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-[#608BC1]" />
                        <span className="font-medium text-[#133E87] text-sm">Online Görüşme</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="onlineConsultation"
                          checked={formData.onlineConsultation}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>

                    {/* Online Ön Görüşme */}
                    <div className="flex items-center justify-between p-3 bg-[#608BC1]/5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-[#608BC1]" />
                        <span className="font-medium text-[#133E87] text-sm">Online Ön Görüşme</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="onlinePreConsultation"
                          checked={formData.onlinePreConsultation}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#133E87]"></div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* İndirim Kuponu Detayları */}
                {formData.hasDiscount && (
                  <div className="space-y-4 p-4 bg-[#608BC1]/5 rounded-xl border-2 border-[#608BC1]/20">
                    <h4 className="font-medium text-[#133E87] mb-3">İndirim Kuponu Detayları</h4>
                    
                    {/* İndirim Kodu */}
                    <InputGroup
                      name="discountCode"
                      label="İndirim Kodu"
                      value={formData.discountCode}
                      onChange={handleChange}
                      placeholder="YENI20, HOSGELDIN, vb."
                    />

                    {/* İndirim Oranı ve Son Geçerlilik */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <InputGroup
                        name="discountPercent"
                        label="İndirim Oranı (%)"
                        type="number"
                        min="1"
                        max="100"
                        value={formData.discountPercent}
                        onChange={handleChange}
                        placeholder="20"
                      />
                      <InputGroup
                        name="discountExpiry"
                        label="Son Geçerlilik Tarihi"
                        type="date"
                        value={formData.discountExpiry}
                        onChange={handleChange}
                      />
                    </div>

                    {/* İndirim Kuponu Kaydet */}
                    <div className="pt-3 border-t border-[#608BC1]/20">
                      <Button
                        variant="primary"
                        onClick={handleSave}
                        disabled={saving || deleting || uploading}
                        className="w-full"
                      >
                        {saving ? 'İndirim Kuponu Kaydediliyor...' : 'İndirim Kuponu Kaydet'}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Kaydet/Sil/İptal Butonları */}
                <div className="flex gap-3 pt-4 border-t border-[#608BC1]/20">
                  <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={saving || deleting || uploading}
                    className="flex-1"
                  >
                    {saving ? 'Kaydediliyor...' : 'Kaydet'}
                  </Button>
                  
                  {selectedService && (
                    <Button
                      variant="danger"
                      onClick={handleDelete}
                      disabled={saving || deleting || uploading}
                      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white"
                    >
                      <Trash2 className="w-4 h-4" />
                      {deleting ? 'Siliniyor...' : 'Sil'}
                    </Button>
                  )}
                  
                  <Button
                    variant="secondary"
                    onClick={handleCancel}
                    disabled={saving || deleting || uploading}
                    className="flex-1"
                  >
                    İptal
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;