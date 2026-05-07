import { Link } from 'react-router-dom'
import { ShoppingCart, MagnifyingGlass } from '@phosphor-icons/react'
import { useCartStore } from '../store/cartStore'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header({ onSearchClick, showSearch = true }) {
  const totalItems = useCartStore((state) => state.getTotalItems())

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="header"
    >
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Gå till startsidan">
          <span className="logo-where">Where it's</span>
          <span className="logo-at">@</span>
        </Link>

        <div className="header-actions">
          {showSearch && (
            <button
              className="icon-btn"
              onClick={onSearchClick}
              aria-label="Öppna sök"
            >
              <MagnifyingGlass size={24} weight="bold" />
            </button>
          )}

          <Link to="/cart" className="icon-btn cart-btn" aria-label="Gå till varukorgen">
            <ShoppingCart size={24} weight="bold" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="cart-badge"
                  aria-label={`${totalItems} varor i varukorgen`}
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </div>
    </motion.header>
  )
}

