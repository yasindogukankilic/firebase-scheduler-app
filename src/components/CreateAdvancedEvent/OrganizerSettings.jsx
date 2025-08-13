import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';

import { PageLayout, ContentSection } from '../ui/Profile/PageLayout';
import BranchSelector     from '../ui/BranchSelector';
import InstructorSelector from '../ui/InstructorSelector';

import { useOrganization } from '../../contexts/OrganizationContext';

export default function OrganizerSettings({
  formData = {},
  updateFormData,
  showLayout = true,
}) {
  const { organizationId } = useOrganization();

  /* ───────── State ───────── */
  const [branches,            setBranches]            = useState([]);
  const [instructors,         setInstructors]         = useState([]);  // şubedeki tüm eğitmenler
  const [selectedBranchId,    setSelectedBranchId]    = useState(formData.branchId || '');
  const [selectedInstructors, setSelectedInstructors] = useState(
    formData.instructors || []            // başta id dizisi olabilir
  );

  /* ───────── Şube dinleyicisi ───────── */
  useEffect(() => {
    if (!organizationId) return;
    return onSnapshot(
      collection(db, `organizations/${organizationId}/branches`),
      (snap) => setBranches(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, [organizationId]);

  /* ───────── Eğitmen dinleyicisi (şube bazlı) ───────── */
  useEffect(() => {
    if (!organizationId || !selectedBranchId) {
      setInstructors([]);
      return;
    }
    const unsub = onSnapshot(
      collection(
        db,
        `organizations/${organizationId}/branches/${selectedBranchId}/artists`
      ),
      (snap) =>
        setInstructors(
          snap.docs.map((d) => ({
            id:     d.id,
            name:   d.data().name || '',
            avatar: d.data().name?.charAt(0).toUpperCase() || 'A',
            role:   'Eğitmen/Sanatçı',
            ...d.data(),
          }))
        )
    );
    return unsub;
  }, [organizationId, selectedBranchId]);

  /* ───────── ID → {id,name} dönüştür ─────────
     Düzenleme modunda Firestore sadece ["id1","id2"] gönderir */
  useEffect(() => {
    if (
      !selectedInstructors.length ||
      (selectedInstructors[0].name && typeof selectedInstructors[0] === 'object')
    )
      return; // zaten tam obje

    const full = selectedInstructors.map((item) => {
      const id = typeof item === 'string' ? item : item.id;
      const match = instructors.find((i) => i.id === id);
      return match ? { id: match.id, name: match.name } : { id, name: '' };
    });
    setSelectedInstructors(full);
  }, [instructors]); // eğitmenler Firestore’dan geldiğinde tetiklenir

  /* ───────── Form verisini yukarı ile paylaş ───────── */
  useEffect(() => {
    const branch = branches.find((b) => b.id === selectedBranchId);
    updateFormData({
      branchId:   selectedBranchId,
      branchName: branch?.name || '',
      instructors: selectedInstructors,
    });
  }, [selectedBranchId, selectedInstructors, branches]);

  /* ───────── Handler’lar ───────── */
  const handleAddInstructor = (ins) => {
    if (!selectedInstructors.some((i) => i.id === ins.id)) {
      setSelectedInstructors((prev) => [...prev, { id: ins.id, name: ins.name }]);
    }
  };
  const handleRemoveInstructor = (id) =>
    setSelectedInstructors((prev) => prev.filter((i) => i.id !== id));

  /* ───────── UI ───────── */
  const inner = (
    <div className="flex flex-col gap-6">
      <BranchSelector
        branches={branches}
        value={selectedBranchId}
        onChange={(e) => setSelectedBranchId(e.target.value)}
      />

      <InstructorSelector
        instructors={instructors}
        selected={selectedInstructors}
        onAdd={handleAddInstructor}
        onRemove={handleRemoveInstructor}
        disabled={!selectedBranchId}
      />
    </div>
  );

  if (!showLayout) return inner;

  return (
    <PageLayout
      title="Organizatör Ayarları"
      description="Şube ve eğitmen seçimi"
    >
      <ContentSection>{inner}</ContentSection>
    </PageLayout>
  );
}
