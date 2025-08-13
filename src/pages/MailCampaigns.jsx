import { useEffect, useMemo, useState } from "react";
import {
  collection,
  query,
  onSnapshot,
  updateDoc,
  doc,
  Timestamp
} from "firebase/firestore";
import { db } from "../firebase";
import { useOrganization } from "../contexts/OrganizationContext";
import { getFunctions, httpsCallable } from "firebase/functions";

import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import CampaignTypeCard from "../components/ui/CampaignTypeCard";
import CampaignTable from "../components/ui/CampaignTable";
import CampaignForm from "../components/campaigns/CampaignForm";

import { Mail, Star } from "lucide-react";
import { faEye, faPlay } from "@fortawesome/free-solid-svg-icons";
import { useSearchFilter } from "../hooks/useSearchFilter";

const MailCampaigns = () => {
  const { organizationId, loading } = useOrganization();
  const [campaigns, setCampaigns] = useState([]);
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [campaignStarted, setCampaignStarted] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt-desc");

  useEffect(() => {
    if (!organizationId || loading) return;
    const q = query(collection(db, "organizations", organizationId, "mailCampaigns"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setCampaigns(fetched);
    });
    return () => unsubscribe();
  }, [organizationId, loading]);

  const handleFormNext = () => setCampaignStarted(false);

  const handleSelect = (type) => setSelectedType(type);

  const handleContinue = () => {
    if (!selectedType) return;
    setShowTypeModal(false);
    if (selectedType === "standard") setCampaignStarted(true);
    else alert("Premium kampanya yakında...");
  };

  const handleStartCampaign = async (campaign) => {
    const ref = doc(db, "organizations", organizationId, "mailCampaigns", campaign.id);
    await updateDoc(ref, {
      status: "sending",
      sentDate: Timestamp.now(),
      deliveredCount: 0
    });

    const functions = getFunctions();
    const sendCampaignEmails = httpsCallable(functions, "sendCampaignEmails");

    try {
      await sendCampaignEmails({
        organizationId,
        campaignId: campaign.id
      });
    } catch (error) {
      console.error("Kampanya gönderimi hatası:", error);
    }
  };

  const filtered = useSearchFilter(campaigns, search, ["name", "eventName", "status"]);

  const sortedCampaigns = useMemo(() => {
    const dir = sortBy.endsWith("asc") ? 1 : -1;
    const field = sortBy.split("-")[0];
    return [...filtered].sort((a, b) => {
      const valA = a[field] ?? "";
      const valB = b[field] ?? "";
      if (field === "createdAt" || field === "sentDate") {
        return (
          (new Date(valA?.toDate?.() || valA) -
            new Date(valB?.toDate?.() || valB)) * dir
        );
      }
      return valA.localeCompare(valB) * dir;
    });
  }, [filtered, sortBy]);

  const campaignTypes = [
    {
      id: "standard",
      title: "Standart Mail Kampanyası",
      description: "Potansiyel katılımcılara e-posta gönderin.",
      icon: <Mail size={20} />,
      features: ["10.000 kişiye kadar gönderim", "Temel analiz", "Hazır şablonlar"]
    },
    {
      id: "premium",
      title: "Premium Mail Kampanyası",
      description: "Segment analizi ve otomatik gönderim.",
      icon: <Star size={20} />,
      features: ["Segment analizi", "Otomatik gönderim", "Detaylı raporlama"]
    }
  ];

  const columns = [
    { key: "name", label: "Kampanya Adı" },
    { key: "eventName", label: "Etkinlik" },
    { key: "status", label: "Durum" },
    { key: "recipients", label: "Alıcı" },
    { key: "deliveredCount", label: "Teslim" },
    {
      key: "createdAt",
      label: "Oluşturulma",
      render: (row) =>
        new Date(row.createdAt?.toDate?.() || row.createdAt).toLocaleDateString("tr-TR")
    }
  ];

  const actions = [
    {
      label: "Görüntüle",
      icon: faEye,
      onClick: (row) => console.log("Kampanya", row),
      className: "text-blue-500"
    },
    {
      label: "Gönderimi Başlat",
      icon: faPlay,
      onClick: handleStartCampaign,
      className: "text-green-500",
      disabled: (row) => row.status === "sending" || row.status === "completed"
    }
  ];

  const sortOptions = [
    { label: "İsim (A-Z)", value: "name-asc" },
    { label: "İsim (Z-A)", value: "name-desc" },
    { label: "Durum (A-Z)", value: "status-asc" },
    { label: "Durum (Z-A)", value: "status-desc" },
    { label: "Tarih (Eski)", value: "createdAt-asc" },
    { label: "Tarih (Yeni)", value: "createdAt-desc" }
  ];

  return (
    <div className="flex-1">
      <PageHeader
        title="Mail Kampanyalarım"
        actionLabel="Yeni Kampanya Oluştur"
        onAction={() => {
          setSelectedType(null);
          setShowTypeModal(true);
        }}
      />

      {showTypeModal && (
        <Modal title="Kampanya Türü Seçin" onClose={() => setShowTypeModal(false)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {campaignTypes.map((type) => (
              <CampaignTypeCard
                key={type.id}
                title={type.title}
                description={type.description}
                icon={type.icon}
                isSelected={selectedType === type.id}
                onClick={() => handleSelect(type.id)}
              />
            ))}
          </div>
          <div className="flex justify-end">
            <Button onClick={handleContinue} variant="primary" disabled={!selectedType}>
              Devam Et
            </Button>
          </div>
        </Modal>
      )}

      {campaignStarted ? (
        <CampaignForm onNext={handleFormNext} />
      ) : (
        <CampaignTable
          title={`Toplam ${sortedCampaigns.length} Kampanya`}
          columns={columns}
          data={sortedCampaigns}
          actions={actions}
          onSearch={setSearch}
          onStartCampaign={handleStartCampaign}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOptions={sortOptions}
        />
      )}
    </div>
  );
};

export default MailCampaigns;
