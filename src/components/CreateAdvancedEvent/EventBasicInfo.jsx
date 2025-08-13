import { useEffect, useState } from 'react';
import InputGroup from '../ui/InputGroup';
import SelectGroup from '../ui/SelectGroup';
import TextAreaGroup from '../ui/TextAreaGroup';
import TagInput from '../common/TagInput';
import ButtonTypeSelector from '../common/ButtonTypeSelector';
import { FaTicketAlt, FaCalendarCheck, FaUsers, FaDesktop } from 'react-icons/fa';

const EventBasicInfo = ({ formData, updateFormData }) => {
  const [eventName, setEventName] = useState(formData?.eventName || '');
  const [description, setDescription] = useState(formData?.description || '');
  const [category, setCategory] = useState(formData?.category || '');
  const [tags, setTags] = useState(formData?.tags || []);

  const resolveInitialButtonType = (type) => {
    switch (type?.toLowerCase()) {
      case 'online': return 'online';
      case 'ücretli': return 'ticket';
      case 'rezervasyon': return 'reservation';
      default: return 'free';
    }
  };

  const [buttonType, setButtonType] = useState(resolveInitialButtonType(formData?.type));

  const resolveType = (btnType) => {
    switch (btnType) {
      case 'ticket': return 'Ücretli';
      case 'reservation': return 'Rezervasyon';
      case 'online': return 'Online';
      default: return 'Ücretsiz';
    }
  };

  useEffect(() => {
    const type = resolveType(buttonType);

    console.log('📤 updateFormData() gönderiliyor:', {
      eventName,
      description,
      category,
      tags,
      buttonType,
      type,
    });

    updateFormData({
      eventName,
      description,
      category,
      tags,
      buttonType,
      ticketRequired: buttonType === 'ticket',
      reservationRequired: buttonType === 'reservation',
      onlineRequired: buttonType === 'online',
      type,
    });
  }, [eventName, description, category, tags, buttonType]);

  const categories = ['Spor', 'Müzik', 'Atölye ve Workshop', 'Stand-up', 'Aile'];

  const buttonTypes = [
    {
      id: 'ticket',
      name: 'Bilet Al',
      icon: <FaTicketAlt />,
      color: 'bg-red-600',
      description: 'Etkinlik bilet ile katılıma açıktır.',
    },
    {
      id: 'reservation',
      name: 'Rezervasyon Yap',
      icon: <FaCalendarCheck />,
      color: 'bg-blue-600',
      description: 'Etkinlik rezervasyon ile katılıma açıktır.',
    },
    {
      id: 'online',
      name: 'Online Katıl',
      icon: <FaDesktop />,
      color: 'bg-purple-600',
      description: 'Etkinlik online olarak katılıma açıktır.',
    },
    {
      id: 'free',
      name: 'Ücretsiz Katıl',
      icon: <FaUsers />,
      color: 'bg-green-600',
      description: 'Etkinlik ücretsizdir.',
    },
  ];

  return (
    <div className="space-y-6">
      <InputGroup
        id="eventName"
        label="Etkinlik Adı"
        value={eventName}
        onChange={(e) => setEventName(e.target.value)}
        placeholder="Yoga Kampı"
      />
      <SelectGroup
        id="category"
        label="Kategori"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={categories}
      />
      <TextAreaGroup
        id="description"
        label="Açıklama"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Etkinlik açıklamasını girin…"
        rows={4}
        maxLength={1000}
        showCharCount
      />
      <ButtonTypeSelector
        options={buttonTypes}
        selected={buttonType}
        onChange={setButtonType}
      />
      <TagInput tags={tags} setTags={setTags} />
    </div>
  );
};

export default EventBasicInfo;
