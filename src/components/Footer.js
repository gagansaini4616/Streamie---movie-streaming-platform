import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='text-text text-center bg-secondary bg-opacity-20 py-2'>
        <div className=' flex items-center justify-center gap-4'>
          <Link to="/" >About</Link>
          <Link to="/">Contact</Link>
        </div>
        <p className='text-sm'>Created By Gagan Saini</p>
    </footer>
  )
}

export default Footer
