
import React, { useState } from 'react';
import { Button } from "../ui/UserUi/Button"
import { Badge } from "../ui/UserUi/Badge"
import { SectionHeader } from "../ui/UserUi/SectionHeader"



import {  
  Clock, 
  X,
  Eye
} from 'lucide-react';
// 4. Recent Viewed Items Component
export const RecentViewedItems = ({
  title = "Son Görüntülenenler",
  items = [],
  maxItems = 10,
  showIcon = true,
  showTimestamp = true,
  onItemClick = () => {},
  onItemRemove = () => {},
  onClearAll = () => {},
  className = "",
  sectionId = "recent-viewed"
}) => {
  const [recentItems, setRecentItems] = useState(items.slice(0, maxItems));

  const handleRemoveItem = (itemId) => {
    const updatedItems = recentItems.filter(item => item.id !== itemId);
    setRecentItems(updatedItems);
    onItemRemove(itemId, updatedItems);
  };

  const handleClearAll = () => {
    setRecentItems([]);
    onClearAll();
  };

  const handleItemClick = (item) => {
    onItemClick(item);
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    
    const now = new Date();
    const itemDate = new Date(timestamp);
    const diffInHours = Math.floor((now - itemDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    if (diffInHours < 48) return 'Dün';
    return `${Math.floor(diffInHours / 24)} gün önce`;
  };

  if (!recentItems || recentItems.length === 0) return null;

  return (
    <section id={sectionId} className={`bg-black text-white py-8 px-4 md:px-8 ${className}`}>
      <div className="max-w-6xl mx-auto">
        
        <SectionHeader
          title={title}
          icon={showIcon ? Eye : null}
          subtitle={`(${recentItems.length})`}
          action={
            recentItems.length > 0 ? (
              <Button variant="ghost" size="sm" onClick={handleClearAll}>
                Tümünü Temizle
              </Button>
            ) : null
          }
        />

        <div className="flex flex-wrap gap-3">
          {recentItems.map((item) => (
            <div
              key={item.id}
              className="group flex items-center bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-700/50 hover:border-red-600/30 rounded-xl transition-all duration-200 overflow-hidden"
            >
              
              <button
                onClick={() => handleItemClick(item)}
                className="flex items-center space-x-3 px-3 py-2 flex-1 min-w-0"
              >
                
                <div className="relative flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-lg"
                  />
                  
                  {item.category && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-white font-medium text-sm truncate group-hover:text-red-400 transition-colors">
                      {item.title}
                    </h4>
                    
                    {item.badge && (
                      <Badge variant="success" size="xs">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-0.5">
                    {item.subtitle && (
                      <span className="text-gray-400 text-xs truncate">
                        {item.subtitle}
                      </span>
                    )}
                    
                    {showTimestamp && item.viewedAt && (
                      <>
                        {item.subtitle && <span className="text-gray-600 text-xs">•</span>}
                        <span className="text-gray-500 text-xs flex items-center space-x-1 flex-shrink-0">
                          <Clock className="w-3 h-3" />
                          <span>{formatTimestamp(item.viewedAt)}</span>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleRemoveItem(item.id)}
                className="flex-shrink-0 p-2 text-gray-400 hover:text-red-400 hover:bg-red-600/10 transition-all duration-200"
                title="Kaldır"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {items.length > maxItems && (
          <div className="mt-4 text-center">
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setRecentItems(items.slice(0, recentItems.length + 5))}
            >
              Daha Fazla Göster ({items.length - recentItems.length} kaldı)
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};