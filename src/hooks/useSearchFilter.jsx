// hooks/useSearchFilter.js
import { useMemo } from 'react';

export const useSearchFilter = (items, query, keys) => {
  return useMemo(() => {
    if (!query) return items;
    return items.filter(item =>
      keys.some(key =>
        item[key]?.toString().toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [items, query, keys]);
};
