import React from "react";
import Modal from "./Modal";
import { Mail, Calendar, Eye } from "lucide-react";

const EmailPreviewModal = ({ isOpen, onClose, campaign }) => {
  if (!isOpen || !campaign) return null;

  return (
    <Modal 
      title="E-posta Önizleme" 
      onClose={onClose}
      maxWidth="4xl"
    >
      <div className="space-y-6">
        {/* Campaign Info Header */}
        <div className="flex items-center justify-between p-4 bg-black/60 border border-red-900/20 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600 rounded-lg">
              <Mail size={16} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-red-50">{campaign.name}</h3>
              <div className="flex items-center gap-4 text-sm text-red-200/70">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(campaign.date).toLocaleDateString('tr-TR')}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={14} />
                  {campaign.stats.openCount} açılma
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-white">
              {new Intl.NumberFormat('tr-TR').format(campaign.stats.totalSent)}
            </div>
            <div className="text-xs text-red-200/70">Toplam gönderim</div>
          </div>
        </div>

        {/* Email Template Preview */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-red-100">
            <Mail size={16} />
            <span className="text-sm font-medium">E-posta İçeriği</span>
          </div>
          
          {/* Email Headers */}
          <div className="bg-black/60 border border-red-900/20 rounded-lg p-4 space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-xs text-red-200/70 w-16 flex-shrink-0">Konu:</span>
              <span className="text-sm text-red-100 font-medium">
                {campaign.template.subject}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xs text-red-200/70 w-16 flex-shrink-0">Önizleme:</span>
              <span className="text-sm text-red-200/70">
                {campaign.template.previewText}
              </span>
            </div>
          </div>

          {/* Email Content */}
          <div className="border border-red-900/20 rounded-lg overflow-hidden">
            <div className="bg-black/40 px-4 py-2 border-b border-red-900/20">
              <span className="text-xs text-red-200/70">E-posta İçeriği Önizlemesi</span>
            </div>
            <div 
              className="bg-white p-4 max-h-96 overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: campaign.template.content }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-red-900/20">
          <button
            onClick={onClose}
            className="px-4 py-2 text-red-200 hover:text-red-100 transition-colors"
          >
            Kapat
          </button>
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
            Yeniden Gönder
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default EmailPreviewModal;