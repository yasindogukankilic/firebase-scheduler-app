// BusinessInfoForm.jsx
import { useEffect, useState } from 'react';
import { Building, MapPin, FileText, CreditCard, Home, Landmark } from 'lucide-react';
import Button from '../ui/Button';
import InputGroup from '../ui/Profile/InputGroup';
import TextAreaGroup from '../ui/Profile/TextAreaGroup';
import { useOrganization } from '../../contexts/OrganizationContext';
import { getOrg, updateOrg } from '../../lib/firebaseHelpers.ts';

export default function BusinessInfoForm({ onSaveRef }) {
  const { organizationId } = useOrganization();

  const [data, setData] = useState({
    sector: '',
    city: '',
    companyType: '',
    legalName: '',
    taxOffice: '',
    taxNumber: '',
    address: '',
    iban: ''
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const sectors = [
    'Ajans', 'Astroloji', 'Berber', 'Dans Okulu', 'Dermatolog', 'Diş Hekimi',
    'Emlak', 'Finans', 'Fizyoterapist', 'Fotoğrafçı', 'Giyim', 'Güzellik Salonu',
    'Hukuk', 'İnsan Kaynakları', 'Kuaför', 'Masaj Salonu', 'Mobilya', 'Nakliyat',
    'Oto Detailing', 'Otomotiv', 'Pet Kuaförü', 'Psikolog', 'Reformer/Pilates',
    'Restoran', 'Sağlık', 'Spor Hocası', 'Spor Salonu', 'Stil Danışmanı',
    'Tırnak Salonu', 'Temizlik Şirketi', 'Turizm', 'Veteriner', 'Video Prodüksiyon',
    'Vize Danışmanlık Şirketi', 'Yoga Salonu', 'Diğer'
  ];

  const cities = [
    'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya',
    'Artvin', 'Aydın', 'Balıkesir', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu',
    'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır',
    'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun',
    'Gümüşhane', 'Hakkâri', 'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir',
    'Kars', 'Kastamonu', 'Kayseri', 'Kırklareli', 'Kırşehir', 'Kocaeli', 'Konya',
    'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Muğla', 'Muş',
    'Nevşehir', 'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop',
    'Sivas', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak',
    'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman', 'Kırıkkale',
    'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova', 'Karabük', 'Kilis',
    'Osmaniye', 'Düzce'
  ];

  const companyTypes = [
    { value: 'sahis', label: 'Şahıs Şirketi' },
    { value: 'limited', label: 'Limited Şirket' },
    { value: 'anonim', label: 'Anonim Şirket' }
  ];

  /* --------- Firestore'den mevcut veriyi çek -------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    getOrg(organizationId).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setData({
          sector: d.businessInfo?.sector || '',
          city: d.businessInfo?.city || '',
          companyType: d.businessInfo?.companyType || '',
          legalName: d.businessInfo?.legalName || '',
          taxOffice: d.businessInfo?.taxOffice || '',
          taxNumber: d.businessInfo?.taxNumber || '',
          address: d.businessInfo?.address || '',
          iban: d.businessInfo?.iban || ''
        });
      }
    });
  }, [organizationId]);

  /* --------- Alan değişimi ------------------------------------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  /* --------- Validation ----------------------------------------------- */
  const validate = () => {
    const e = {};
    if (!data.sector.trim()) e.sector = 'Sektör seçimi gereklidir';
    if (!data.city.trim()) e.city = 'Şehir seçimi gereklidir';
    if (!data.companyType.trim()) e.companyType = 'Şirket türü seçimi gereklidir';
    if (!data.legalName.trim()) e.legalName = 'Yasal şirket ünvanı gereklidir';
    if (!data.taxOffice.trim()) e.taxOffice = 'Vergi dairesi gereklidir';
    if (!data.taxNumber.trim()) e.taxNumber = 'Vergi numarası gereklidir';
    if (!data.address.trim()) e.address = 'Adres gereklidir';
    if (data.iban && !/^TR\d{24}$/.test(data.iban.replace(/\s/g, ''))) {
      e.iban = 'Geçerli bir IBAN numarası giriniz (TR ile başlamalı)';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };


  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Genel Bilgiler */}
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Sektör Seçimi */}
          <div>
            <label className="block text-sm font-medium text-[#133E87] mb-3">
              Sektör
            </label>
            <select
              name="sector"
              value={data.sector}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
            >
              <option value="">Sektör seçiniz</option>
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
            {errors.sector && (
              <p className="text-red-500 text-sm mt-1">{errors.sector}</p>
            )}
          </div>

          {/* Şehir Seçimi */}
          <div>
            <label className="block text-sm font-medium text-[#133E87] mb-3">
              Şehir
            </label>
            <select
              name="city"
              value={data.city}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
            >
              <option value="">Şehir seçiniz</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city}</p>
            )}
          </div>
        </div>

        {/* Şirket Türü */}
        <div>
          <label className="block text-sm font-medium text-[#133E87] mb-3">
            Şirket Türü
          </label>
          <div className="grid md:grid-cols-3 gap-4">
            {companyTypes.map((type) => (
              <label
                key={type.value}
                className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  data.companyType === type.value
                    ? 'border-[#133E87] bg-[#133E87]/5'
                    : 'border-[#608BC1]/30 hover:border-[#608BC1] hover:bg-[#608BC1]/5'
                }`}
              >
                <input
                  type="radio"
                  name="companyType"
                  value={type.value}
                  checked={data.companyType === type.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    data.companyType === type.value
                      ? 'border-[#133E87] bg-[#133E87]'
                      : 'border-[#608BC1]/50'
                  }`}>
                    {data.companyType === type.value && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-[3px]" />
                    )}
                  </div>
                  <span className="font-medium text-[#133E87]">
                    {type.label}
                  </span>
                </div>
              </label>
            ))}
          </div>
          {errors.companyType && (
            <p className="text-red-500 text-sm mt-1">{errors.companyType}</p>
          )}
        </div>
      </div>

      {/* Yasal Bilgiler */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Yasal Bilgiler
        </h3>
        
        <div>
          <InputGroup
            name="legalName"
            label="Yasal Şirket Ünvanı"
            value={data.legalName}
            onChange={handleChange}
            placeholder="ABC Limited Şirketi"
          />
          {errors.legalName && (
            <p className="text-red-500 text-sm mt-1">{errors.legalName}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <InputGroup
              name="taxOffice"
              label="Vergi Dairesi"
              value={data.taxOffice}
              onChange={handleChange}
              placeholder="Kadıköy Vergi Dairesi"
            />
            {errors.taxOffice && (
              <p className="text-red-500 text-sm mt-1">{errors.taxOffice}</p>
            )}
          </div>
          <div>
            <InputGroup
              name="taxNumber"
              label="Vergi Numarası (TC Kimlik No)"
              value={data.taxNumber}
              onChange={handleChange}
              placeholder="1234567890"
            />
            {errors.taxNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.taxNumber}</p>
            )}
          </div>
        </div>
      </div>

      {/* Adres ve Finansal Bilgiler */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
          <Home className="w-5 h-5" />
          Adres ve Finansal Bilgiler
        </h3>
        
        <div>
          <TextAreaGroup
            name="address"
            label="Adres"
            value={data.address}
            onChange={handleChange}
            placeholder="Tam adres bilgilerini giriniz"
            rows={3}
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
          )}
        </div>

        <div>
          <InputGroup
            name="iban"
            label="IBAN"
            value={data.iban}
            onChange={handleChange}
            placeholder="TR00 0000 0000 0000 0000 0000 00"
          />
          {errors.iban && (
            <p className="text-red-500 text-sm mt-1">{errors.iban}</p>
          )}
          <p className="text-[#608BC1]/70 text-xs mt-2">
            Ödemelerin alınacağı banka hesabı IBAN numarası (opsiyonel)
          </p>
        </div>
      </div>
    </div>
  );
}