import { useCallback, useEffect, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useRecentlyViewed = () => {
  const [storedRecentlyViewedIds, setStoredRecentlyViewedIds] = useLocalStorage(
    'shopkart-recently-viewed',
    []
  );
  const recentlyViewedIds = useMemo(
    () => Array.isArray(storedRecentlyViewedIds)
      ? storedRecentlyViewedIds.filter((id) => typeof id === 'string' && id.includes(':'))
      : [],
    [storedRecentlyViewedIds]
  );

  useEffect(() => {
    if (!Array.isArray(storedRecentlyViewedIds)
      || storedRecentlyViewedIds.length !== recentlyViewedIds.length) {
      setStoredRecentlyViewedIds(recentlyViewedIds);
    }
  }, [recentlyViewedIds, setStoredRecentlyViewedIds, storedRecentlyViewedIds]);

  const addRecentlyViewed = useCallback((productId) => {
    setStoredRecentlyViewedIds((prev) => {
      const filtered = (Array.isArray(prev) ? prev : []).filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, [setStoredRecentlyViewedIds]);

  return {
    recentlyViewedIds,
    addRecentlyViewed,
  };
};
