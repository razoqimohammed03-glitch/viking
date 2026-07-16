'use client';

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { Product, ProductAddon } from '@/data/products';

interface CartItem {
  product: Product;
  quantity: number;
  selectedAddons: ProductAddon[];
  selectedDate?: string;
  selectedTime?: string;
}

interface CartState {
  items: CartItem[];
  discountCode: string | null;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; quantity: number; addons: ProductAddon[] }
  | { type: 'REMOVE_ITEM'; productSlug: string }
  | { type: 'UPDATE_QUANTITY'; productSlug: string; quantity: number }
  | { type: 'APPLY_DISCOUNT'; code: string | null }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<{
  state: CartState;
  addItem: (product: Product, quantity: number, addons: ProductAddon[]) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  applyDiscount: (code: string | null) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  vat: number;
  total: number;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (item) => item.product.slug === action.product.slug
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + action.quantity,
          selectedAddons: action.addons,
        };
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            product: action.product,
            quantity: action.quantity,
            selectedAddons: action.addons,
          },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.product.slug !== action.productSlug),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.slug === action.productSlug
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i
        ),
      };
    case 'APPLY_DISCOUNT':
      return { ...state, discountCode: action.code };
    case 'CLEAR_CART':
      return { items: [], discountCode: null };
    default:
      return state;
  }
}

const VAT_RATE = 0.25;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], discountCode: null });

  const addItem = useCallback(
    (product: Product, quantity: number, addons: ProductAddon[]) =>
      dispatch({ type: 'ADD_ITEM', product, quantity, addons }),
    []
  );
  const removeItem = useCallback((slug: string) => dispatch({ type: 'REMOVE_ITEM', productSlug: slug }), []);
  const updateQuantity = useCallback(
    (slug: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', productSlug: slug, quantity }),
    []
  );
  const applyDiscount = useCallback((code: string | null) => dispatch({ type: 'APPLY_DISCOUNT', code }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => {
    const addonPrice = i.selectedAddons.reduce((s, a) => s + a.price, 0);
    return sum + (i.product.startingPrice + addonPrice) * i.quantity;
  }, 0);
  const discount = state.discountCode === 'REN10' ? subtotal * 0.1 : 0;
  const afterDiscount = subtotal - discount;
  const vat = afterDiscount * VAT_RATE;
  const total = afterDiscount + vat;

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        applyDiscount,
        clearCart,
        totalItems,
        subtotal,
        vat,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}