// import React, { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);

//   // ADD PRODUCT TO CART
//   const addToCart = (product, qty) => {
//     setCart((prev) => {
//       const existing = prev.find((p) => p._id === product._id);
//       if (existing) {
//         return prev.map((p) =>
//           p._id === product._id ? { ...p, qty: p.qty + qty } : p,
//         );
//       }
//       return [...prev, { ...product, qty }];
//     });
//   };

//   // UPDATE QTY
//   const updateQty = (id, qty) => {
//     if (qty < 1) return;
//     setCart((prev) => prev.map((p) => (p._id === id ? { ...p, qty } : p)));
//   };

//   // REMOVE PRODUCT
//   const removeFromCart = (id) => {
//     setCart((prev) => prev.filter((p) => p._id !== id));
//   };

//   return (
//     <CartContext.Provider
//       value={{ cart, addToCart, updateQty, removeFromCart }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export const useCart = () => useContext(CartContext);

import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART (SAFE)
  const addToCart = (product, qty) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);

      if (existing) {
        // 🔐 stock validation
        const newQty = Math.min(existing.qty + qty, existing.stock);

        return prevCart.map((item) =>
          item._id === product._id ? { ...item, qty: newQty } : item,
        );
      }

      return [
        ...prevCart,
        {
          _id: product._id,
          name: product.name,
          prise: product.prise,
          images: product.images,
          qty: Math.min(qty, product.qty), // 👈 initial qty safe
          stock: product.qty, // 👈 backend stock
        },
      ];
    });
  };

  // ✅ UPDATE QTY (HARD SAFE – MAIN FIX)
  const updateQty = (id, newQty) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item._id === id) {
          // ❌ no less than 1
          if (newQty < 1) {
            return { ...item, qty: 1 };
          }

          // ❌ no more than stock
          if (newQty > item.stock) {
            return { ...item, qty: item.stock };
          }

          return { ...item, qty: newQty };
        }
        return item;
      }),
    );
  };

  // ✅ REMOVE ITEM
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== id));
  };

  // ✅ CLEAR CART (after order success)
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ✅ HOOK
export function useCart() {
  return useContext(CartContext);
}
