import React, { createContext, useState } from 'react';

// Creates a global context for sharing cart data
export const AppContext = createContext();

// Provider component that manages the shared state
export default function AppProvider({ children }) {

  // Stores all products added to the cart
  const [cart, setCart] = useState([]);

  // Tracks the loading state when updating the cart
  const [saving, setSaving] = useState(false);

  // Adds a product to the cart
  const addToCart = (product) => {
    setCart(previousCart => {
      const existingItem = previousCart.find(
        item => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    // Displays Saving... for one second
    setSaving(true);

    setTimeout(() => {
      setSaving(false);
    }, 1000);
  };

  // Removes a product from the cart
  const removeFromCart = (productId) => {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== productId)
    );

    setSaving(true);

    setTimeout(() => {
      setSaving(false);
    }, 1000);
  };

  // Calculates the total number of products
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Shares the data and functions with all child components
  return (
    <AppContext.Provider
      value={{
        cart,
        saving,
        totalItems,
        addToCart,
        removeFromCart
      }}
    >
      {children}
    </AppContext.Provider>
  );
}