import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartStore, CartItem, Product } from '../types';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product, quantity: number = 1, size?: string, color?: string) => {
        const existingItemIndex = get().items.findIndex(
          (item) => 
            item.product.id === product.id && 
            item.size === size && 
            item.color === color
        );

        if (existingItemIndex > -1) {
          // Update existing item quantity
          set((state) => ({
            items: state.items.map((item, index) => 
              index === existingItemIndex 
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          }));
        } else {
          // Add new item
          const newItem: CartItem = {
            id: Date.now() + Math.random(), // Simple ID generation
            product,
            quantity,
            size,
            color,
          };

          set((state) => ({
            items: [...state.items, newItem]
          }));
        }
      },

      removeItem: (id: number) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }));
      },

      updateQuantity: (id: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map(item => 
            item.id === id ? { ...item, quantity } : item
          )
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          const price = item.product.precioDescuento || item.product.precio;
          return total + (price * item.quantity);
        }, 0);
      },
    }),
    {
      name: 'blackstone-cart', // localStorage key
      partialize: (state) => ({ items: state.items }), // Only persist items array
    }
  )
); 