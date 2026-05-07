import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import EventsPage from './pages/EventsPage'
import EventDetailPage from './pages/EventDetailPage'
import CartPage from './pages/CartPage'
import TicketsPage from './pages/TicketsPage'

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<EventsPage />} />
        <Route path="/event/:id" element={<EventDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
      </Routes>
    </AnimatePresence>
  )
}
