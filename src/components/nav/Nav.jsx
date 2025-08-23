import React from 'react'

const Nav = () => {
  return (
    <div className='mb-4 border-b border-gray-200 bg-gray-600 pb-4 text-center md:flex md:justify-between md:items-center py-5 px-6'>
      <div className="nav-logo">
        <h1 className='text-2xl font-bold'>tourist app</h1>
      </div>
      <div className="nav-links">
        <ul className='flex space-x-4 justify-center mt-2'>
          <li><a href="#" className='hover:text-blue-400'>Home</a></li>
          <li><a href="#" className='hover:text-blue-400'>About</a></li>
          <li><a href="#" className='hover:text-blue-400'>Contact</a></li>
        </ul>
      </div>
      <div className="log-in-btn">
        <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer'>Log In</button>
      </div>
    </div>
  )
}

export default Nav