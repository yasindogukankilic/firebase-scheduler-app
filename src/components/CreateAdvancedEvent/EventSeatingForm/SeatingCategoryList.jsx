import { Pencil, Trash2 } from 'lucide-react';

const SeatingCategoryList = ({ categories, editCategory, deleteCategory }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full text-sm text-gray-200">
      <thead className="bg-[#1a1a1a] uppercase text-gray-400">
        <tr>
          <th className="px-4 py-2 text-left">Ad</th>
          <th className="px-4 py-2 text-left">Fiyat</th>
          <th className="px-4 py-2 text-left">Kontenjan</th>
          <th className="px-4 py-2">İşlem</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((c) => (
          <tr key={c.id} className="border-b border-gray-800 hover:bg-[#181818]">
            <td className="px-4 py-2">{c.name}</td>
            <td className="px-4 py-2">{c.price}₺</td>
            <td className="px-4 py-2">{c.capacity}</td>
            <td className="px-4 py-2 flex gap-3 justify-center">
              <button onClick={() => editCategory(c)} className="text-yellow-400 hover:text-yellow-300">
                <Pencil size={18} />
              </button>
              <button onClick={() => deleteCategory(c.id)} className="text-red-500 hover:text-red-400">
                <Trash2 size={18} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default SeatingCategoryList;
