import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import EditableRow from './EditableRow'; // Varsayılan editable row

const Table = ({
  title = '',
  searchPlaceholder = 'Ara...',
  filterOptions = [],
  onSearch,
  onFilter,
  columns = [],
  data = [],
  actions = [],
  editingId = null,
  editableRowComponent: CustomEditableRow, // Özel editable row bileşeni
  onSaveEdit,
  onCancelEdit,
}) => {
  // Hangi EditableRow bileşenini kullanacağımızı belirle
  const EditableRowComponent = CustomEditableRow || EditableRow;

  return (
    <div className="bg-black border border-gray-800 rounded-lg p-5 shadow-md">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full md:w-auto">
            <FontAwesomeIcon icon={['fas', 'search']} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="bg-black border border-gray-700 rounded-lg py-2 pl-10 pr-4 text-white w-full md:w-48 lg:w-64 focus:outline-none focus:border-red-500"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>

          {/* Filter */}
          {filterOptions.length > 0 && (
            <div className="relative w-full md:w-auto">
              <FontAwesomeIcon icon={['fas', 'filter']} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <select
                className="bg-black border border-gray-700 rounded-lg py-2 pl-10 pr-4 text-white w-full md:w-48 lg:w-64 focus:outline-none focus:border-red-500"
                onChange={(e) => onFilter?.(e.target.value)}
              >
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-fixed">
          {/* Kolon genişliklerini sabitlemek için colgroup */}
          <colgroup>
            {columns.map((col, index) => {
              // Her kolon için sabit genişlik tanımla
              let width = '150px'; // Varsayılan genişlik
              
              switch (col.key) {
                case 'name':
                  width = '200px'; // İsim için daha geniş
                  break;
                case 'email':
                  width = '220px'; // E-posta için daha geniş
                  break;
                case 'phone':
                  width = '140px';
                  break;
                case 'createdAt':
                  width = '130px';
                  break;
                case 'eventId':
                  width = '200px'; // Etkinlik ismi için daha geniş
                  break;
                case 'code':
                  width = '140px';
                  break;
                case 'validUntil':
                  width = '130px';
                  break;
                case 'discountRate':
                  width = '100px';
                  break;
                case 'usage':
                  width = '120px';
                  break;
                case 'status':
                  width = '130px';
                  break;
                default:
                  width = '150px';
              }
              
              return <col key={col.key} style={{ width }} />;
            })}
            <col style={{ width: '140px' }} /> {/* İşlemler kolonu */}
          </colgroup>
          
          <thead>
            <tr className="border-b border-gray-800 text-sm text-gray-400">
              {columns.map((col) => (
                <th key={col.key} className="py-3 px-4 text-left font-medium truncate">
                  {col.label}
                </th>
              ))}
              <th className="py-3 px-4 text-center font-medium">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={row.id || index} className="border-b border-gray-800 hover:bg-gray-900/20 h-16">
                {editingId === row.id ? (
                  <EditableRowComponent
                    row={row}
                    columns={columns}
                    onSave={onSaveEdit}
                    onCancel={onCancelEdit}
                  />
                ) : (
                  <>
                    {columns.map((col) => (
                      <td key={col.key} className="py-4 px-4 text-white truncate h-16">
                        <div className="overflow-hidden h-8 flex items-center">
                          {typeof col.render === 'function' ? col.render(row) : row[col.key]}
                        </div>
                      </td>
                    ))}
                    <td className="py-4 px-4 h-16">
                      <div className="flex justify-center gap-2 h-8 items-center">
                        {(typeof actions === 'function' ? actions(row) : actions).map((action, actionIndex) => (
                          <button
                            key={action.label || actionIndex}
                            onClick={() => action.onClick(row)}
                            className={`action-btn p-2 rounded hover:bg-gray-800 transition-colors ${action.className}`}
                            title={action.label}
                          >
                            <FontAwesomeIcon 
                              icon={typeof action.icon === 'function' ? action.icon(row) : action.icon} 
                            />
                          </button>
                        ))}
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Veri yoksa mesaj göster */}
        {data.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p>Gösterilecek veri bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;