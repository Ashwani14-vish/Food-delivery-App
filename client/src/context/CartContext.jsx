import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], restaurant: null });

  const addItem = (restaurant, menuItem) => {
    setCart((prev) => {
      if (prev.restaurant && prev.restaurant._id !== restaurant._id) {
        return { restaurant, items: [{ ...menuItem, quantity: 1, menuItemId: menuItem._id }] };
      }
      const existing = prev.items.find((item) => item._id === menuItem._id);
      if (existing) {
        return {
          ...prev,
          restaurant,
          items: prev.items.map((item) =>
            item._id === menuItem._id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...prev,
        restaurant,
        items: [...prev.items, { ...menuItem, quantity: 1, menuItemId: menuItem._id }],
      };
    });
  };

  const removeItem = (menuItemId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item._id !== menuItemId),
    }));
  };

  const updateQuantity = (menuItemId, quantity) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
      return;
    }
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item._id === menuItemId ? { ...item, quantity } : item
      ),
    }));
  };

  const clearCart = () => {
    setCart({ items: [], restaurant: null });
  };

  const getCartTotal = () => {
    return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, getCartTotal }}>
      {children}
    </CartContext.Provider>
  );
};