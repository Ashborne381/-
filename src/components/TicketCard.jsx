import { motion } from 'framer-motion'
import { CalendarBlank, Clock, MapPin, Armchair } from '@phosphor-icons/react'

export default function TicketCard({ ticket, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="ticket-card"
    >
      <div className="ticket-header">
        <div className="ticket-initial">{ticket.eventName.charAt(0)}</div>
        <div className="ticket-title-group">
          <h3 className="ticket-event-name">{ticket.eventName}</h3>
          <p className="ticket-venue">
            <MapPin size={12} weight="fill" />
            {ticket.eventWhere}
          </p>
        </div>
      </div>

      <div className="ticket-divider" aria-hidden="true">
        <div className="ticket-notch ticket-notch-left" />
        <div className="ticket-line" />
        <div className="ticket-notch ticket-notch-right" />
      </div>

      <div className="ticket-body">
        <div className="ticket-info-grid">
          <div className="ticket-info-item">
            <span className="ticket-label">
              <CalendarBlank size={12} weight="fill" />
              Datum
            </span>
            <span className="ticket-value">{ticket.eventWhen.date}</span>
          </div>
          <div className="ticket-info-item">
            <span className="ticket-label">
              <Clock size={12} weight="fill" />
              Tid
            </span>
            <span className="ticket-value">{ticket.eventWhen.from} - {ticket.eventWhen.to}</span>
          </div>
          <div className="ticket-info-item">
            <span className="ticket-label">
              <Armchair size={12} weight="fill" />
              Sektion
            </span>
            <span className="ticket-value">{ticket.section}</span>
          </div>
          <div className="ticket-info-item">
            <span className="ticket-label">
              <Armchair size={12} weight="fill" />
              Plats
            </span>
            <span className="ticket-value">{ticket.seat}</span>
          </div>
        </div>
      </div>

      <div className="ticket-footer">
        <span className="ticket-id-label">BILJETTID</span>
        <span className="ticket-id">{ticket.id}</span>
      </div>
    </motion.article>
  )
}

