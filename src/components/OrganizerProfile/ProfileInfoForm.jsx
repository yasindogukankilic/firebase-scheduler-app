// ProfileInfoForm.jsx
import { useEffect, useState } from 'react';
import { Camera, Upload, Mail, Phone, Link, Instagram, Twitter, Facebook } from 'lucide-react';
import Button from '../ui/Button';
import InputGroup from '../ui/Profile/InputGroup';
import TextAreaGroup from '../ui/Profile/TextAreaGroup';
import IconInputGroup from '../ui/Profile/IconInputGroup';

import { useOrganization } from '../../contexts/OrganizationContext';
import {
  getOrg,
  updateOrg,
  uploadOrgImage,
} from '../../lib/firebaseHelpers.ts';

export default function ProfileInfoForm({ onSaveRef }) {
  const { organizationId } = useOrganization();

  const [data, setData] = useState({
    name: '',
    description: '',
    profilePhoto: '',
    coverPhoto: '',
    email: '',
    phone: '',
    website: '',
    instagram: '',
    twitter: '',
    facebook: '',
    googleBusinessLink: ''
  });

  const [progress, setProgress] = useState({ profilePhoto: 0, coverPhoto: 0 });
  const [saving, setSaving] = useState(false);

  /* --------- Firestore'den mevcut veriyi çek -------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    getOrg(organizationId).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setData({
          name: d.name || '',
          description: d.description || '',
          profilePhoto: d.profilePhoto?.url || d.profilePhoto || '',
          coverPhoto: d.coverPhoto?.url || d.coverPhoto || '',
          email: d.email || '',
          phone: d.phone || '',
          website: d.website || '',
          instagram: d.socials?.instagram || '',
          twitter: d.socials?.twitter || '',
          facebook: d.socials?.facebook || '',
          googleBusinessLink: d.googleBusinessLink|| '' 
        });
      }
    });
  }, [organizationId]);

  /* --------- Alan değişimi ------------------------------------------- */
  const handleChange = (e) =>
    setData((p) => ({ ...p, [e.target.name]: e.target.value }));

  /* --------- Resim seçildiğinde -------------------------------------- */
  const handleImage = async (file, field) => {
    if (!file?.type.startsWith('image/')) {
      alert('Lütfen JPG, PNG, WEBP gibi resim dosyası seçin.');
      return;
    }

    const tempURL = URL.createObjectURL(file);
    setData((p) => ({ ...p, [field]: tempURL }));
    setProgress((p) => ({ ...p, [field]: 0 }));

    try {
      const downloadURL = await uploadOrgImage(
        organizationId,
        file,
        field,
        (pct) => setProgress((p) => ({ ...p, [field]: pct }))
      );

      setData((p) => ({ ...p, [field]: downloadURL }));
    } catch (err) {
      console.error(err);
      alert('Yükleme başarısız oldu.');
    } finally {
      setProgress((p) => ({ ...p, [field]: 0 }));
    }
  };


  const handleCoverUpload = (e) => {
    const file = e.target.files[0];
    if (file) handleImage(file, 'coverPhoto');
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) handleImage(file, 'profilePhoto');
  };
// En sona, component içinde:
useEffect(() => {
  if (onSaveRef) {
    onSaveRef.current = handleSave;
  }
}, [onSaveRef, data]);

// handleSave fonksiyonu
const handleSave = async () => {
  if (!organizationId) return;

  setSaving(true);
  try {
    await updateOrg(organizationId, {
      name: data.name,
      description: data.description,
      profilePhoto: data.profilePhoto,
      coverPhoto: data.coverPhoto,
      email: data.email,
      phone: data.phone,
      website: data.website,
      socials: {
        instagram: data.instagram,
        twitter: data.twitter,
        facebook: data.facebook,
      },
      googleBusinessLink: data.googleBusinessLink,
    });
  } catch (err) {
    console.error('❌ Profil bilgileri kaydedilemedi:', err);
    throw err; // SaveAll'da yakalanacak
  } finally {
    setSaving(false);
  }
};


  /* --------- UI ------------------------------------------------------- */
  return (
    <div className="max-w-4xl mx-auto">
      {/* Ana Çerçeve */}
      <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl overflow-hidden shadow-lg">
        
        {/* Cover ve Profile Foto Preview */}
        <div className="relative">
          {/* Cover Photo */}
          <div className="relative h-64 bg-gradient-to-br from-[#608BC1]/20 to-[#133E87]/20 overflow-hidden group">
            {data.coverPhoto ? (
              <img 
                src={data.coverPhoto} 
                alt="Kapak Fotoğrafı" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#608BC1]/10 to-[#133E87]/10 flex items-center justify-center">
                <div className="text-center text-[#608BC1]/60">
                  <Upload className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm">Kapak Fotoğrafı</p>
                </div>
              </div>
            )}
            
            {/* Cover Photo Upload Button */}
            <div className="absolute inset-0 bg-[#133E87]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
              <label className="bg-[#133E87] hover:bg-[#608BC1] text-white px-4 py-2 rounded-xl cursor-pointer flex items-center gap-2 transition-colors duration-300">
                <Camera className="w-4 h-4" />
                Kapak Değiştir
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Cover Upload Progress */}
            {progress.coverPhoto > 0 && progress.coverPhoto < 100 && (
              <div className="absolute bottom-0 left-0 right-0 bg-[#133E87]/80 h-2">
                <div 
                  className="bg-white h-full transition-all duration-300"
                  style={{ width: `${progress.coverPhoto}%` }}
                />
              </div>
            )}
          </div>

          {/* Profile Photo - Overlapping */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-16">
            <div className="relative w-32 h-32 group">
              <div className="w-full h-full rounded-full border-4 border-[#F3F3E0] shadow-lg overflow-hidden bg-[#608BC1]/20">
                {data.profilePhoto ? (
                  <img 
                    src={data.profilePhoto} 
                    alt="Profil Fotoğrafı" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#608BC1]/20 to-[#133E87]/20 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-[#608BC1]/60" />
                  </div>
                )}
              </div>

              {/* Profile Photo Camera Icon */}
              <div className="absolute inset-0 rounded-full bg-[#133E87]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <label className="bg-[#133E87] hover:bg-[#608BC1] text-white p-2 rounded-full cursor-pointer transition-colors duration-300">
                  <Camera className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Profile Upload Progress */}
              {progress.profilePhoto > 0 && progress.profilePhoto < 100 && (
                <div className="absolute inset-0 rounded-full bg-[#133E87]/80 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-4 border-[#F3F3E0]/30 border-t-white animate-spin" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="px-8 pt-20 pb-8 space-y-8">
          {/* Organization Name */}
          <InputGroup
            id="name" 
            name="name" 
            label="Organizasyon İsmi"
            value={data.name} 
            onChange={handleChange}
            placeholder="Organizasyon ismi giriniz"
          />

          {/* Organization Description */}
          <TextAreaGroup
            id="description" 
            name="description" 
            label="Organizasyon Açıklaması"
            value={data.description} 
            onChange={handleChange}
            placeholder="Organizasyon hakkında kısa açıklama yazınız"
            rows={4} 
            maxLength={250} 
            showCharCount
          />

          {/* İletişim Bilgileri */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2">
              İletişim Bilgileri
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <IconInputGroup
                id="email" name="email" label="E-posta" type="email"
                icon={<Mail className="w-5 h-5 text-[#608BC1]" />}
                value={data.email} onChange={handleChange} 
                placeholder="info@example.com"
              />
              <IconInputGroup
                id="phone" name="phone" label="Telefon" type="tel"
                icon={<Phone className="w-5 h-5 text-[#608BC1]" />}
                value={data.phone} onChange={handleChange} 
                placeholder="+90 555 123 45 67"
              />
            </div>
          </div>

          {/* Website & Sosyal Medya */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2">
              Website & Sosyal Medya
            </h3>
            
            {/* Website */}
            <IconInputGroup
              id="website" name="website" label="Website"
              icon={<Link className="w-5 h-5 text-[#608BC1]" />}
              value={data.website} onChange={handleChange} type="url"
              placeholder="https://example.com"
            />

            {/* Sosyal Medya */}
            <div className="grid gap-6">
              {[
                {id:'instagram', label:'Instagram', Icon:Instagram, color:'text-pink-500', placeholder:'https://instagram.com/kullaniciadi'},
                {id:'twitter',   label:'Twitter',   Icon:Twitter,   color:'text-blue-500', placeholder:'https://twitter.com/kullaniciadi'},
                {id:'facebook',  label:'Facebook',  Icon:Facebook,  color:'text-blue-600', placeholder:'https://facebook.com/kullaniciadi'}
              ].map(({id, label, Icon, color, placeholder}) => (
                <IconInputGroup key={id}
                  id={id} name={id} label={label}
                  icon={<Icon className={`w-5 h-5 ${color}`} />}
                  value={data[id]} onChange={handleChange} 
                  type="url"
                  placeholder={placeholder}
                />
              ))}
            </div>
            <IconInputGroup
              id="googleBusinessLink" name="googleBusinessLink" label="Google İşletme Linki"
              icon={<Link className="w-5 h-5 text-green-600" />} // veya başka uygun bir ikon
              value={data.googleBusinessLink} onChange={handleChange}
              type="url"
              placeholder="https://g.co/kgs/ABCDE"
            />

          </div>
        </div>
      </div>
    </div>
  );
}