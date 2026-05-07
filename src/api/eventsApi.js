import axios from 'axios'

const API_URL = 'https://santosnr6.github.io/Data/events.json'

export const fetchEvents = async () => {
  const response = await axios.get(API_URL)
  return response.data.events
}

