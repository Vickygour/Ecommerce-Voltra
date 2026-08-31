"use client";

import { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, color, size, qty } = action.payload;
      const lineId = `${product.id}__${color}__${size}`;
      const existing = state.items.find((i) => i.lineId === lineId);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.lineId === lineId ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            lineId,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.colors.find((c) => c.name === color)?.image || product.images[0],
            color,
            size,
            qty,
          },
        ],
      };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.lineId !== action.payload) };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.lineId === action.payload.lineId
            ? { ...i, qty: Math.max(1, action.payload.qty) }
            : i
        ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const value = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const count = state.items.reduce((sum, i) => sum + i.qty, 0);
    return {
      items: state.items,
      subtotal,
      count,
      addItem: (product, color, size, qty = 1) =>
        dispatch({ type: "ADD", payload: { product, color, size, qty } }),
      removeItem: (lineId) => dispatch({ type: "REMOVE", payload: lineId }),
      updateQty: (lineId, qty) => dispatch({ type: "UPDATE_QTY", payload: { lineId, qty } }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
