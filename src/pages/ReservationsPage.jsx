import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Calendar, User, Mail, Phone, Bed, Users, ShieldCheck, ChevronDown } from 'lucide-react'
import { ROOMS_DATA } from '../data/roomsData'
import { COUNTRY_CODES } from '../data/countryCodes'
import { GOOGLE_FORM_CONFIG } from '../config/formConfig'
import BookingSuccessModal from '../components/BookingSuccessModal'
import Underline from '../components/Underline'

// Images
import architecturalImg from '../assets/joel-filipe-RFDP7_80v5A-unsplash.jpg'

// Helpers
function getInitialDates() {
  const now = new Date()
  const today = now.toISOString().split('T')[0]
  const tomorrow = new Date(now.getTime() + 86400000).toISOString().split('T')[0]
  return { today, tomorrow }
}

function createReferenceCode() {
  return 'FEM-' + Date.now().toString().slice(-6)
}

export default function ReservationsPage() {
  const [searchParams] = useSearchParams()

  // Form State with lazy initializers from URL params
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]) // Default: Nigeria +234
  const [phoneLocalNumber, setPhoneLocalNumber] = useState('')
  
  const [roomType, setRoomType] = useState(() => searchParams.get('room') || 'classic')
  const [checkIn, setCheckIn] = useState(() => searchParams.get('checkIn') || getInitialDates().today)
  const [checkOut, setCheckOut] = useState(() => searchParams.get('checkOut') || getInitialDates().tomorrow)
  const [adults, setAdults] = useState(() => searchParams.get('adults') || '1')
  const [children, setChildren] = useState(() => searchParams.get('children') || '0')
  const [specialNotes, setSpecialNotes] = useState('')

  const [loading, setLoading] = useState(false)
  const [successModalOpen, setSuccessModalOpen] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  // Find currently selected room
  const currentRoomObj =
    ROOMS_DATA.find((r) => r.id === roomType) ||
    ROOMS_DATA.find((r) => r.name.toLowerCase() === roomType.toLowerCase()) ||
    ROOMS_DATA[0]

  // Calculate nights & estimated total
  const calculateNights = () => {
    const d1 = new Date(checkIn)
    const d2 = new Date(checkOut)
    const diffTime = d2.getTime() - d1.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 1
  }

  const totalNights = calculateNights()
  const estimatedTotal = currentRoomObj ? currentRoomObj.price * totalNights : 0

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const fullPhoneNumber = `${selectedCountry.dialCode} ${phoneLocalNumber.trim()}`
    const referenceCode = createReferenceCode()

    // Build form data for Google Form
    const formData = new FormData()
    formData.append(GOOGLE_FORM_CONFIG.entries.fullName, fullName)
    formData.append(GOOGLE_FORM_CONFIG.entries.email, email)
    formData.append(GOOGLE_FORM_CONFIG.entries.phone, fullPhoneNumber)
    formData.append(GOOGLE_FORM_CONFIG.entries.roomType, currentRoomObj.name)
    formData.append(GOOGLE_FORM_CONFIG.entries.checkIn, checkIn)
    formData.append(GOOGLE_FORM_CONFIG.entries.checkOut, checkOut)
    formData.append(GOOGLE_FORM_CONFIG.entries.adults, adults)
    formData.append(GOOGLE_FORM_CONFIG.entries.children, children)
    formData.append(GOOGLE_FORM_CONFIG.entries.specialNotes, specialNotes || 'None')

    try {
      // POST to Google Form response endpoint with no-cors mode
      await fetch(GOOGLE_FORM_CONFIG.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      })
    } catch (err) {
      console.warn('Google Form submission ping completed:', err)
    }

    // Set confirmed state and open success modal
    const bookingDetails = {
      referenceCode,
      fullName,
      email,
      phone: fullPhoneNumber,
      roomType: currentRoomObj.name,
      checkIn,
      checkOut,
      totalNights,
      adults,
      children,
      estimatedTotal,
      specialNotes,
    }

    setConfirmedBooking(bookingDetails)
    setLoading(false)
    setSuccessModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2]  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* Split Layout: Architectural Visual Left, Booking Form Right (Design Page 4 & 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Visual Hotel Architecture with Overlay Card */}
          <div className="hidden lg:block lg:col-span-5 sticky top-0 ">
            <div className="relative rounded-bl-[12rem] overflow-hidden shadow-2xl bg-neutral-900 mb-3  border-gray-200">
              <img
                src={architecturalImg}
                alt="Femson Hotels Modern Architecture"
                className="w-full h-[620px] object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Overlay Content Box */}
              <div className="absolute bottom-30 left-50 right-0 bg-[#FAF7F2] backdrop-blur-md p-6 rounded-none shadow-xl  border-white/40">
                <h3 className="font-heading text-3xl font-bold text-gray-900 leading-tight uppercase">
                  Get The Best Of <br />
                  <span className="text-[#D49B4D]">ROOMS...</span>
                </h3>
                {/* <p className="font-montserrat text-xs text-gray-600 mt-2 leading-relaxed">
                  Experience top-tier security, uninterrupted 24/7 power, complimentary amenities, and unrivaled customer care in Ikorodu.
                </p> */}
              </div>
            </div>
          </div>

          {/* Right Column: The Reservation Form */}
          <div className='lg:col-span-7 py-10 sm:py-16'>
            {/* Main Section Header */}
            <div className="text-center mb-10 sm:mb-14">
              <h1 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
                OUR <span className="text-[#D49B4D]">RESERVATIONS</span>
              </h1>
              <Underline />
              <p className="font-montserrat text-xs sm:text-sm text-gray-500 max-w-md mx-auto mt-2">
                Secure your stay with direct confirmation. Our staff is standing by to prepare your luxury suite.
              </p>
            </div>

            <div className=" bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-10">
            
            
            <div className="text-center sm:text-left mb-8 pb-6 border-b border-gray-100">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 text-center uppercase">
                Make Your Reservations <span className="text-[#D49B4D]">Here</span>
              </h2>
              <p className="font-montserrat text-center text-xs sm:text-sm text-gray-500 mt-1">
                Enter your details to book a stay with us
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#D49B4D]" />
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. guest@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
                />
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#D49B4D]" />
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
                />
              </div>

              {/* Phone Number with International Country Code Selector */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#D49B4D]" />
                  Phone Number (International Selector)
                </label>
                <div className="flex gap-2">
                  {/* Country Selector Dropdown */}
                  <div className="relative shrink-0 w-32 sm:w-40">
                    <select
                      value={selectedCountry.code}
                      onChange={(e) => {
                        const found = COUNTRY_CODES.find((c) => c.code === e.target.value)
                        if (found) setSelectedCountry(found)
                      }}
                      className="w-full appearance-none px-3 py-3 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 font-semibold focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] pr-8"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.dialCode} ({c.name})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  {/* Local Phone Input */}
                  <input
                    type="tel"
                    required
                    placeholder={`e.g. ${selectedCountry.placeholder}`}
                    value={phoneLocalNumber}
                    onChange={(e) => setPhoneLocalNumber(e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
                  />
                </div>
              </div>

              {/* Room Selection Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-[#D49B4D]" />
                  Rooms
                </label>
                <div className="relative">
                  <select
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="w-full appearance-none px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 font-medium focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] pr-10"
                  >
                    {ROOMS_DATA.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — {r.priceFormatted} ({r.bed})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Check-in & Check-out Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D49B4D]" />
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => {
                      const newIn = e.target.value
                      let newOut = checkOut
                      if (newIn >= checkOut) {
                        newOut = new Date(new Date(newIn).getTime() + 86400000)
                          .toISOString()
                          .split('T')[0]
                      }
                      setCheckIn(newIn)
                      setCheckOut(newOut)
                    }}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D49B4D]" />
                    Check-out
                  </label>
                  <input
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D]"
                  />
                </div>
              </div>

              {/* Adults & Children Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#D49B4D]" />
                    Adult
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D]"
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4">4 Adults</option>
                    <option value="5">5+ Adults</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#D49B4D]" />
                    Children
                  </label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D]"
                  >
                    <option value="0">0 Children</option>
                    <option value="1">1 Child</option>
                    <option value="2">2 Children</option>
                    <option value="3">3 Children</option>
                    <option value="4">4+ Children</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Special Requests / Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Airport pickup assistance, late check-in, extra towels"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D]"
                />
              </div>

              {/* Dynamic Rate Summary Card */}
              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E5A853]/40 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 font-semibold block">Estimated Total ({totalNights} Night{totalNights > 1 ? 's' : ''})</span>
                  <span className="text-xs text-gray-400">Rate: ₦{currentRoomObj.price.toLocaleString()} / night</span>
                </div>
                <div className="text-right">
                  <span className="font-heading text-2xl sm:text-3xl font-bold text-[#D49B4D]">
                    ₦{estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Submit Button (BOOK NOW) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-base tracking-widest uppercase py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Reservation...</span>
                  </>
                ) : (
                  <span>BOOK NOW</span>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Your reservation is safely forwarded directly to hotel management.</span>
              </div>
            </form>
          </div>
          </div>
          

        </div>
      </div>

      {/* Confirmation Modal */}
      <BookingSuccessModal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        bookingDetails={confirmedBooking}
      />
    </div>
  )
}
