// OnlineStoreForm.jsx
import { useEffect, useState } from 'react';
import { Store, Link, Clock, DollarSign, Users, X, Phone, Settings } from 'lucide-react';
import Button from '../ui/Button';
import InputGroup from '../ui/Profile/InputGroup';
import { useOrganization } from '../../contexts/OrganizationContext';
import { getOrg, updateOrg } from '../../lib/firebaseHelpers.ts';

export default function OnlineStoreForm({ onSaveRef }) {
  const { organizationId } = useOrganization();

  const [data, setData] = useState({
    enabled: false,
    storeUrl: '',
    showServiceDuration: true,
    showServicePrices: true,
    allowStaffSelection: true,
    allowCancellation: true,
    notificationPhone: ''
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  /* --------- Firestore'den mevcut veriyi çek -------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    getOrg(organizationId).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setData({
          enabled: d.onlineStore?.enabled || false,
          storeUrl: d.onlineStore?.storeUrl || '',
          showServiceDuration: d.onlineStore?.showServiceDuration ?? true,
          showServicePrices: d.onlineStore?.showServicePrices ?? true,
          allowStaffSelection: d.onlineStore?.allowStaffSelection ?? true,
          allowCancellation: d.onlineStore?.allowCancellation ?? true,
          notificationPhone: d.onlineStore?.notificationPhone || ''
        });
      }
    });
  }, [organizationId]);

  /* --------- Alan değişimi ------------------------------------------- */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((p) => ({ 
      ...p, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  /* --------- Validation ----------------------------------------------- */
  const validate = () => {
    const e = {};
    if (data.enabled) {
      if (!data.storeUrl.trim()) {
        e.storeUrl = 'Online mağaza linki gereklidir';
      }
      if (!data.notificationPhone.trim()) {
        e.notificationPhone = 'Bildirim telefon numarası gereklidir';
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const toggleOptions = [
    {
      key: 'showServiceDuration',
      label: 'Hizmetlerin Süreleri Gösterilsin mi?',
      icon: <Clock className="w-5 h-5" />,
      description: 'Müşteriler hizmet sürelerini görebilir'
    },
    {
      key: 'showServicePrices',
      label: 'Hizmetlerin Fiyatları Gösterilsin mi?',
      icon: <DollarSign className="w-5 h-5" />,
      description: 'Müşteriler hizmet fiyatlarını görebilir'
    },
    {
      key: 'allowStaffSelection',
      label: 'Müşteriler Randevu Alırken Personel Seçebilsin mi?',
      icon: <Users className="w-5 h-5" />,
      description: 'Müşteriler tercih ettikleri personeli seçebilir'
    },
    {
      key: 'allowCancellation',
      label: 'Müşteriler Randevularını İptal Edebilsin mi?',
      icon: <X className="w-5 h-5" />,
      description: 'Müşteriler kendi randevularını iptal edebilir'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Online Mağaza Durumu */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
          <Store className="w-5 h-5" />
          Online Mağaza Sistemi
        </h3>
        
        <div className="bg-[#608BC1]/5 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-[#133E87] mb-2">
                Online Mağaza Sistemini Aç
              </h4>
              <p className="text-[#608BC1] text-sm">
                Müşterilerinizin online randevu alabilmesini sağlar
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="enabled"
                checked={data.enabled}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="relative w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#133E87]"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Online Mağaza Ayarları - Sadece aktifse göster */}
      {data.enabled && (
        <>
          {/* Mağaza Linki */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
              <Link className="w-5 h-5" />
              Mağaza Bilgileri
            </h3>
            
            <div>
              <InputGroup
                name="storeUrl"
                label="Online Mağaza Linki"
                value={data.storeUrl}
                onChange={handleChange}
                placeholder="https://mystore.example.com"
                type="url"
              />
              {errors.storeUrl && (
                <p className="text-red-500 text-sm mt-1">{errors.storeUrl}</p>
              )}
              <p className="text-[#608BC1]/70 text-xs mt-2">
                Müşterilerinizin randevu alabileceği web sitesi adresi
              </p>
            </div>
          </div>

          {/* Görünüm Ayarları */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Görünüm Ayarları
            </h3>
            
            <div className="space-y-4">
              {toggleOptions.map((option) => (
                <div key={option.key} className="bg-[#608BC1]/5 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#608BC1]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        {option.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-[#133E87] mb-1">
                          {option.label}
                        </h4>
                        <p className="text-[#608BC1] text-sm">
                          {option.description}
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name={option.key}
                        checked={data[option.key]}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#133E87]"></div>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bildirim Ayarları */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Bildirim Ayarları
            </h3>
            
            <div>
              <InputGroup
                name="notificationPhone"
                label="Yeni Randevu Bildirimleri Hangi Telefon Numarasına Gitsin?"
                value={data.notificationPhone}
                onChange={handleChange}
                placeholder="+90 555 123 45 67"
                type="tel"
              />
              {errors.notificationPhone && (
                <p className="text-red-500 text-sm mt-1">{errors.notificationPhone}</p>
              )}
              <p className="text-[#608BC1]/70 text-xs mt-2">
                Yeni randevu alındığında SMS bildirimi gönderilecek numara
              </p>
            </div>
          </div>
        </>
      )}

      {/* Devre Dışı Durumda Bilgi */}
      {!data.enabled && (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-8 text-center">
          <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            Online Mağaza Sistemi Kapalı
          </h3>
          <p className="text-gray-500">
            Online mağaza sistemini açmak için yukarıdaki düğmeyi kullanın. 
            Bu sistem müşterilerinizin web sitenizden randevu alabilmesini sağlar.
          </p>
        </div>
      )}
    </div>
  );
}