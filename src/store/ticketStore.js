import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useTicketStore = create(
  persist(
    (set, get) => ({
      tickets: [],

      addTickets: (newTickets) => {
        set({ tickets: [...get().tickets, ...newTickets] })
      },

      getTicketsByEvent: (eventId) => {
        return get().tickets.filter((t) => t.eventId === eventId)
      },

      getAllTickets: () => get().tickets,

      clearTickets: () => set({ tickets: [] }),
    }),
    {
      name: 'where-its-at-tickets',
    }
  )
)

