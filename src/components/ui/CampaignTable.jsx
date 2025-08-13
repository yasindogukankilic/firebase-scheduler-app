import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPlay, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import Modal from './Modal';
import Button from './Button';

const CampaignTable = ({
  title = '',
  searchPlaceholder = 'Ara...',
  onSearch,
  columns = [],
  data = [],
  actions = [],
  onStartCampaign
}) => {
  const [showStartModal, setShowStartModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [startConfirmed, setStartConfirmed] = useState(false);

  const handleStartClick = (campaign) => {
    setSelectedCampaign(campaign);
    setStartConfirmed(false);
    setShowStartModal(true);
  };

  const handleConfirmStart = () => {
    if (selectedCampaign && onStartCampaign && startConfirmed) {
      onStartCampaign(selectedCampaign);
    }
    setShowStartModal(false);
    setSelectedCampaign(null);
  };

  const renderProgressRow = (campaign) => {
    const progress = campaign.deliveredCount || 0;
    const total = campaign.recipients || 0;
    const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

    return (
      <tr key={campaign.id} className="border-b border-gray-800">
        <td colSpan={columns.length + 1} className="p-0">
          <div className="bg-green-900/20 border border-green-700/30 rounded-lg m-2 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 font-medium">
                  {campaign.eventName || campaign.name}
                </span>
                <span className="text-green-300 text-sm">Gönderiliyor...</span>
              </div>
              <span className="text-green-400 font-mono text-sm">
                {progress.toLocaleString()}/{total.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-600 to-green-400 h-full rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${percentage}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            <div className="flex justify-between items-center mt-2 text-xs text-green-300">
              <span>İlerleme: %{percentage}</span>
              <span>
                Tahmini kalan süre: {Math.max(1, Math.ceil((total - progress) / 60))} dakika
              </span>
            </div>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <>
      <div className="bg-black border border-gray-800 rounded-lg p-5 shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-auto">
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="bg-black border border-gray-700 rounded-lg py-2 pl-4 pr-4 text-white w-full md:w-48 lg:w-64 focus:outline-none focus:border-red-500"
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-fixed">
            <colgroup>
              {columns.map((col) => {
                let width = '150px';
                switch (col.key) {
                  case 'name': width = '200px'; break;
                  case 'eventName': width = '200px'; break;
                  case 'status': width = '130px'; break;
                  case 'recipients':
                  case 'deliveredCount': width = '120px'; break;
                  case 'createdAt': width = '140px'; break;
                }
                return <col key={col.key} style={{ width }} />;
              })}
              <col style={{ width: '140px' }} />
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
              {data.map((row) =>
                row.status === 'sending'
                  ? renderProgressRow(row)
                  : (
                    <tr key={row.id} className="border-b border-gray-800 hover:bg-gray-900/20 h-16">
                      {columns.map((col) => (
                        <td key={col.key} className="py-4 px-4 text-white truncate h-16">
                          <div className="overflow-hidden h-8 flex items-center">
                            {typeof col.render === 'function' ? col.render(row) : row[col.key]}
                          </div>
                        </td>
                      ))}
                      <td className="py-4 px-4 h-16">
                        <div className="flex justify-center gap-2 h-8 items-center">
                          {actions.map((action, index) => {
                            const isDisabled = action.disabled?.(row);
                            const isStart = action.label === 'Gönderimi Başlat';

                            return (
                              <button
                                key={action.label || index}
                                onClick={() =>
                                  isStart ? handleStartClick(row) : action.onClick?.(row)
                                }
                                disabled={isDisabled}
                                className={`action-btn p-2 rounded hover:bg-gray-800 transition-colors ${action.className} ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                title={action.label}
                              >
                                <FontAwesomeIcon icon={typeof action.icon === 'function' ? action.icon(row) : action.icon} />
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  )
              )}
            </tbody>
          </table>

          {data.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <p>Gösterilecek veri bulunamadı.</p>
            </div>
          )}
        </div>
      </div>

      {showStartModal && selectedCampaign && (
        <Modal
          title="Kampanya Gönderimi Başlat"
          onClose={() => setShowStartModal(false)}
        >
          <div className="space-y-6">
            <div className="bg-yellow-900/20 border border-yellow-700/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faExclamationTriangle} className="text-yellow-500 mt-1" />
                <div className="space-y-2">
                  <h4 className="text-yellow-400 font-medium">Uyarılar</h4>
                  <ul className="text-yellow-200 text-sm space-y-1">
                    <li>• Gönderim başladıktan sonra durdurulamaz.</li>
                    <li>• İçerik ve alıcı listesi değiştirilemez.</li>
                    <li>• İşlem tamamlanana kadar bekleyiniz.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-4 space-y-3">
              <h4 className="text-white font-medium">Kampanya Özeti</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Adı:</span>
                  <p className="text-white font-medium">{selectedCampaign.name}</p>
                </div>
                <div>
                  <span className="text-gray-400">Etkinlik:</span>
                  <p className="text-white font-medium">{selectedCampaign.eventName || "-"}</p>
                </div>
                <div>
                  <span className="text-gray-400">Alıcı Sayısı:</span>
                  <p className="text-white font-medium">{selectedCampaign.recipients?.toLocaleString() || "0"}</p>
                </div>
                <div>
                  <span className="text-gray-400">Tahmini Süre:</span>
                  <p className="text-white font-medium">{Math.ceil((selectedCampaign.recipients || 0) / 60)} dakika</p>
                </div>
              </div>
            </div>

            <div className="bg-red-900/10 border border-red-700/30 rounded-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-red-500"
                  checked={startConfirmed}
                  onChange={(e) => setStartConfirmed(e.target.checked)}
                />
                <span className="text-red-200 text-sm">
                  Yukarıdaki uyarıları okudum ve anladım. Kampanyayı başlatmak istiyorum.
                </span>
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowStartModal(false)}>
                İptal
              </Button>
              <Button
                variant="primary"
                onClick={handleConfirmStart}
                disabled={!startConfirmed}
                className="bg-green-600 hover:bg-green-700"
              >
                <FontAwesomeIcon icon={faPlay} className="mr-2" />
                Gönderimi Başlat
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default CampaignTable;
