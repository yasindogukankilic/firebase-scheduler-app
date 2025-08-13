// 📄 components/ui/TimeFilterButtons.js

const TimeFilterButtons = ({ selected, onChange, options }) => {
  const defaultOptions = [
    { label: 'Son Ay', value: 'month' },
    { label: 'Son Yıl', value: 'year' },
    { label: 'Tüm Zamanlar', value: 'all' },
  ];

  const opts = options || defaultOptions;

  return (
    <div className="flex justify-center gap-4 flex-col md:flex-row">
      {opts.map((opt) => (
        <button
          key={opt.value}
          className={`bg-black text-white border border-gray-800 rounded-md py-2 px-4 text-sm cursor-pointer transition duration-200 hover:bg-gray-900 ${
            selected === opt.value ? 'bg-red-600 border-red-600 font-medium' : ''
          }`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

export default TimeFilterButtons;
