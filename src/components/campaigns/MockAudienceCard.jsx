const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const MockAudienceCard = ({ segments }) => {
  const gender = segments["Cinsiyet"]?.[0] || "Kadın";
  const ageGroup = getRandomItem(segments["Yaş Grubu"] || ["25-33"]);
  const tags = segments["İlgi Alanları"] || ["Spor"];
  const category = segments["Etkinlik Kategorisi"]?.[0] || "Yoga";
  const katilim = segments["Katılım Yönelimi"]?.[0] || "İlk Katılımcılar";

  const name = gender === "Erkek" ? "Mehmet Y." : "Gamze K.";
  const age = ageGroup.includes("18") ? 22 : ageGroup.includes("25") ? 28 : 35;
  const avatar = gender === "Erkek"
    ? "https://randomuser.me/api/portraits/men/32.jpg"
    : "https://randomuser.me/api/portraits/women/44.jpg";

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-white flex items-center gap-4">
      <img src={avatar} alt="avatar" className="w-16 h-16 rounded-full border border-gray-600" />
      <div>
        <h4 className="text-lg font-semibold">{name}</h4>
        <p className="text-gray-400 text-sm mb-1">{age} yaşında, {gender.toLowerCase()}</p>
        <p className="text-gray-300 text-sm">
          <span className="font-medium">{category}</span> etkinliğine {katilim.toLowerCase()} olarak katılmış.<br />
          İlgi alanları: {tags.join(", ").toLowerCase()}.
        </p>
      </div>
    </div>
  );
};

export default MockAudienceCard;
