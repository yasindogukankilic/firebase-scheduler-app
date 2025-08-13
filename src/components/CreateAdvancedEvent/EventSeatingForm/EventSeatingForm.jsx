import { useEffect, useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../firebase';

import { PageLayout, ContentSection } from '../../ui/Profile/PageLayout';
import MediaUploadBlock from '../../ui/Profile/MediaUploadBlock';
import InputGroup       from '../../ui/Profile/InputGroup';
import TextAreaGroup    from '../../ui/Profile/TextAreaGroup';
import SeatingCategoryList from './SeatingCategoryList';

import { useOrganization } from '../../../contexts/OrganizationContext';
import { uploadOrgImage } from '../../../lib/firebaseHelpers.ts';

/* ------------------------------------------------------------------ */
export default function EventSeatingForm({
  formData = {},
  updateFormData,
  organizationId,
  eventId,
}) {
  /* ---------- orgId ------------------------------------------------- */
  const { organizationId: ctxId } = useOrganization();
  const orgId = organizationId || ctxId;

  /* ---------- State ------------------------------------------------- */
  const [seatingImage, setSeatingImage] = useState(null);
  const [progress,     setProgress]     = useState(0);

  const [categories, setCategories] = useState([
    { id: Date.now(), name: 'Kategori 1', price: '', capacity: '', desc: '' },
  ]);

  /* ---------- Prop → State senkronizasyon -------------------------- */
  useEffect(() => {
    if (formData.seatingPlanUrl) {
      setSeatingImage({ url: formData.seatingPlanUrl, type: 'image' });
    }
    if (formData.ticketCategories?.length) {
      setCategories(formData.ticketCategories);
    }
  }, [formData.seatingPlanUrl, formData.ticketCategories]);

  /* ---------- Controlled inputs ------------------------------------ */
  const [name, setName]       = useState('');
  const [price, setPrice]     = useState('');
  const [capacity, setCap]    = useState('');
  const [desc, setDesc]       = useState('');
  const [editingId, setEdit]  = useState(null);
  const [err, setErr]         = useState('');

  /* ---------- Up-sync helper --------------------------------------- */
  const pushUp = (img = seatingImage, cats = categories) => {
    const list = cats && Array.isArray(cats) ? cats : categories;

    updateFormData({
      seatingPlanUrl: img?.url || '',
      ticketCategories: list.map((c) => ({
        name: c.name,
        price: Number(c.price),
        capacity: Number(c.capacity),
        sold: c.sold || 0,
        desc: c.desc || '',
      })),
    });
  };

  /* ---------- Firestore patch helper ------------------------------- */
  const patchFirestore = async (dataPatch) => {
    if (!orgId || !eventId) return;
    try {
      await updateDoc(
        doc(db, `organizations/${orgId}/events/${eventId}`),
        { ...dataPatch, updatedAt: new Date() }
      );
    } catch (e) {
      // Sessiz geç; ana "Kaydet ve Yayınla" zaten merge yapacak
      console.warn('Firestore patch hatası:', e);
    }
  };

  /* ---------- Upload ------------------------------------------------ */
  const handleUpload = async (file) => {
    if (!file?.type.startsWith('image/')) {
      return alert('Lütfen PNG/JPG formatında bir resim seçin.');
    }
    const temp = { url: URL.createObjectURL(file), type: 'image' };
    setSeatingImage(temp);

    const url = await uploadOrgImage(
      orgId,
      file,
      `events/${eventId}/seating`,
      (pct) => setProgress(pct)
    );

    const img = { url, type: 'image' };
    setProgress(0);
    setSeatingImage(img);
    pushUp(img);                 // üst forma gönder

    /* 🔴 Firestore'a hemen yaz */
    await patchFirestore({ seatingPlanUrl: url });
  };

  /* ---------- Kategori ekle / güncelle ----------------------------- */
  const saveCat = async () => {
    if (!name || !price || !capacity) {
      return setErr('Ad, fiyat ve kontenjan gereklidir');
    }
    const list = editingId
      ? categories.map((c) =>
          c.id === editingId ? { ...c, name, price, capacity, desc } : c
        )
      : [...categories, { id: Date.now(), name, price, capacity, desc }];

    setCategories(list);
    pushUp(null, list);

    // Firestore'a hemen yaz
    await patchFirestore({ ticketCategories: pushUp.toString && list });

    // temizle
    setName(''); setPrice(''); setCap(''); setDesc('');
    setEdit(null); setErr('');
  };

  const editCat   = (c) => { setName(c.name); setPrice(c.price); setCap(c.capacity); setDesc(c.desc || ''); setEdit(c.id); };
  const deleteCat = async (id) => {
    if (categories.length <= 1) return setErr('En az bir kategori olmalı');
    const list = categories.filter((c) => c.id !== id);
    setCategories(list);
    pushUp(null, list);
    if (editingId === id) setEdit(null);

    await patchFirestore({ ticketCategories: list });
  };

  /* ---------- UI --------------------------------------------------- */
  return (
    <PageLayout
      title="Oturma Düzeni"
      description="Salon planı ve bilet kategorileri"
    >
      {/* Salon planı */}
      <ContentSection>
        <MediaUploadBlock
          title="Salon Planı"
          description="PNG / JPG dosyası yükleyin"
          type="image"
          compact
          media={seatingImage}
          progress={progress}
          onUpload={(e) => handleUpload(e.target.files[0])}
          onRemove={async () => {
            setSeatingImage(null);
            pushUp(null, null);
            await patchFirestore({ seatingPlanUrl: '' });
          }}
        />
      </ContentSection>

      {/* Kategori formu */}
      <ContentSection>
        <h3 className="text-lg font-medium text-white mb-4">Oturma Kategorileri</h3>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <InputGroup
            id="catName"
            label="Kategori Adı"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <InputGroup
            id="catPrice"
            label="Fiyat (₺)"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9.]/g, ''))}
          />
          <InputGroup
            id="catCap"
            label="Kontenjan"
            value={capacity}
            onChange={(e) => setCap(e.target.value.replace(/[^0-9]/g, ''))}
          />
        </div>

        <TextAreaGroup
          id="catDesc"
          label="Açıklama (opsiyonel)"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={2}
        />

        {err && <p className="text-sm text-red-600 mt-2">{err}</p>}

        <div className="flex justify-end mt-3">
          <button
            type="button"
            onClick={saveCat}
            className="bg-red-600 hover:bg-red-700 text-white py-2.5 px-6 rounded-md"
          >
            {editingId ? 'Güncelle' : 'Ekle'}
          </button>
        </div>
      </ContentSection>

      {/* Kategori listesi */}
      <ContentSection>
        <SeatingCategoryList
          categories={categories}
          editCategory={editCat}
          deleteCategory={deleteCat}
        />
      </ContentSection>
    </PageLayout>
  );
}
