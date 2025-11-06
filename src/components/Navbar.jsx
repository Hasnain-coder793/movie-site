import React from 'react'

export default function Navbar() {
  return (
    <div className="bg-[#40407a] text-white sticky top-0">
      <div className="main flex justify-between items-center py-8 px-12 max-w-screen-xl h-[60px] ">
        <div className="left flex gap-[10px]">
          <img className="w-10 h-10 ml-[20px]" src="/images/logo.png" alt="logo" />
          <h1 className="text-2xl font-bold">Movie Masala</h1>
        </div>
        <div className="right">
          <ul className="flex gap-6 items-center justify-center">
            <li className='hover:text-orange-500'>Home</li>
            <li className='hover:text-orange-500'>About</li>
            <li className='hover:text-orange-500'>Contact</li>
            <li className='hover:text-orange-500'>Services</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
