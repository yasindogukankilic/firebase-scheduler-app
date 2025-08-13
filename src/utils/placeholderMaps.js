/* ------------------------------------------------------------------
   Placeholder eşleştirmelerini tek yerde tutup dışa aktaran yardımcı
   (EVENT kavramı kaldırılmış – yalnızca SERVICE)
   ------------------------------------------------------------------ */
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

/*  FIREBASE ► ORGANIZATION alanları  */
export const ORG_FIELD_MAP = {
  '{{ORG_LOGO}}'   : org => org.profilePhoto?.url        ?? '',
  '{{ORG_NAME}}'   : org => org.name                     ?? '',
  '{{ORG_ADDRESS}}': org => org.address                  ?? '',
  '{{ORG_WEBSITE}}': org => org.website                  ?? '',
  '{{ORG_FB}}'     : org => org.socials?.facebook        ?? '#',
  '{{ORG_IG}}'     : org => org.socials?.instagram       ?? '#',
  '{{ORG_YT}}'     : org => org.socials?.youtube         ?? '#',
};

/*  FIREBASE ► SERVICE alanlarını “EVENT” placeholder’larına yazıyoruz  */
export const PLACEHOLDER_MAP_SERVICE = {
  '{{EVENT_DATE}}'    : () => '',
  '{{EVENT_TIME}}'    : () => '',

  '{{EVENT_VENUE}}'   : s => s.branchName    ?? '',
  '{{EVENT_LOCATION}}': s => s.branchAddress ?? '',

  '{{EVENT_CTA_URL}}' : s => s.bookingUrl    ?? '#',
  '{{EVENT_CTA_TEXT}}': s =>
      s.price && Number(s.price) > 0 ? 'RANDEVU AL' : 'BİLGİ AL',

  '{{TICKET_PRICE}}'  : s =>
      s.price
        ? Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
            .format(s.price)
        : '',
};

/* ------------------------------------------------------------
   Firestore’dan ORGANIZATION + SERVICE verisini okuyup tek map döner
   ------------------------------------------------------------ */
export async function buildPlaceholderMapFirebase(organizationId, serviceId = null) {
  if (!organizationId) return {};

  /* --- Organization --- */
  const orgSnap = await getDoc(doc(db, 'organizations', organizationId));
  const orgData = orgSnap.exists() ? orgSnap.data() : {};

  /* --- Service (isteğe bağlı) --- */
  let svcData = {};
  if (serviceId) {
    const svcSnap = await getDoc(
      doc(db, 'organizations', organizationId, 'services', serviceId)
    );
    svcData = svcSnap.exists() ? svcSnap.data() : {};
  }

  /* --- Branch (hizmet.branchId varsa) --- */
  if (svcData.branchId) {
    const brSnap = await getDoc(
      doc(db, 'organizations', organizationId, 'branches', svcData.branchId)
    );
    if (brSnap.exists()) {
      const br = brSnap.data();
      svcData.branchName    = br.name    ?? svcData.branchName;
      svcData.branchAddress = br.address ?? svcData.branchAddress;
    }
  }

  /* --- Haritayı inşa et --- */
  const map = {};

  Object.entries(ORG_FIELD_MAP).forEach(([ph, fn])        => { map[ph] = fn(orgData); });
  Object.entries(PLACEHOLDER_MAP_SERVICE).forEach(([ph,fn]) => { map[ph] = fn(svcData); });

  // Unsubscribe URL (org kökünde tutuluyor)
  map['{{UNSUBSCRIBE_URL}}'] = orgData.unsubscribeUrl ?? '#';

  return map;
}
