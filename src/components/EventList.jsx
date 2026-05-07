import EventCard from './EventCard'
import { motion, AnimatePresence } from 'framer-motion'

export default function EventList({ events }) {
  if (!events || events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="empty-state"
      >
        <p>Inga event hittades.</p>
      </motion.div>
    )
  }

  return (
    <section className="event-list" aria-label="Lista över event">
      <AnimatePresence mode="popLayout">
        {events.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </AnimatePresence>
    </section>
  )
}

