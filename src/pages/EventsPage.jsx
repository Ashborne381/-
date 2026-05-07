import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { fetchEvents } from '../api/eventsApi'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import EventList from '../components/EventList'
import BottomNav from '../components/BottomNav'

export default function EventsPage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const {
    data: events,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  const filteredEvents = events
    ? events.filter((event) =>
        event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.where.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="page"
    >
      <Header onSearchClick={() => setSearchOpen((prev) => !prev)} />

      <SearchBar
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSearch={setSearchQuery}
      />

      <main className="main-content">
        <h1 className="page-title">Events</h1>

        {isLoading && (
          <div className="loading-state" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>Laddar event...</p>
          </div>
        )}

        {isError && (
          <div className="error-state" role="alert">
            <p>Ett fel uppstod vid hämtning av event.</p>
            <p className="error-detail">{error?.message}</p>
          </div>
        )}

        {!isLoading && !isError && <EventList events={filteredEvents} />}
      </main>

      <BottomNav />
    </motion.div>
  )
}

