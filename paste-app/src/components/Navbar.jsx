import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div class='navbar bg-blue-600 p-3 px-9 rounded-4xl flex gap-7 text-xl w-fit'>
      <Link to='/'>Home</Link>
      <Link to='/pastes'>Pastes</Link>
    </div>
  )
}

export default Navbar