import React from "react";
import { Clock, Calendar, Users, Edit, Trash2 } from "lucide-react";

const ScheduledCampaignCard = ({ campaign, onEdit, onDelete }) => {
  const formatScheduledDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeUntilSend = (scheduledDate) => {
    const now = new Date();
    const scheduled = new Date(scheduledDate);
    const diffMs = scheduled - now;
    
    if (diffMs <= 0) return "Gönderim zamanı geldi";
    
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffDays > 0) {
      return `${diffDays} gün ${diffHours} saat kaldı`;
    } else if (diffHours > 0) {
      return `${diffHours} saat ${diffMins} dakika kaldı`;
    } else {
      return `${diffMins} dakika kaldı`;
    }
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('tr-TR').format(num);
  };

  return (
    <div className="bg-black/80 border border-purple-900/30 rounded-lg p-6 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Clock size={16} className="text-purple-400" />
          </div>
          <div>
            <h4 className="font-medium text-red-50">Kampanya Zamanlandı</h4>
            <p className="text-sm text-red-200/70">
              {getTimeUntilSend(campaign.scheduledDate)}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-purple-400">
            {formatScheduledDate(campaign.scheduledDate)}
          </div>
          <div className="text-xs text-red-200/70">Gönderim zamanı</div>
        </div>
      </div>

      {/* Scheduled Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-purple-900/20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Calendar size={14} className="text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              {new Date(campaign.scheduledDate).toLocaleDateString('tr-TR', { 
                weekday: 'long',
                day: 'numeric',
                month: 'long'
              })}
            </div>
            <div className="text-xs text-red-200/70">Gönderim tarihi</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Clock size={14} className="text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              {new Date(campaign.scheduledDate).toLocaleTimeString('tr-TR', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
            <div className="text-xs text-red-200/70">Gönderim saati</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Users size={14} className="text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              {formatNumber(campaign.stats.totalSent || 0)}
            </div>
            <div className="text-xs text-red-200/70">Hedef kitle</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center pt-4 border-t border-purple-900/20">
        <div className="text-sm text-red-200/70">
          Kampanya otomatik olarak belirtilen tarihte gönderilecek
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit && onEdit(campaign)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-purple-400 hover:text-purple-300 hover:bg-purple-900/20 rounded-lg transition-colors"
          >
            <Edit size={14} />
            Düzenle
          </button>
          <button
            onClick={() => onDelete && onDelete(campaign)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <Trash2 size={14} />
            İptal Et
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduledCampaignCard;