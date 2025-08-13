// components/ui/StatusBadge.jsx
const StatusBadge = ({ status }) => {
    const color = {
      'Aktif': 'bg-green-900/20 text-green-500',
      'İade İsteği': 'bg-yellow-900/20 text-yellow-500',
      'İade Edildi': 'bg-red-900/20 text-red-500'
    }[status] || 'bg-gray-900/20 text-gray-400';
  
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${color}`}>
        {status}
      </span>
    );
  };
  
  export default StatusBadge;
  