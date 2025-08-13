import React from "react";
import { Clock, Send, Users } from "lucide-react";

const CampaignProgressBar = ({ progress, stats }) => {
  const formatNumber = (num) => {
    return new Intl.NumberFormat('tr-TR').format(num);
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = date - now;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    
    if (diffHours > 0) {
      return `${diffHours} saat ${diffMins % 60} dakika`;
    }
    return `${diffMins} dakika`;
  };

  return (
    <div className="bg-black/80 border border-red-900/30 rounded-lg p-6 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600/20 rounded-lg">
            <Send size={16} className="text-blue-400" />
          </div>
          <div>
            <h4 className="font-medium text-red-50">Gönderim Devam Ediyor</h4>
            <p className="text-sm text-red-200/70">
              {formatNumber(progress.sent)} / {formatNumber(progress.total)} gönderildi
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-blue-400">
            %{progress.percentage.toFixed(1)}
          </div>
          <div className="text-xs text-red-200/70">Tamamlandı</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="w-full bg-black/60 rounded-full h-3 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-full transition-all duration-500 ease-out relative"
            style={{ width: `${progress.percentage}%` }}
          >
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
        </div>
        <div className="flex justify-between text-xs text-red-200/70">
          <span>Başlangıç</span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {formatTime(progress.estimatedCompletion)} kaldı
          </span>
        </div>
      </div>

      {/* Queue Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-red-900/20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-600/20 rounded-lg">
            <Send size={14} className="text-green-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              {formatNumber(progress.sent)}
            </div>
            <div className="text-xs text-red-200/70">Gönderildi</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-600/20 rounded-lg">
            <Users size={14} className="text-orange-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              {formatNumber(progress.queueRemaining)}
            </div>
            <div className="text-xs text-red-200/70">Kuyrukta</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600/20 rounded-lg">
            <Clock size={14} className="text-blue-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-red-50">
              ~{Math.ceil(progress.queueRemaining / 100)}/dk
            </div>
            <div className="text-xs text-red-200/70">Gönderim hızı</div>
          </div>
        </div>
      </div>

      {/* Current Stats */}
      <div className="pt-4 border-t border-red-900/20">
        <div className="text-xs text-red-200/70 mb-2">Mevcut İstatistikler</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="text-center">
            <div className="text-sm font-medium text-white">
              %{stats.deliveryRate.toFixed(1)}
            </div>
            <div className="text-xs text-red-200/70">Teslim Oranı</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-white">
              %{stats.openRate.toFixed(1)}
            </div>
            <div className="text-xs text-red-200/70">Açılma Oranı</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-white">
              %{stats.clickRate.toFixed(1)}
            </div>
            <div className="text-xs text-red-200/70">Tıklama Oranı</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-white">
              {formatNumber(stats.deliveredCount)}
            </div>
            <div className="text-xs text-red-200/70">Teslim Edilen</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignProgressBar;