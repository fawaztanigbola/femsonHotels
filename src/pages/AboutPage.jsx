import React from 'react'
import { Link } from 'react-router-dom'
import ImageCarousel from '../components/ImageCarousel'
import { ShieldCheck, Zap, HeartHandshake, Utensils, Star } from 'lucide-react'
import Underline from '../components/Underline'
import AboutSect from '../components/AboutSect'

// Assets
import buildingImg from '../assets/Femson-building1.jpg'
import poolImg from '../assets/Femson-pool.webp'
import loungeImg from '../assets/femson-lounge.webp'
import restaurantImg from '../assets/restaurant.jpg'
import hotelFrontImg from '../assets/Femson.jpg'

export default function AboutPage() {
  const aboutSlides = [
    {
      image: buildingImg,
      badge: 'About Femson Hotels',
      title: 'A Legacy of Genuine Hospitality',
      subtitle: 'The Most Preferred Hotel in Ikorodu, Lagos across three strategic branches in Agric.',
    },
    {
      image: loungeImg,
      badge: 'Comfort & Elegance',
      title: 'Designed for Business & Leisure',
      subtitle: 'Modern lounges, serene executive rooms, and world-class attentive service.',
    },
    {
      image: poolImg,
      badge: 'Our Amenities',
      title: 'Relaxation at Its Best',
      subtitle: 'Sparkling swimming pool, outdoor seating, and exceptional dining.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      
      {/* 1. Hero Carousel */}
      <section className="relative">
        <ImageCarousel
          slides={aboutSlides}
          autoPlay={true}
          autoPlayInterval={5500}
          heightClass="h-[380px] sm:h-[480px] md:h-[560px]"
        />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        {/* 2. Our Story Section */}
        <AboutSect />

        {/* 3. Core Hospitality Pillars */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-gray-900">
              Why Guests Choose <span className="text-[#D49B4D]">Femson</span>
            </h3>
            <Underline />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-6 rounded-none shadow-xs border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FBF1E4] text-[#D49B4D] flex items-center justify-center mb-4">
                <HeartHandshake className="size-12 mx-auto" />
              </div>
              <h4 className="font-heading text-xl font-bold uppercase text-gray-900 mb-2">
                Attentive Service
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Trained staff dedicated to warm hospitality, instant response, and personalized guest support from check-in to check-out.
              </p>
            </div>

            <div className="bg-white p-6 rounded-none shadow-xs border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FBF1E4] text-[#D49B4D] flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 lg:size-12" />
              </div>
              <h4 className="font-heading text-xl font-bold uppercase text-gray-900 mb-2">
                24/7 Power Supply
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Uninterrupted electricity guaranteed with heavy-duty commercial standby generators and backup power systems.
              </p>
            </div>

            <div className="bg-white p-6 rounded-none shadow-xs border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FBF1E4] text-[#D49B4D] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 lg:size-12" />
              </div>
              <h4 className="font-heading text-xl font-bold uppercase text-gray-900 mb-2">
                Strict Security
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Gated compounds with 24/7 security personnel, monitored CCTV cameras, and safe on-site guest parking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-none shadow-xs border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FBF1E4] text-[#D49B4D] flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6 lg:size-12" />
              </div>
              <h4 className="font-heading text-xl font-bold uppercase text-gray-900 mb-2">
                Culinary Excellence
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Freshly prepared meals ranging from local Nigerian favorites to continental delicacies, served with refreshing drinks.
              </p>
            </div>

          </div>
        </div>

        {/* 4. Photo Gallery Grid */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="font-heading text-3xl font-bold uppercase text-gray-900">
              Inside <span className="text-[#D49B4D]">Femson Hotels</span>
            </h3>
            <p className="font-montserrat text-xs sm:text-sm text-gray-500 mt-1">
              Take a closer look at our premises, amenities, and spaces
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-none overflow-hidden shadow aspect-[4/3] group relative">
              <img
                src={poolImg}
                alt="Femson Swimming Pool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-ui font-bold text-sm tracking-wider uppercase">Sparkling Pool &amp; Sun Deck</span>
              </div>
            </div>

            <div className="rounded-none overflow-hidden shadow aspect-[4/3] group relative">
              <img
                src={loungeImg}
                alt="Femson Lounge"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-ui font-bold text-sm tracking-wider uppercase">Executive VIP Lounge</span>
              </div>
            </div>

            <div className="rounded-none overflow-hidden shadow aspect-[4/3] group relative">
              <img
                src={restaurantImg}
                alt="Femson Restaurant"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-ui font-bold text-sm tracking-wider uppercase">Welcoming Restaurant</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Booking Call to Action */}
        <div className="bg-[#0A0A0A] text-white rounded-none p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-[#D49B4D]/20 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold font-ui uppercase tracking-widest text-[#D49B4D]">
              Ready For A Restful Experience?
            </span>
            <h3 className="font-heading text-3xl sm:text-5xl font-bold uppercase leading-tight">
              Book Your Stay With Us Today
            </h3>
            <p className="font-montserrat text-xs sm:text-sm text-neutral-300">
              Enjoy comfortable rooms starting from just ₦20,000 per night with 24/7 power, high-speed Wi-Fi, and pool access.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/reservations"
                className="bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-sm uppercase tracking-wider py-3.5 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
              >
                Make A Reservation
              </Link>
              <Link
                to="/rooms"
                className="bg-transparent hover:bg-white/10 text-white border border-white/40 font-ui font-bold text-sm uppercase tracking-wider py-3.5 px-8 rounded-lg transition-colors"
              >
                View Room Rates
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
