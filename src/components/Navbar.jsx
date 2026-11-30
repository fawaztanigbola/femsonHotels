import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ArrowRight } from 'lucide-react'
import logoImg from '../assets/femson-logo.jpg'
import { HOTEL_INFO } from '../config/formConfig'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Track scroll state for subtle shadow & sticky behavior
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-white py-4 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 group">
            <div className="relative w-16 h-16 sm:w-14 sm:h-14 rounded-full overflow-hidden shadow-sm border-2 border-[#D49B4D] transition-transform duration-300 group-hover:scale-105">
              <img
                src={logoImg}
                alt="Femson Hotel & Suites Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-[#111111] leading-none uppercase">
                FEMSON HOTELS
              </span>
              <span className="text-[10px] sm:text-xs font-montserrat text-[#D49B4D] font-medium tracking-widest uppercase mt-0.5">
                HOTEL &bull; SUITES &bull; LEISURE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-8">
            {navLinks.map((link) => {
              const active = isActive(link.path)
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative py-1 ${
                    active
                      ? 'text-[#D49B4D] font-semibold'
                      : 'text-gray-700 hover:text-[#D49B4D]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D49B4D] rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Right CTA: CALL US button */}
          <div className="hidden md:flex items-center">
            <a
              href={`tel:${HOTEL_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 bg-[#D49B4D] hover:bg-[#C2893D] text-white px-5 py-2.5 rounded-md font-ui font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
            >
              <span>CALL US</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex items-center md:hidden gap-2">
            <a
              href={`tel:${HOTEL_INFO.primaryPhone}`}
              className="p-2 text-[#D49B4D] hover:bg-[#FBF1E4] rounded-full transition-colors"
              title="Call Front Desk"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-black focus:outline-none focus:ring-2 focus:ring-[#D49B4D] rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => {
              const active = isActive(link.path)
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#FBF1E4] text-[#D49B4D] font-bold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#D49B4D]'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
            <div className="pt-3 border-t border-gray-100">
              <a
                href={`tel:${HOTEL_INFO.primaryPhone}`}
                className="w-full flex items-center justify-center gap-2 bg-[#D49B4D] text-white px-4 py-3 rounded-md font-ui font-semibold uppercase tracking-wider text-sm shadow hover:bg-[#C2893D] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>CALL US (+234 818 710 7283)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
