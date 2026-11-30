import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'

// Brand Icons
function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l11.733 16h4.267l-11.733-16z" />
      <path d="M4 20l6.768-6.768m3.464-3.464L20 4" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-10 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-neutral-800">
          
          {/* Column 1: Gold Brand Banner Box */}
          <div className="lg:col-span-1">
            <div className="bg-[#E9C284] text-white p-3 shadow-lg">
              <h3 className="font-heading text-2xl font-bold tracking-wider uppercase mb-3 text-white">
                FEMSON HOTEL
              </h3>
              <p className="font-montserrat text-xs leading-relaxed text-white font-medium">
                Our affordable hotels are the best you can get for both business and leisure travellers.
              </p>
              
            </div>
          </div>

          {/* Column 2: Contact Information */}
          <div className="lg:col-span-1 space-y-3">
            <h4 className="font-ui text-base font-semibold tracking-wider text-white uppercase mb-4">
              Contact
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-neutral-400">
              <MapPin className="w-4 h-4 text-[#D49B4D] shrink-0 mt-0.5" />
              <span>{HOTEL_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-neutral-400">
              <Phone className="w-4 h-4 text-[#D49B4D] shrink-0 mt-0.5" />
              <div className="space-y-1">
                {HOTEL_INFO.phones.map((p) => (
                  <a
                    key={p.number}
                    href={`tel:${p.tel}`}
                    className="block hover:text-[#D49B4D] transition-colors"
                  >
                    {p.number}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-neutral-400 pt-1">
              <Mail className="w-4 h-4 text-[#D49B4D] shrink-0" />
              <a
                href={`mailto:${HOTEL_INFO.email}`}
                className="hover:text-[#D49B4D] transition-colors"
              >
                {HOTEL_INFO.email}
              </a>
            </div>
          </div>

          {/* Column 3: Company Links */}
          <div>
            <h4 className="font-ui text-base font-semibold tracking-wider text-white uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/" className="hover:text-[#D49B4D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D49B4D] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-[#D49B4D] transition-colors">
                  Reservations
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-[#D49B4D] transition-colors">
                  Rooms
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D49B4D] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Services */}
          <div>
            <h4 className="font-ui text-base font-semibold tracking-wider text-white uppercase mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <span className="hover:text-white transition-colors cursor-default">
                  Food &amp; Restaurant
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-default">
                  Lounge &amp; Bar
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-default">
                  Swimming Pools
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-default">
                  Sports &amp; Gaming
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-default">
                  24/7 Power &amp; Security
                </span>
              </li>
            </ul>
          </div>

          {/* Column 5: Our Social */}
          <div>
            <h4 className="font-ui text-base font-semibold tracking-wider text-white uppercase mb-4">
              Our Social
            </h4>
            <div className="space-y-3 text-xs text-neutral-400">
              <a
                href={HOTEL_INFO.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#D49B4D] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#D49B4D]" />
                <span>Instagram</span>
              </a>
              <a
                href={HOTEL_INFO.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#D49B4D] transition-colors"
              >
                <FacebookIcon className="w-4 h-4 text-[#D49B4D]" />
                <span>Facebook</span>
              </a>
              <a
                href={HOTEL_INFO.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#D49B4D] transition-colors"
              >
                <TwitterIcon className="w-4 h-4 text-[#D49B4D]" />
                <span>Twitter (X)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 text-center text-xs text-neutral-500">
          <p>&copy; Femson Hotel 2026, All Right Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
