// src/components/CreateAdvancedEvent/EventMediaUploader.jsx
import { useEffect } from 'react';
import { PageLayout, ContentSection } from '../ui/Profile/PageLayout';
import MediaUploadBlock from '../ui/Profile/MediaUploadBlock';
import { useMediaUpload } from '../../hooks/useMediaUpload';

export default function EventMediaUploader({ eventId, formData, updateFormData }) {
  /* ---------- Simgeler --------------------------------------------------- */
  const {
    media: eventIcon,
    handleUpload: uploadIcon,
    handleRemove: removeIcon
  } = useMediaUpload(formData?.eventIcon || null, false, eventId ? `events/${eventId}/icon` : null);

  /* ---------- Banner ------------------------------------------------------ */
  const {
    media: eventBanner,
    handleUpload: uploadBanner,
    handleRemove: removeBanner
  } = useMediaUpload(formData?.eventBanner || null, false, eventId ? `events/${eventId}/banner` : null);

  /* ---------- Galeri (çoklu) --------------------------------------------- */
  const {
    media: gallery,
    handleUpload: uploadGallery,
    handleRemove: removeGallery
  } = useMediaUpload(formData?.gallery || [], true, eventId ? `events/${eventId}/gallery` : null);

  /* ---------- Form verisini üst bileşene yaz ----------------------------- */
  useEffect(() => {
    updateFormData({
      eventIcon,
      eventBanner,
      gallery
    });
  }, [eventIcon, eventBanner, gallery]);

  /* ---------- UI --------------------------------------------------------- */
  return (
    <PageLayout
      title="Medya Yükleme"
      description="Etkinliğin simgesini, kapak görselini ve galerisini yükleyin"
    >
      {/* Simgesi */}
      <ContentSection>
        <MediaUploadBlock
          title="Etkinlik Simgesi"
          description="1:1 oranlı PNG/JPG simgesi yükleyin"
          type="image"
          compact
          media={eventIcon}
          onUpload={uploadIcon}
          onRemove={removeIcon}
          preview
        />
      </ContentSection>

      {/* Banner */}
      <ContentSection>
        <MediaUploadBlock
          title="Banner / Kapak"
          description="16:9 oranlı kapak görseli veya video yükleyin"
          type="image/video"
          compact
          media={eventBanner}
          onUpload={uploadBanner}
          onRemove={removeBanner}
          preview
        />
      </ContentSection>

      {/* Galeri */}
      <ContentSection>
        <MediaUploadBlock
          title="Etkinlik Galerisi"
          description="Etkinlikten en fazla 5 görsel/video yükleyin"
          type="gallery"
          media={gallery}
          onUpload={uploadGallery}
          onRemove={removeGallery}
          multiple
          preview
        />
      </ContentSection>
    </PageLayout>
  );
}
