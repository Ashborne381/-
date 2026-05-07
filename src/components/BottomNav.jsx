import { NavLink } from 'react-router-dom'
import { House, Ticket } from '@phosphor-icons/react'

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Huvudnavigering">
      <NavLink to="/" className="nav-link" end>
        <House size={24} weight="fill" />
        <span>Event</span>
      </NavLink>
      <NavLink to="/tickets" className="nav-link">
        <Ticket size={24} weight="fill" />
        <span>Biljetter</span>
      </NavLink>
    </nav>
  )
}

