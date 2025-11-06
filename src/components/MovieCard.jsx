import React from 'react'

export default function MovieCard({ allMoviesData, loading }) {
  if (loading) {
    return <h2 className="text-center text-white">Loading...</h2>
  }

  return (
    <div className="main flex items-center justify-center gap-[5px] flex-wrap px-4">
      {allMoviesData.map((item, index) => {
        const { Poster, Title, Year } = item // ✅ correct destructuring

        return (
          <div key={index} className="p-2 lg:w-1/4 w-full">
            <div className="bg-[#002e4b] p-3 rounded-lg">
              <img 
                className='w-full rounded-lg mb-2' 
                src={Poster !== "N/A" ? Poster : "https://dummyimage.com/hd1080"} 
                alt={Title} 
              />
              <h2 className='text-white text-xl font-bold'>{Title}</h2>
              <h2 className='text-white text-xl font-bold'>Year: {Year}</h2>
            </div>
          </div>
        )
      })}
    </div>
  )
}
