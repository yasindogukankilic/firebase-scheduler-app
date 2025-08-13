// components/ui/EventInfoBox.jsx
const EventInfoBox = ({ event }) => (
    <div className="bg-black border border-gray-800 rounded-lg p-4 mb-8 text-left">
      <div className="flex justify-between mb-2.5">
        <span className="text-gray-400 font-medium">Etkinlik Tarihi:</span>
        <span className="text-white">{event.date}</span>
      </div>
      <div className="flex justify-between mb-2.5">
        <span className="text-gray-400 font-medium">Konum:</span>
        <span className="text-white">{event.location}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-400 font-medium">Satılan Bilet:</span>
        <span className="text-white">{event.ticketsSold} / {event.totalTickets}</span>
      </div>
    </div>
  );
  
  export default EventInfoBox;
  