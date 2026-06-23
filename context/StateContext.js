import React, { createContext, useContext, useState } from 'react';
import { toast } from 'react-hot-toast';

const Context = createContext();

export const StateContext = ({ children }) => {
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQuantities, setTotalQuantities] = useState(0);
  const [qty, setQty] = useState(1);
  const [cartPulse, setCartPulse] = useState(false);

  const triggerCartPulse = () => {
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 650);
  };

  const onAdd = (product, quantity = 1) => {
    const qtyToAdd = Math.max(1, quantity);

    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      }
      return [...prev, { ...product, quantity: qtyToAdd }];
    });

    setTotalPrice((prev) => prev + product.price * qtyToAdd);
    setTotalQuantities((prev) => prev + qtyToAdd);
    triggerCartPulse();
    toast.success(`${qtyToAdd} × ${product.name} added to cart`);
  };

  const onRemove = (product) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item._id === product._id);
      if (!found) return prev;
      setTotalPrice((p) => p - found.price * found.quantity);
      setTotalQuantities((q) => q - found.quantity);
      return prev.filter((item) => item._id !== product._id);
    });
  };

  const toggleCartItemQuanitity = (id, value) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item._id === id);
      if (!found) return prev;

      if (value === 'inc') {
        setTotalPrice((p) => p + found.price);
        setTotalQuantities((q) => q + 1);
        return prev.map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      if (value === 'dec' && found.quantity > 1) {
        setTotalPrice((p) => p - found.price);
        setTotalQuantities((q) => q - 1);
        return prev.map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      }

      return prev;
    });
  };

  const incQty = () => setQty((prev) => prev + 1);

  const decQty = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  const setQtyValue = (value) => {
    const num = parseInt(value, 10);
    if (!Number.isNaN(num) && num >= 1) setQty(num);
  };

  return (
    <Context.Provider
      value={{
        showCart,
        setShowCart,
        cartItems,
        totalPrice,
        totalQuantities,
        qty,
        cartPulse,
        incQty,
        decQty,
        setQtyValue,
        onAdd,
        toggleCartItemQuanitity,
        onRemove,
        setCartItems,
        setTotalPrice,
        setTotalQuantities,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
