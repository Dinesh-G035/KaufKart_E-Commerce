import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';
import { isMarketplaceProduct } from '../utils/product';

export const useCart = () => {
  const [cartItems, setCartItems] = useLocalStorage('shopkart-cart', []);

  const addToCart = useCallback((product) => {
    if (isMarketplaceProduct(product)) {
      toast.error('This marketplace product must be purchased from its retailer.');
      return;
    }
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      toast.success(`Updated ${product.name} quantity`);
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      toast.success(`${product.name} added to cart!`);
      setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  }, [cartItems, setCartItems]);

  const removeFromCart = useCallback((productId) => {
    const item = cartItems.find((i) => i.id === productId);
    if (item) {
      toast.success(`${item.name} removed from cart`);
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }
  }, [cartItems, setCartItems]);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    toast.success('Cart cleared');
  }, [setCartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const cartOriginalTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.originalPrice * item.quantity, 0);
  }, [cartItems]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const cartSavings = useMemo(() => {
    return cartOriginalTotal - cartTotal;
  }, [cartOriginalTotal, cartTotal]);

  const isInCart = useCallback((productId) => {
    return cartItems.some((item) => item.id === productId);
  }, [cartItems]);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartOriginalTotal,
    cartCount,
    cartSavings,
    isInCart,
  };
};
