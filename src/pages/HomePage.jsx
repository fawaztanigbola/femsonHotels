import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, MapPin, Phone, Mail, Send,} from 'lucide-react'
import ImageCarousel from '../components/ImageCarousel'
import QuickBookingBar from '../components/QuickBookingBar'
import RoomCard from '../components/RoomCard'
import Underline from '../components/Underline'

import { ROOMS_DATA } from '../data/roomsData'
import { HOTEL_INFO } from '../config/formConfig'

// Assets
import linus from '../assets/linus-mimietz-p3UWyaujtQo-unsplash.jpg'
import poolImg from '../assets/Femson-pool.webp'
import loungeImg from '../assets/femson-lounge.webp'
import restaurantImg from '../assets/restaurant.jpg'
import roomCoverImg from '../assets/sasha-kaunas-TAgGZWz6Qg8-unsplash.jpg'
import AboutSect from '../components/AboutSect'
import ContactPage from './ContactPage'

export default function HomePage() {
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  // Hero Carousel slides
  const heroSlides = [
    {
      image: linus,
      badge: 'Welcome to Ikorodu',
      title: 'Experience Genuine Hospitality',
      subtitle: 'The Most Preferred Hotel across 3 prime Agric locations in Ikorodu, Lagos.',
      buttonText: 'Explore Rooms',
      buttonLink: '#rooms-section',
    },
    {
      image: poolImg,
      badge: 'Relaxation & Leisure',
      title: 'Sparkling Pools & Cabana Bar',
      subtitle: 'Dive into serenity with poolside refreshments and warm Lagos sunshine.',
      buttonText: 'Book A Stay',
      buttonLink: '/reservations',
    },
    {
      image: loungeImg,
      badge: 'Executive Comfort',
      title: 'Ultra-Comfortable Suites & Lounge',
      subtitle: '24/7 Power, high-speed Wi-Fi, and executive privileges for business and leisure.',
      buttonText: 'View Suites',
      buttonLink: '/rooms',
    },
    {
      image: restaurantImg,
      badge: 'Fine Dining',
      title: 'Delicious Cuisine & Drinks',
      subtitle: 'Fresh locally inspired delicacies and international dishes prepared by top chefs.',
      buttonText: 'Our Services',
      buttonLink: '#services-section',
    },
  ]

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setContactSubmitted(true)
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' })
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-[#F9F9FB]">
      
      {/* 1. Hero Section with Sliding Image Carousel */}
      <section className="relative bg-[#F9F9FB]">
        <ImageCarousel
          slides={heroSlides}
          autoPlay={true}
          autoPlayInterval={5500}
          heightClass="h-[480px] sm:h-[560px] md:h-[640px] lg:h-[720px]"
        />
        {/* Floating Quick Booking Bar */}
        <QuickBookingBar />
      </section>

      {/* 2. Welcome to Femson Hotels & About Us Section */}
      <AboutSect />

      {/* 3. Our Rooms Section */}
      <section id="rooms-section" className="py-16 sm:py-20 bg-white border-y border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
              OUR <span className="text-[#D49B4D]">ROOMS</span>
            </h2>
            <Underline />
            <p className="font-montserrat text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mt-3">
              From comfortable standard rooms to expansive presidential suites, find the perfect sanctuary for your stay in Ikorodu.
            </p>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {ROOMS_DATA.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          {/* Mobile "View All Rooms" CTA button as seen on mobile design */}
          <div className="mt-10 text-center md:hidden">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 bg-[#D49B4D] text-white px-6 py-3 rounded-lg font-ui font-bold text-sm tracking-wider uppercase shadow hover:bg-[#C2893D] transition-colors"
            >
              <span>VIEW ALL ROOMS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Our Services Section with Golden Accent Banner */}
      <section id="services-section" className="py-16 sm:py-24 bg-[#E9BD84] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
              OUR <span className="text-white">SERVICES</span>
            </h2>
            <Underline bg= "bg-white"/>
          </div>

          {/* 3 Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            
            {/* Service 1: Rooms */}
            <div className="relative rounded-none overflow-hidden shadow-lg aspect-[3/4] group">
              <img
                src={roomCoverImg}
                alt="Rooms Service"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase mb-2 text-[#F5D6A0]">
                  Rooms
                </h3>
                <p className="font-montserrat text-xs sm:text-sm text-neutral-200 leading-relaxed">
                  Spacious and stylishly designed, with superior bedding, a separate seating area, and premium bath amenities. Ideal for guests who want extra room to unwind.
                </p>
              </div>
            </div>

            {/* Service 2: Pools */}
            <div className="relative rounded-none overflow-hidden shadow-lg aspect-[3/4] group">
              <img
                src={poolImg}
                alt="Swimming Pools"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase mb-2 text-[#F5D6A0]">
                  Pools
                </h3>
                <p className="font-montserrat text-xs sm:text-sm text-neutral-200 leading-relaxed">
                  Dive into relaxation at our sparkling pools. Swim, soak, or lounge in the sun, with poolside drinks and snacks delivered right to you.
                </p>
              </div>
            </div>

            {/* Service 3: Restaurant */}
            <div className="relative flex-col rounded-none overflow-hidden shadow-lg aspect-[3/4] group">
              <img
                src={restaurantImg}
                alt="Restaurant & Dining"
                className="w-full h-full object-cover transition-transform duration-700 flex-none group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase mb-2 text-[#F5D6A0]">
                  Restaurant
                </h3>
                <p className="font-montserrat text-xs sm:text-sm text-neutral-200 leading-relaxed">
                  Savor fresh, locally inspired dishes in our welcoming dining room. From a hearty breakfast to relaxed dinners, every meal is crafted with care and served with warm hospitality.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <ContactPage />

    </div>
  )
}
