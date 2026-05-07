import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (event, quantity = 1) => {
        const items = get().items
        const existingIndex = items.findIndex((item) => item.event.id === event.id)

        if (existingIndex >= 0) {
          const updated = [...items]
          updated[existingIndex].quantity += quantity
          set({ items: updated })
        } else {
          set({ items: [...items, { event, quantity }] })
        }
      },

      removeItem: (eventId) => {
        set({ items: get().items.filter((item) => item.event.id !== eventId) })
      },

      updateQuantity: (eventId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(eventId)
          return
        }
        const updated = get().items.map((item) =>
          item.event.id === eventId ? { ...item, quantity } : item
        )
        set({ items: updated })
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      getTotalPrice: () =>
        get().items.reduce((sum, item) => sum + item.event.price * item.quantity, 0),
    }),
    {
      name: 'where-its-at-cart',
    }
  )
)

