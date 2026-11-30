import React, { useState } from 'react'
import { ROOMS_DATA } from '../data/roomsData'
import RoomCard from '../components/RoomCard'
import ImageCarousel from '../components/ImageCarousel'
import { SlidersHorizontal } from 'lucide-react'
import Underline from '../components/Underline'

// Images
import room1 from '../assets/sasha-kaunas-TAgGZWz6Qg8-unsplash.jpg'
import room2 from '../assets/point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash.jpg'
import room3 from '../assets/vojtech-bruzek-Yrxr3bsPdS0-unsplash.jpg'

export default function RoomsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const roomHeroSlides = [
    {
      image: room2,
      badge: 'Luxury Stays',
      title: 'Our Signature Rooms & Suites',
      subtitle: 'Designed for restful sleep, business productivity, and unmatched comfort in Ikorodu.',
    },
    {
      image: room1,
      badge: 'Uncompromised Comfort',
      title: 'Relax in Pure Elegance',
      subtitle: 'Every room is equipped with 24/7 power, plush bedding, and high-speed Wi-Fi.',
    },
    {
      image: room3,
      badge: 'Executive Living',
      title: 'Tailored for You',
      subtitle: 'From budget-conscious classic rooms to lavish royal suites.',
    },
  ]

  // Filter logic
  const filteredRooms = ROOMS_DATA.filter((room) => {
    if (activeFilter === 'budget') return room.price <= 30000
    if (activeFilter === 'suites') return room.price > 30000
    return true
  })

  // Sort logic
  const sortedRooms = [...filteredRooms].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    return 0 // default
  })

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-20">
      
      {/* Rooms Hero Carousel */}
      <section className="relative">
        <ImageCarousel
          slides={roomHeroSlides}
          autoPlay={true}
          autoPlayInterval={6000}
          heightClass="h-[360px] sm:h-[440px] md:h-[500px]"
        />
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
            ALL ROOMS &amp; <span className="text-[#D49B4D]">SUITES</span>
          </h1>
          <Underline />
          <p className="font-montserrat text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mt-2">
            Explore our curated selection of 6 accommodation tiers, each crafted for supreme comfort, security, and tranquility.
          </p>
        </div>

        {/* Filter & Sort Bar */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-200/80 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar pb-1 sm:pb-0">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-[#D49B4D] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Rooms ({ROOMS_DATA.length})
            </button>
            <button
              onClick={() => setActiveFilter('budget')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                activeFilter === 'budget'
                  ? 'bg-[#D49B4D] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Standard &amp; Classic (₦20k - ₦30k)
            </button>
            <button
              onClick={() => setActiveFilter('suites')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                activeFilter === 'suites'
                  ? 'bg-[#D49B4D] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Suites &amp; Executive (₦50k - ₦100k)
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs text-gray-500 font-semibold uppercase flex items-center gap-1 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D49B4D]" />
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sortedRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {/* Included with every stay banner */}
        <div className="mt-16 bg-white p-6 sm:p-10 rounded-none border border-gray-200 shadow-sm">
          <div className="text-center mb-6">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold uppercase text-gray-900">
              Included In Every <span className='text-[#D49B4D] '>Femson Stay</span>
            </h3>
            <p className="font-montserrat text-xs text-gray-500 mt-1">
              Standard complimentary amenities across all our rooms and suites
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-xl bg-[#FAF7F2]">
              <span className="text-2xl mb-2 block">⚡</span>
              <h5 className="font-ui font-bold text-xs uppercase text-gray-900">24/7 Guaranteed Power</h5>
              <p className="text-[11px] text-gray-500 mt-1">Uninterrupted electricity with industrial standby generators</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2]">
              <span className="text-2xl mb-2 block">📶</span>
              <h5 className="font-ui font-bold text-xs uppercase text-gray-900">Fast Wi-Fi</h5>
              <p className="text-[11px] text-gray-500 mt-1">Complimentary high-speed internet in every room</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2]">
              <span className="text-2xl mb-2 block">🛡️</span>
              <h5 className="font-ui font-bold text-xs uppercase text-gray-900">24/7 Security</h5>
              <p className="text-[11px] text-gray-500 mt-1">Trained security personnel, CCTV, and gated parking</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2]">
              <span className="text-2xl mb-2 block">🏊</span>
              <h5 className="font-ui font-bold text-xs uppercase text-gray-900">Pool Access</h5>
              <p className="text-[11px] text-gray-500 mt-1">Complimentary access to our sparkling swimming pool</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
