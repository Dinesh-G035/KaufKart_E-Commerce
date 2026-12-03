import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useRecentlyViewed = () => {
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorage('shopkart-recently-viewed', []);

  const addRecentlyViewed = useCallback((productId) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, [setRecentlyViewedIds]);

  return {
    recentlyViewedIds,
    addRecentlyViewed,
  };
};
