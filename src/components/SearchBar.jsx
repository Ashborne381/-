import { useState, useRef, useEffect } from 'react'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SearchBar({ isOpen, onClose, onSearch }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query.trim())
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
    if (inputRef.current) inputRef.current.focus()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="search-bar-wrapper"
        >
          <form onSubmit={handleSubmit} className="search-bar">
            <MagnifyingGlass size={20} weight="bold" className="search-icon" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                onSearch(e.target.value.trim())
              }}
              placeholder="Sök event..."
              className="search-input"
              aria-label="Sök event"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="clear-btn"
                aria-label="Rensa sökning"
              >
                <X size={18} weight="bold" />
              </button>
            )}
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

