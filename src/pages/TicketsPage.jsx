import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTicketStore } from '../store/ticketStore'
import Header from '../components/Header'
import TicketCard from '../components/TicketCard'
import BottomNav from '../components/BottomNav'
import { Ticket, ArrowLeft } from '@phosphor-icons/react'

export default function TicketsPage() {
  const navigate = useNavigate()
  const tickets = useTicketStore((state) => state.tickets)

  const sortedTickets = [...tickets].sort(
    (a, b) => new Date(b.purchasedAt) - new Date(a.purchasedAt)
  )

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.35 }}
      className="page"
    >
      <Header showSearch={false} />

      <main className="main-content">
        <button
          onClick={() => navigate(-1)}
          className="back-btn"
          aria-label="Gå tillbaka"
        >
          <ArrowLeft size={20} weight="bold" />
          Tillbaka
        </button>

        <h1 className="page-title">Dina biljetter</h1>

        {sortedTickets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="empty-state"
          >
            <Ticket size={48} weight="thin" />
            <p>Du har inga biljetter än.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Utforska event
            </button>
          </motion.div>
        ) : (
          <div className="ticket-list" role="list">
            {sortedTickets.map((ticket, index) => (
              <TicketCard key={ticket.id} ticket={ticket} index={index} />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </motion.div>
  )
}

