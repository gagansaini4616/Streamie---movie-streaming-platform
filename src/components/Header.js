import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import userIcon from '../assets/user.png'
import { IoSearchOutline } from "react-icons/io5"
import { navigation } from '../contants/navigation'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchInput, setSearchInput] = useState("")

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q")
    if (q) setSearchInput(q)
  }, [location.search])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchInput?.trim()) {
      navigate(`/search?q=${searchInput.trim()}`)
    }
  }

  return (
    <header className="fixed top-0 w-full h-16 bg-black bg-opacity-50 z-40">
      <div className="container mx-auto px-3 flex items-center h-full">
        <Link to="/">
          <img src={logo} alt="Streamie Logo" width={120} />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 ml-5">
          {navigation.map((nav, index) => (
            <div key={nav.label + "header" + index}>
              <NavLink
                to={nav.href}
                className={({ isActive }) =>
                  `px-3 py-2 text-neutral-100 rounded transition-all hover:bg-gradient-to-l from-primary to-secondary shadow-md hover:scale-105 ${
                    isActive ? "font-bold text-white" : ""
                  }`
                }
              >
                {nav.label}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-5">
          <form className="flex items-center gap-2" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search here..."
              className="hidden lg:block bg-white/10 text-white placeholder-neutral-300 px-4 py-1 rounded-2xl border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-secondary"
              onChange={(e) => setSearchInput(e.target.value)}
              value={searchInput}
            />
            <button type="submit" className="text-2xl text-white">
              <IoSearchOutline />
            </button>
          </form>

          <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer hover:scale-105 transition-all">
            <img
              src={userIcon}
              className="w-full h-full object-cover"
              alt="User Icon"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
