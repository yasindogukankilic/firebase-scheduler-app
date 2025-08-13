// Şube seçim kutusu – <select>
export default function BranchSelector({ branches = [], value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1">
        Şube Seçin
      </label>

      <select
        value={value}
        onChange={onChange}
        className="w-full bg-[#111] border border-gray-700 rounded-lg px-4 py-2 text-white"
      >
        <option value="">Şube seçiniz…</option>
        {branches.map((b) => (
          <option key={b.id} value={b.id}>   {/* 🔑 benzersiz */}
            {b.name}
          </option>
        ))}
      </select>
    </div>
  );
}
