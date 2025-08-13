// components/ui/InfoCard.js
const InfoCard = ({ title, value }) => (
    <div className="bg-black rounded-lg p-4 text-center border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium m-0 mb-2">{title}</h3>
      <p className="text-white text-2xl font-semibold m-0">{value}</p>
    </div>
  );
  
  export default InfoCard;
  