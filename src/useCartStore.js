import { create } from 'zustand'

export const useCartStore = create((set) => ({
  cart: [],
  favorites: [],
  page: 'home', // 'home' | 'favorites' | 'cart'
  search: '',

  setPage: (page) => set({ page }),
  setSearch: (search) => set({ search }),

  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.find((item) => item.id === product.id)
      if (exists) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        }
      }
      return { cart: [...state.cart, { ...product, qty: 1 }] }
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  decreaseQty: (id) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0),
    })),

  clearCart: () => set({ cart: [] }),

  toggleFavorite: (product) =>
    set((state) => {
      const exists = state.favorites.find((item) => item.id === product.id)
      if (exists) {
        return {
          favorites: state.favorites.filter((item) => item.id !== product.id),
        }
      }
      return { favorites: [...state.favorites, product] }
    }),
}))