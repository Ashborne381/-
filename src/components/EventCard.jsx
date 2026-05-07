import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarBlank, Clock, MapPin } from '@phosphor-icons/react'

export default function EventCard({ event, index }) {
  const formattedPrice = event.price === 0 ? 'Gratis' : `${event.price} kr`

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="event-card"
    >
      <Link to={`/event/${event.id}`} className="event-card-link" aria-label={`Visa detaljer för ${event.name}`}>
        <div className="event-card-image-wrapper">
          <div className="event-card-image-placeholder" aria-hidden="true">
            <span className="event-initial">{event.name.charAt(0)}</span>
          </div>
          <span className="event-price-badge">{formattedPrice}</span>
        </div>

        <div className="event-card-content">
          <div className="event-meta">
            <span className="event-meta-item">
              <CalendarBlank size={14} weight="fill" />
              {event.when.date}
            </span>
            <span className="event-meta-item">
              <Clock size={14} weight="fill" />
              {event.when.from} - {event.when.to}
            </span>
          </div>

          <h2 className="event-name">{event.name}</h2>

          <p className="event-venue">
            <MapPin size={14} weight="fill" />
            {event.where}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}

