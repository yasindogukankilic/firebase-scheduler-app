import { FaPlus, FaTimes } from 'react-icons/fa';

/* instructors: [{id,name,avatar}], selected: [{id,name}] */
export default function InstructorSelector({
  instructors = [],
  selected    = [],
  onAdd,
  onRemove,
  disabled,
}) {
  return (
    <div className="space-y-3">
      {/* ───────── Tüm eğitmenler ───────── */}
      <div>
        <h4 className="text-white font-medium mb-2">Eğitmenler</h4>
        <ul className="max-h-56 overflow-y-auto divide-y divide-gray-800 border border-gray-700 rounded-lg">
          {instructors.map((ins) => (
            <li
              key={`avail-${ins.id}`}                      
              className="flex items-center justify-between px-4 py-2 hover:bg-[#181818]"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-red-600/20 flex items-center justify-center text-red-400 font-semibold">
                  {ins.avatar}
                </span>
                <span>{ins.name || ins.id}</span>
              </div>

              <button
                disabled={disabled}
                onClick={() => onAdd(ins)}
                className="text-green-500 hover:text-green-400 disabled:opacity-40"
              >
                <FaPlus />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ───────── Seçilmiş eğitmenler ───────── */}
      <div>
        <h4 className="text-white font-medium mb-2">Seçilen Eğitmenler</h4>
        <ul className="flex flex-wrap gap-2">
          {selected.map((ins) => (
            <li
              key={`sel-${ins.id}`}                      
              className="flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-lg"
            >
              <span>{ins.name || ins.id}</span>
              <button
                onClick={() => onRemove(ins.id)}
                className="text-red-500 hover:text-red-400"
              >
                <FaTimes size={12} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
