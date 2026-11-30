import React from 'react'
import { Link } from 'react-router-dom'
import { Users } from 'lucide-react'

export default function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col group">
      
      {/* Room Image Container with Price Badge */}
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gold Price Tag on Top-Left */}
        <div className="absolute top-3 left-3 bg-[#D49B4D] text-black font-ui font-bold text-xs sm:text-sm px-3 py-1.5 rounded shadow">
          {room.priceFormatted}
        </div>
        {/* Subtle Bed/Capacity overlay */}
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[11px] px-2 py-0.5 rounded flex items-center gap-1.5">
          <Users className="w-3 h-3 text-[#D49B4D]" />
          <span>{room.capacity}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-heading text-2xl font-bold tracking-wide text-gray-900 uppercase">
              {room.name}
            </h3>
            {room.tag && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D49B4D] bg-[#FBF1E4] px-2 py-0.5 rounded">
                {room.tag}
              </span>
            )}
          </div>
          <p className="font-montserrat text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 mb-6">
            {room.description}
          </p>
        </div>

        {/* Action Buttons: View Details & Book Now */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
          <Link
            to={`/rooms/${room.id}`}
            className="w-full py-2.5 px-3 bg-[#D49B4D] hover:bg-[#C2893D] text-white text-xs sm:text-sm font-ui font-bold uppercase tracking-wider text-center rounded transition-colors shadow-xs hover:shadow active:scale-95"
          >
            View Details
          </Link>
          <Link
            to={`/reservations?room=${room.id}`}
            className="w-full py-2.5 px-3 bg-[#111111] hover:bg-black text-white text-xs sm:text-sm font-ui font-bold uppercase tracking-wider text-center rounded transition-colors shadow-xs hover:shadow active:scale-95"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}
