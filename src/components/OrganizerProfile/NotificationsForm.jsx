// NotificationsForm.jsx
import { useEffect, useState } from 'react';
import { MessageSquare, Mail, Send, Bell, CheckCircle, Edit, Calendar } from 'lucide-react';
import Button from '../ui/Button';
import { useOrganization } from '../../contexts/OrganizationContext';
import { getOrg, updateOrg } from '../../lib/firebaseHelpers.ts';

export default function NotificationsForm({ onSaveRef }) {
  const { organizationId } = useOrganization();

  const [data, setData] = useState({
    messageChannel: 'sms', // 'sms', 'email', 'whatsapp'
    sendAppointmentCreated: true,
    sendAppointmentUpdated: true,
    sendAppointmentReminder: true
  });

  const [saving, setSaving] = useState(false);

  /* --------- Firestore'den mevcut veriyi çek -------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    getOrg(organizationId).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setData({
          messageChannel: d.notifications?.messageChannel || 'sms',
          sendAppointmentCreated: d.notifications?.sendAppointmentCreated ?? true,
          sendAppointmentUpdated: d.notifications?.sendAppointmentUpdated ?? true,
          sendAppointmentReminder: d.notifications?.sendAppointmentReminder ?? true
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
  };


  const channels = [
    {
      value: 'sms',
      label: 'SMS',
      icon: <MessageSquare className="w-5 h-5" />,
      description: 'Telefon numarasına kısa mesaj gönderimi'
    },
    {
      value: 'email',
      label: 'E-posta',
      icon: <Mail className="w-5 h-5" />,
      description: 'E-posta adresine bildirim gönderimi'
    },
    {
      value: 'whatsapp',
      label: 'WhatsApp',
      icon: <Send className="w-5 h-5" />,
      description: 'WhatsApp üzerinden mesaj gönderimi'
    }
  ];

  const notificationOptions = [
    {
      key: 'sendAppointmentCreated',
      label: 'Randevu Oluşturulduğunda Müşteriye Otomatik Mesaj Gönderilsin mi?',
      icon: <CheckCircle className="w-5 h-5" />,
      description: 'Yeni randevu alındığında müşteriye onay mesajı gönderilir'
    },
    {
      key: 'sendAppointmentUpdated',
      label: 'Randevu Güncellendiğinde Bilgi Mesajı Gönderilsin mi?',
      icon: <Edit className="w-5 h-5" />,
      description: 'Randevu saati veya detayları değiştiğinde bilgilendirme yapılır'
    },
    {
      key: 'sendAppointmentReminder',
      label: 'Randevu Hatırlatma Mesajı Gönderilsin mi?',
      icon: <Calendar className="w-5 h-5" />,
      description: 'Randevu öncesinde hatırlatma mesajı gönderilir'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Mesaj Kanalı Seçimi */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Mesaj Kanalı
        </h3>
        
        <div>
          <h4 className="font-medium text-[#133E87] mb-4">
            Mesajlar Hangi Kanal Üzerinden Gönderilsin?
          </h4>
          <div className="grid gap-4">
            {channels.map((channel) => (
              <label
                key={channel.value}
                className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  data.messageChannel === channel.value
                    ? 'border-[#133E87] bg-[#133E87]/5'
                    : 'border-[#608BC1]/30 hover:border-[#608BC1] hover:bg-[#608BC1]/5'
                }`}
              >
                <input
                  type="radio"
                  name="messageChannel"
                  value={channel.value}
                  checked={data.messageChannel === channel.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="flex items-center gap-4 w-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    data.messageChannel === channel.value
                      ? 'bg-[#133E87] text-white'
                      : 'bg-[#608BC1]/10 text-[#608BC1]'
                  }`}>
                    {channel.icon}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-[#133E87] mb-1">
                      {channel.label}
                    </h5>
                    <p className="text-[#608BC1] text-sm">
                      {channel.description}
                    </p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    data.messageChannel === channel.value
                      ? 'border-[#133E87] bg-[#133E87]'
                      : 'border-[#608BC1]/50'
                  }`}>
                    {data.messageChannel === channel.value && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-[3px]" />
                    )}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Bildirim Ayarları */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Otomatik Bildirimler
        </h3>
        
        <div className="space-y-4">
          {notificationOptions.map((option) => (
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
    </div>
  );
}