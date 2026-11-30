import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Users } from 'lucide-react'

export default function QuickBookingBar() {
  const navigate = useNavigate()
  
  const [dates, setDates] = useState(() => {
    const today = new Date().toISOString().split('T')[0]
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    return { checkIn: today, checkOut: tomorrow }
  })
  const [adults, setAdults] = useState('1')
  const [children, setChildren] = useState('0')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Pass queries to Reservations page
    const params = new URLSearchParams({
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
      adults,
      children,
    })
    navigate(`/reservations?${params.toString()}`)
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 relative z-20 -mt-12 sm:-mt-16">
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 sm:p-6 md:p-8 backdrop-blur-lg">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          
          {/* Check-in */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D49B4D]" />
              Check-in
            </label>
            <input
              type="date"
              value={dates.checkIn}
              onChange={(e) => {
                const newCheckIn = e.target.value
                let newCheckOut = dates.checkOut
                if (newCheckIn >= dates.checkOut) {
                  newCheckOut = new Date(new Date(newCheckIn).getTime() + 86400000)
                    .toISOString()
                    .split('T')[0]
                }
                setDates({ checkIn: newCheckIn, checkOut: newCheckOut })
              }}
              required
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D49B4D]" />
              Check-out
            </label>
            <input
              type="date"
              min={dates.checkIn}
              value={dates.checkOut}
              onChange={(e) => setDates((prev) => ({ ...prev, checkOut: e.target.value }))}
              required
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
            />
          </div>

          {/* Adults */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#D49B4D]" />
              Adult
            </label>
            <select
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="3">3 Adults</option>
              <option value="4">4 Adults</option>
              <option value="5">5+ Adults</option>
            </select>
          </div>

          {/* Children */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#D49B4D]" />
              Child
            </label>
            <select
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
            >
              <option value="0">0 Child</option>
              <option value="1">1 Child</option>
              <option value="2">2 Children</option>
              <option value="3">3 Children</option>
              <option value="4">4+ Children</option>
            </select>
          </div>

          {/* Submit CTA */}
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="w-full bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-sm tracking-wider uppercase py-3 px-4 rounded-lg shadow-md hover:shadow-lg active:scale-95 transition-all duration-200"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
