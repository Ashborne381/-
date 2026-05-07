/**
 * Generates a random 5-character ticket ID.
 * Only capital letters A-Z and numbers 0-9 are allowed.
 */
export function generateTicketId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let id = ''
  for (let i = 0; i < 5; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return id
}

/**
 * Generates a random section (A-Z).
 */
export function generateSection() {
  const sections = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return sections.charAt(Math.floor(Math.random() * sections.length))
}

/**
 * Generates an array of sequential seat numbers.
 * @param {number} count - Number of seats to generate
 * @returns {number[]} Array of sequential seat numbers
 */
export function generateSeats(count) {
  const startSeat = Math.floor(Math.random() * 96) + 1 // 1-96 to allow +4 max
  return Array.from({ length: count }, (_, i) => startSeat + i)
}

/**
 * Creates a complete ticket object for an event.
 * @param {object} event - The event object
 * @param {number} quantity - Number of tickets
 * @returns {object[]} Array of ticket objects
 */
export function createTickets(event, quantity) {
  const section = generateSection()
  const seats = generateSeats(quantity)

  return seats.map((seat, index) => ({
    id: generateTicketId(),
    eventId: event.id,
    eventName: event.name,
    eventWhere: event.where,
    eventWhen: event.when,
    price: event.price,
    section,
    seat,
    purchasedAt: new Date().toISOString(),
  }))
}

