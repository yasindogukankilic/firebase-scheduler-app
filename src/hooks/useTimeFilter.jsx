// hooks/useTimeFilter.js
import { useState } from 'react';

const useTimeFilter = (initial = 'all') => {
  const [filter, setFilter] = useState(initial);
  return { filter, setFilter };
};

export default useTimeFilter;
