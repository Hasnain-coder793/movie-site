import React from 'react'

export default function SearchBar({ searchMovie, setsearchMovie, fetchMovieData }) {
  return (
    <div className='main flex justify-center'>
      <input
        type="text"
        placeholder='Search'
        value={searchMovie}
        onChange={(e) => setsearchMovie(e.target.value)}
        className='bg-gray-200 placeholder:to-gray-400 placeholder:px-4 px-2 py-2 outline border-2 border-gray-500 text-black w-[300px] rounded'
      />
      <button 
        onClick={fetchMovieData} 
        className='bg-[#40407a] text-white w-[60px] h-[40px] rounded hover:bg-blue-400 shadow-md'
      >
        Search
      </button>
    </div>
  )
}
