import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/cartStore'
import { useTicketStore } from '../store/ticketStore'
import { createTickets } from '../utils/generateTicket'
import Header from '../components/Header'
import CartItem from '../components/CartItem'
import BottomNav from '../components/BottomNav'
import { ArrowLeft, ShoppingCart } from '@phosphor-icons/react'

export default function CartPage() {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)
  const addTickets = useTicketStore((state) => state.addTickets)

  const handlePlaceOrder = () => {
    if (items.length === 0) return

    const allNewTickets = []
    items.forEach((item) => {
      const tickets = createTickets(item.event, item.quantity)
      allNewTickets.push(...tickets)
    })

    addTickets(allNewTickets)
    clearCart()

    toast.success('Biljetterna är bokade!', {
      icon: '🎉',
      duration: 3000,
    })

    navigate('/tickets')
  }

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

        <h1 className="page-title">Varukorg</h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="empty-state"
          >
            <ShoppingCart size={48} weight="thin" />
            <p>Din varukorg är tom.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Utforska event
            </button>
          </motion.div>
        ) : (
          <>
            <div className="cart-items" role="list">
              <AnimatePresence>
                {items.map((item) => (
                  <CartItem key={item.event.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Totalt att betala</span>
                <span className="cart-summary-price">
                  {getTotalPrice() === 0 ? 'Gratis' : `${getTotalPrice()} kr`}
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handlePlaceOrder}
                className="btn-primary btn-large"
              >
                Slutför beställning
              </motion.button>
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </motion.div>
  )
}

