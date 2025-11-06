import React, { useState } from 'react'
import Navbar from './components/Navbar'
import MovieCard from './components/MovieCard'
import SearchBar from './components/SearchBar'

export default function App() {
  const [allMoviesData, setallMoviesData] = useState([])
  const [searchMovie, setsearchMovie] = useState('')
  const [loading, setloading] = useState(false)

  const fetchMovieData = async () => {
    try {
      setloading(true)
      const res = await fetch(`http://www.omdbapi.com/?s=${searchMovie}&apikey=86242b32`)
      const data = await res.json()
      setallMoviesData(data.Search || []) // ✅ prevent crash if no results
      console.log(data)
      setloading(false)
    } catch (error) {
      console.log(error)
      setloading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <br />
      <SearchBar 
        searchMovie={searchMovie} 
        setsearchMovie={setsearchMovie} 
        fetchMovieData={fetchMovieData} 
      />
      <br />
      <MovieCard allMoviesData={allMoviesData} loading={loading} />
    </div>
  )
}
