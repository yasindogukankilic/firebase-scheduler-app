// Sertifika türleri (sabit tanım)
export const certificateTypes = [
  { value: "Katılım", label: "Katılım Sertifikası" },
  { value: "Başarı", label: "Başarı Sertifikası" },
  { value: "Tamamlama", label: "Tamamlama Sertifikası" },
  { value: "Özel", label: "Özel Sertifika" }
];

// Yardımcı: Tür değerinden etiket döner
export const getCertificateTypeLabel = (type) => {
  const certType = certificateTypes.find(t => t.value === type);
  return certType ? certType.label : type;
};
