import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export const useWishlist = () => {
  const [wishlistItems, setWishlistItems] = useLocalStorage('shopkart-wishlist', []);

  const addToWishlist = useCallback((product) => {
    const exists = wishlistItems.find((item) => item.id === product.id);
    if (exists) {
      toast.error(`${product.name} is already in your wishlist`);
    } else {
      toast.success(`${product.name} added to wishlist!`, { icon: '❤️' });
      setWishlistItems((prev) => [...prev, { ...product, addedAt: Date.now() }]);
    }
  }, [wishlistItems, setWishlistItems]);

  const removeFromWishlist = useCallback((productId) => {
    const item = wishlistItems.find((i) => i.id === productId);
    if (item) {
      toast.success(`${item.name} removed from wishlist`);
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    }
  }, [wishlistItems, setWishlistItems]);

  const toggleWishlist = useCallback((product) => {
    const exists = wishlistItems.find((item) => item.id === product.id);
    if (exists) {
      toast.success(`${product.name} removed from wishlist`);
      setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
    } else {
      toast.success(`${product.name} added to wishlist!`, { icon: '❤️' });
      setWishlistItems((prev) => [...prev, { ...product, addedAt: Date.now() }]);
    }
  }, [wishlistItems, setWishlistItems]);

  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
    toast.success('Wishlist cleared');
  }, [setWishlistItems]);

  const isInWishlist = useCallback((productId) => {
    return wishlistItems.some((item) => item.id === productId);
  }, [wishlistItems]);

  const wishlistCount = useMemo(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    isInWishlist,
    wishlistCount,
  };
};
