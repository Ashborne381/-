import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { fetchEvents } from '../api/eventsApi'
import { useCartStore } from '../store/cartStore'
import Header from '../components/Header'
import BottomNav from '../components/BottomNav'
import {
  CalendarBlank,
  Clock,
  MapPin,
  CurrencyDollar,
  Minus,
  Plus,
  ShoppingCart,
  ArrowLeft,
} from '@phosphor-icons/react'

export default function EventDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const addItem = useCartStore((state) => state.addItem)
  const [quantity, setQuantity] = useState(1)

  const {
    data: events,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  const event = events?.find((e) => e.id === id)

  const handleAddToCart = () => {
    if (!event) return
    addItem(event, quantity)
    toast.success(`Lagt till ${quantity} biljett${quantity > 1 ? 'er' : ''} i varukorgen!`, {
      icon: '🎟️',
    })
  }

  if (isLoading) {
    return (
      <div className="page">
        <Header showSearch={false} />
        <main className="main-content">
          <div className="loading-state">
            <div className="spinner" />
            <p>Laddar event...</p>
          </div>
        </main>
        <BottomNav />
      </div>
    )
  }

  if (isError || !event) {
    return (
      <div className="page">
        <Header showSearch={false} />
        <main className="main-content">
          <div className="error-state">
            <p>Eventet kunde inte hittas.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Tillbaka till event
            </button>
          </div>
        </main>
        <BottomNav />
      </div>
    )
  }

  const totalPrice = event.price * quantity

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

        <div className="event-detail">
          <div className="event-detail-image">
            <span className="event-detail-initial">{event.name.charAt(0)}</span>
          </div>

          <h1 className="event-detail-name">{event.name}</h1>

          <div className="event-detail-meta">
            <div className="detail-meta-item">
              <CalendarBlank size={18} weight="fill" />
              <span>{event.when.date}</span>
            </div>
            <div className="detail-meta-item">
              <Clock size={18} weight="fill" />
              <span>{event.when.from} - {event.when.to}</span>
            </div>
            <div className="detail-meta-item">
              <MapPin size={18} weight="fill" />
              <span>{event.where}</span>
            </div>
            <div className="detail-meta-item">
              <CurrencyDollar size={18} weight="fill" />
              <span>{event.price === 0 ? 'Gratis' : `${event.price} kr`}</span>
            </div>
          </div>

          <div className="quantity-section">
            <label className="quantity-label">Antal biljetter</label>
            <div className="quantity-control large">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="qty-btn"
                aria-label="Minska antal"
              >
                <Minus size={20} weight="bold" />
              </button>
              <span className="qty-value" aria-live="polite">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="qty-btn"
                aria-label="Öka antal"
              >
                <Plus size={20} weight="bold" />
              </button>
            </div>
          </div>

          <div className="event-detail-total">
            <span>Totalt:</span>
            <span className="total-price">
              {totalPrice === 0 ? 'Gratis' : `${totalPrice} kr`}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAddToCart}
            className="btn-primary btn-large"
          >
            <ShoppingCart size={20} weight="fill" />
            Lägg i varukorg
          </motion.button>
        </div>
      </main>

      <BottomNav />
    </motion.div>
  )
}

