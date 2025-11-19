import { useState } from "react"

export const MovieSearch = () => {
    const urlBase = 'https://api.themoviedb.org/3/search/movie'
    const api_key = '95c4dde8b2353b72848a29f985a4a338'
    const [search, setSearch] = useState('')
    const [movies, setMovies] = useState([])
    const handleInputChange = (e) => {
        setSearch(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        fetchMovies()
    }
    const fetchMovies = async() => {
        try {
            const response = await fetch(`${urlBase}?query=${search}&api_key=${api_key}`)
            const data = await response.json()
            setMovies(data.results)
        } catch (error) {
            console.error(`Ha ocurrido un error: ${error}`);
        }
    }
  return (
    <div className="container">
        <h1 className="title">Movie Search App</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Escribe una pelicula" 
            value={search} onChange={handleInputChange}/>
            <button className="search-button" type="submit">Buscar</button>
        </form>
        <div className="movie-list">
            {movies.map((movie) => (
                <div key={movie.id} className="movie-card">
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                    <h2>{movie.title}</h2>
                    <p>{movie.overview}</p>
                </div>
            ))}
        </div>
    </div>
  )
}
