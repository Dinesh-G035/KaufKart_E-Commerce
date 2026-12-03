import { createContext, useContext } from 'react';
import { useWishlist } from '../hooks/useWishlist';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const wishlist = useWishlist();
  return <WishlistContext.Provider value={wishlist}>{children}</WishlistContext.Provider>;
};

export const useWishlistContext = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlistContext must be used within a WishlistProvider');
  }
  return context;
};
