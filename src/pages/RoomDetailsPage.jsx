import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ROOMS_DATA } from '../data/roomsData'
import ImageCarousel from '../components/ImageCarousel'
import RoomCard from '../components/RoomCard'
import Underline from '../components/Underline'
import {
  Users,
  Bed,
  Maximize2,
  Eye,
  Calendar,
  Phone,
  MessageCircle,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Sparkles,
  Wifi,
  Wind,
  Tv,
  Zap,
  Bath,
  CheckCircle,
  Bell,
  Coffee,
  Briefcase,
  Box,
  Utensils,
  Droplets,
  Home,
  Wine,
  Star,
  Truck,
} from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'

// Helper icon component
function AmenityIcon({ name }) {
  const iconMap = {
    Wifi: <Wifi className="w-5 h-5 text-[#D49B4D]" />,
    Wind: <Wind className="w-5 h-5 text-[#D49B4D]" />,
    Tv: <Tv className="w-5 h-5 text-[#D49B4D]" />,
    Zap: <Zap className="w-5 h-5 text-[#D49B4D]" />,
    Bath: <Bath className="w-5 h-5 text-[#D49B4D]" />,
    CheckCircle: <CheckCircle className="w-5 h-5 text-[#D49B4D]" />,
    Bell: <Bell className="w-5 h-5 text-[#D49B4D]" />,
    Coffee: <Coffee className="w-5 h-5 text-[#D49B4D]" />,
    Briefcase: <Briefcase className="w-5 h-5 text-[#D49B4D]" />,
    Box: <Box className="w-5 h-5 text-[#D49B4D]" />,
    Utensils: <Utensils className="w-5 h-5 text-[#D49B4D]" />,
    Droplets: <Droplets className="w-5 h-5 text-[#D49B4D]" />,
    Home: <Home className="w-5 h-5 text-[#D49B4D]" />,
    Wine: <Wine className="w-5 h-5 text-[#D49B4D]" />,
    Star: <Star className="w-5 h-5 text-[#D49B4D]" />,
    Truck: <Truck className="w-5 h-5 text-[#D49B4D]" />,
    Bed: <Bed className="w-5 h-5 text-[#D49B4D]" />,
    Sparkles: <Sparkles className="w-5 h-5 text-[#D49B4D]" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#D49B4D]" />,
  }

  return iconMap[name] || <Sparkles className="w-5 h-5 text-[#D49B4D]" />
}

export default function RoomDetailsPage() {
  const { id } = useParams()

  const room = ROOMS_DATA.find((r) => r.id === id) || ROOMS_DATA[0]

  // Suggested other rooms
  const otherRooms = ROOMS_DATA.filter((r) => r.id !== room.id).slice(0, 3)

  // Carousel slides of the room
  const slides = room.images.map((img) => ({
    image: img,
    title: `${room.name} — ${room.priceFormatted}`,
    subtitle: room.category,
  }))

  const whatsappInquiryUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Femson Hotels, I am inquiring about booking the ${room.name} (${room.priceFormatted}). Is it available?`
  )}`

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Back */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-[#D49B4D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Rooms</span>
          </Link>
          <div className="text-xs text-gray-400">
            <Link to="/" className="hover:underline">Home</Link> &gt;{' '}
            <Link to="/rooms" className="hover:underline">Rooms</Link> &gt;{' '}
            <span className="text-gray-900 font-bold">{room.name}</span>
          </div>
        </div>

        {/* Room Photo Carousel */}
        <div className="rounded-none overflow-hidden shadow-2xl mb-10 border border-gray-200">
          <ImageCarousel
            slides={slides}
            autoPlay={true}
            autoPlayInterval={5000}
            heightClass="h-[360px] sm:h-[480px] md:h-[580px]"
          />
        </div>

        {/* Main Details Grid: Left Content, Right Sticky Booking Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header Block */}
            <div className="bg-white p-6 sm:p-8 rounded-none shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold font-ui uppercase tracking-widest text-[#D49B4D]">
                    {room.category}
                  </span>
                  <h1 className="font-heading text-3xl sm:text-5xl font-bold uppercase text-gray-900 mt-1">
                    {room.name}
                  </h1>
                </div>

                <div className="text-left sm:text-right bg-[#FAF7F2] px-4 py-3 rounded-xl border border-[#E5A853]/40">
                  <span className="text-xs text-gray-500 font-semibold uppercase block">Nightly Rate</span>
                  <span className="font-heading text-2xl sm:text-3xl font-bold text-[#D49B4D]">
                    {room.priceFormatted}
                  </span>
                </div>
              </div>

              {/* Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-[#D49B4D] shrink-0" />
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase block">Guests</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{room.capacity}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Bed className="w-5 h-5 text-[#D49B4D] shrink-0" />
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase block">Bed Type</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{room.bed}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Maximize2 className="w-5 h-5 text-[#D49B4D] shrink-0" />
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase block">Room Size</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{room.size}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Eye className="w-5 h-5 text-[#D49B4D] shrink-0" />
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase block">Room View</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{room.view}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 sm:p-8 rounded-none shadow-sm border border-gray-100">
              <h3 className="font-heading text-2xl font-bold uppercase text-gray-900 mb-4">
                Room Overview
              </h3>
              <p className="font-montserrat text-sm sm:text-base text-gray-600 leading-relaxed">
                {room.longDescription}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="bg-white p-6 sm:p-8 rounded-none shadow-sm border border-gray-100">
              <h3 className="font-heading text-2xl font-bold uppercase text-gray-900 mb-6">
                Room Amenities &amp; Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {room.amenities.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-gray-100"
                  >
                    <div className="p-2 rounded-lg bg-white shadow-xs">
                      <AmenityIcon name={item.icon} />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-gray-800">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Stay Policies */}
            <div className="bg-white p-6 sm:p-8 rounded-none shadow-sm border border-gray-100">
              <h3 className="font-heading text-2xl font-bold uppercase text-gray-900 mb-4">
                Check-in &amp; Hotel Policies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#D49B4D] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block">Check-in / Check-out Times</strong>
                    <span>Check-in: 2:00 PM &bull; Check-out: 12:00 PM (Noon)</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D49B4D] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block">Security &amp; Power</strong>
                    <span>24/7 CCTV surveillance, perimeter security, and standby generators.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Reservation Action Box */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-none shadow-xl border-2 border-[#D49B4D]/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#D49B4D]" />

              <h4 className="font-heading text-2xl font-bold uppercase text-gray-900 mb-2">
                Reserve This Room
              </h4>
              <p className="font-montserrat text-xs text-gray-500 mb-6">
                Fast confirmation with direct connection to our Google Form &amp; hotel reservations team.
              </p>

              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-gray-200 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500 uppercase">Starting at</span>
                  <span className="font-heading text-2xl font-bold text-[#D49B4D]">
                    {room.priceFormatted}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 block mt-1">
                  Complimentary pool &amp; Wi-Fi access included
                </span>
              </div>

              {/* Direct Booking CTA */}
              <Link
                to={`/reservations?room=${room.id}`}
                className="w-full bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-sm tracking-wider uppercase py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 mb-3"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK THIS ROOM NOW</span>
              </Link>

              {/* WhatsApp Quick Chat */}
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-ui font-bold text-xs tracking-wider uppercase py-3 px-4 rounded-lg shadow-xs hover:shadow transition-all duration-200 flex items-center justify-center gap-2 mb-3"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Ask on WhatsApp</span>
              </a>

              {/* Call Reception */}
              <a
                href={`tel:${HOTEL_INFO.primaryPhone}`}
                className="w-full bg-[#111111] hover:bg-black text-white font-ui font-semibold text-xs tracking-wider uppercase py-3 px-4 rounded-lg shadow-xs hover:shadow transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Front Desk (+234 818 710 7283)</span>
              </a>
            </div>

            {/* Need Assistance Helper Card */}
            <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-gray-200">
              <h5 className="font-heading text-lg font-bold uppercase text-gray-900 mb-1">
                Traveling for Business?
              </h5>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                We accommodate corporate groups, executive retreats, and long-term stays with customized billing and conference services.
              </p>
              <a
                href={`mailto:${HOTEL_INFO.email}`}
                className="text-xs font-bold text-[#D49B4D] hover:underline"
              >
                Inquire About Corporate Rates &rarr;
              </a>
            </div>
          </div>

        </div>

        {/* Other Recommended Rooms */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="text-center mb-10">
            <h3 className="font-heading text-3xl font-bold uppercase text-gray-900">
              Other Accommodations You Might Like
            </h3>
            <Underline />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {otherRooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
