// Table.jsx
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';

const Table = ({
  title = '',
  searchPlaceholder = 'Ara...',
  onSearch,
  columns = [],
  data = [],
  actions = [],
  headerAction = null,
  className = '',
  // Inline editing props
  editingId = null,
  editableRowComponent: EditableRowComponent = null,
  onSaveEdit,
  onCancelEdit,
  // Filter props
  filterOptions = [],
  selectedFilter = '',
  onFilterChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (onSearch) onSearch(value);
  };

  return (
    <div className={`bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl shadow-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 gap-4 border-b border-[#608BC1]/20">
        <div className="flex items-center justify-between w-full">
          {title && (
            <h3 className="text-lg font-semibold text-[#133E87]">
              {title}
            </h3>
          )}
          
          <div className="flex items-center gap-4">
            {/* Filtre */}
            {filterOptions.length > 0 && (
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#608BC1] w-4 h-4" />
                <select
                  value={selectedFilter}
                  onChange={(e) => onFilterChange && onFilterChange(e.target.value)}
                  className="pl-10 pr-8 py-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300 appearance-none w-48"
                >
                  {filterOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {onSearch && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#608BC1] w-4 h-4" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full md:w-64 px-4 py-2 pl-10 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
                />
              </div>
            )}
            
            {headerAction && (
              <div className="flex-shrink-0">
                {headerAction}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#608BC1]/5">
              {columns.map((col) => (
                <th key={col.key} className="py-4 px-6 text-left text-sm font-semibold text-[#133E87]">
                  {col.label}
                </th>
              ))}
              {actions.length > 0 && (
                <th className="py-4 px-6 text-center text-sm font-semibold text-[#133E87]">
                  İşlemler
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions.length > 0 ? 1 : 0)}
                  className="py-12 px-6 text-center text-[#608BC1]"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-[#608BC1]/10 rounded-full flex items-center justify-center">
                      <Search className="w-6 h-6 text-[#608BC1]" />
                    </div>
                    <span>Kayıt bulunamadı</span>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, index) => {
                // Eğer bu satır düzenleme modundaysa, EditableRowComponent kullan
                const isEditing = editingId === row.id;
                
                return (
                  <tr 
                    key={row.id || index} 
                    className="border-t border-[#608BC1]/10 hover:bg-[#608BC1]/5 transition-colors duration-200"
                  >
                    {isEditing && EditableRowComponent ? (
                      // Düzenleme modu
                      <EditableRowComponent
                        row={row}
                        columns={columns}
                        onSave={onSaveEdit}
                        onCancel={onCancelEdit}
                      />
                    ) : (
                      // Normal görüntüleme modu
                      <>
                        {columns.map((col) => (
                          <td key={col.key} className="py-4 px-6 text-[#133E87]">
                            {typeof col.render === 'function' ? col.render(row) : row[col.key]}
                          </td>
                        ))}
                        {actions.length > 0 && (
                          <td className="py-4 px-6">
                            <div className="flex justify-center gap-2">
                              {(typeof actions === 'function' ? actions(row) : actions).map((action, i) => (
                                <button
                                  key={action.label || i}
                                  onClick={() => action.onClick(row)}
                                  className={`p-2 rounded-xl bg-[#F3F3E0] border-2 border-[#608BC1]/30 hover:border-[#133E87] hover:bg-[#133E87]/5 transition-all duration-300 ${action.className || 'text-[#608BC1] hover:text-[#133E87]'}`}
                                  title={action.label}
                                >
                                  {action.icon}
                                </button>
                              ))}
                            </div>
                          </td>
                        )}
                      </>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;