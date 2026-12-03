import { useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useRecentlyViewed = () => {
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorage('shopkart-recently-viewed', []);

  const addRecentlyViewed = useCallback((productId) => {
    setRecentlyViewedIds((prev) => {
      // Remove if it already exists to avoid duplicates
      const filtered = prev.filter((id) => id !== productId);
      // Add to the front, keep only the latest 8
      return [productId, ...filtered].slice(0, 8);
    });
  }, [setRecentlyViewedIds]);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewedIds([]);
  }, [setRecentlyViewedIds]);

  return {
    recentlyViewedIds,
    addRecentlyViewed,
    clearRecentlyViewed,
  };
};
