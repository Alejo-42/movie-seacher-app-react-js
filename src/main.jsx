import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/movieSearch.css'
import { MovieSearch } from './MovieSearch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieSearch />
  </StrictMode>,
)
