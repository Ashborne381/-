import { Minus, Plus, Trash } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useCartStore } from '../store/cartStore'

export default function CartItem({ item }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="cart-item"
    >
      <div className="cart-item-info">
        <div className="cart-item-image">
          <span>{item.event.name.charAt(0)}</span>
        </div>
        <div className="cart-item-details">
          <h3 className="cart-item-name">{item.event.name}</h3>
          <p className="cart-item-when">
            {item.event.when.date} • {item.event.when.from}
          </p>
          <p className="cart-item-price">{item.event.price} kr / st</p>
        </div>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-control">
          <button
            onClick={() => updateQuantity(item.event.id, item.quantity - 1)}
            className="qty-btn"
            aria-label="Minska antal"
          >
            <Minus size={16} weight="bold" />
          </button>
          <span className="qty-value" aria-label={`Antal: ${item.quantity}`}>
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.event.id, item.quantity + 1)}
            className="qty-btn"
            aria-label="Öka antal"
          >
            <Plus size={16} weight="bold" />
          </button>
        </div>

        <button
          onClick={() => removeItem(item.event.id)}
          className="remove-btn"
          aria-label={`Ta bort ${item.event.name} från varukorgen`}
        >
          <Trash size={18} weight="bold" />
        </button>
      </div>
    </motion.div>
  )
}

