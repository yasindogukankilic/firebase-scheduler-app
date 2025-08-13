import { useState, useEffect } from "react";
import clsx from "clsx"; // npm install clsx
import MockAudienceCard from "./MockAudienceCard"; // en üste ekle

const CATEGORIES = [
  {
    title: "Katılım Yönelimi",
    options: ["İlk Katılımcılar", "Pasif Katılımcılar", "Son Katılımcılar"],
  },
  {
    title: "Cinsiyet",
    options: ["Kadın", "Erkek", "Belirtilmemiş"],
  },
  {
    title: "Yaş Grubu",
    options: ["18-24", "25-33", "34-48", "48 ve üzeri"],
  },
  {
    title: "İlgi Alanları",
    options: ["Spor", "Müzik", "Teknoloji", "Sanat"],
  },
  {
    title: "Etkinlik Kategorisi",
    options: ["Yoga", "Konser", "Sanat Galerisi"],
  },
];

const generatePreviewText = (segments) => {
  const parts = [];

  if (segments["Katılım Yönelimi"]?.length) {
    parts.push(
      `son zamanlarda etkinliklerinize ${segments["Katılım Yönelimi"]
        .join(", ")
        .toLowerCase()}`
    );
  }

  if (segments["İlgi Alanları"]?.length) {
    parts.push(
      `ilgi alanı ${segments["İlgi Alanları"].join(", ").toLowerCase()} olan`
    );
  }

  if (segments["Etkinlik Kategorisi"]?.length) {
    parts.push(
      `${segments["Etkinlik Kategorisi"]
        .join(", ")
        .toLowerCase()} ile ilgilenen`
    );
  }

  if (segments["Yaş Grubu"]?.length) {
    parts.push(
      `genç (yaş grubu: ${segments["Yaş Grubu"].join(" / ")})`
    );
  }

  if (segments["Cinsiyet"]?.length === 1) {
    parts.push(`${segments["Cinsiyet"][0].toLowerCase()} bir kişi`);
  } else if (segments["Cinsiyet"]?.length > 1) {
    parts.push("katılımcılar");
  }

  if (parts.length === 0) {
    return "Henüz bir hedef kitle seçilmedi.";
  }

  return `Siz, ${parts.join(", ")}'nın etkinliğinizden haberdar edilmesini hedefliyorsunuz.`;
};

const AudienceSelector = ({ selected = {}, onChange }) => {
  const [localSelected, setLocalSelected] = useState(selected);
  const [preview, setPreview] = useState("");

  const toggleOption = (category, option) => {
    const current = localSelected[category] || [];
    const updated = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];

    const newSelected = {
      ...localSelected,
      [category]: updated,
    };

    setLocalSelected(newSelected);
    onChange?.(newSelected);
  };

  useEffect(() => {
    setPreview(generatePreviewText(localSelected));
  }, [localSelected]);

  return (
    <div className="space-y-6">
      {CATEGORIES.map(({ title, options }) => (
        <div key={title}>
          <h3 className="text-white font-semibold mb-2">{title}</h3>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => {
              const isActive = localSelected[title]?.includes(option);
              return (
                <button
                  key={option}
                  onClick={() => toggleOption(title, option)}
                  className={clsx(
                    "px-4 py-2 rounded-lg border transition text-sm",
                    isActive
                      ? "bg-red-600 border-red-600 text-white"
                      : "bg-black border-gray-700 text-gray-300 hover:border-gray-500"
                  )}
                >
                  {option}
                </button>
              );
            })}
            
          </div>
        </div>
      ))}

      {/* Özet metin kutusu */}
      <div className="bg-gray-900 border border-gray-700 text-gray-300 p-4 rounded-lg mt-6 text-sm leading-relaxed">
        {preview}

        {/* Mock profil */}
        <div className="mt-4">
          <h4 className="text-white font-medium mb-2">Örnek Katılımcı Profili</h4>
          <MockAudienceCard segments={localSelected} />
        </div>
      </div>
    </div>
  );
};

export default AudienceSelector;
