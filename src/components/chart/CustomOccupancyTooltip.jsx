// components/chart/CustomOccupancyTooltip.jsx
const CustomOccupancyTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 border border-red-600 rounded-md p-2.5 text-white">
          <p className="font-semibold m-0 mb-1">{label}</p>
          <p className="text-red-600 m-0">{`Doluluk: %${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };
  
  export default CustomOccupancyTooltip;
      