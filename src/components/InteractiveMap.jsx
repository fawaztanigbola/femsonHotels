import React from 'react'
import { MapPin, Star, ExternalLink } from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'

export default function InteractiveMap({ className = '' }) {
  return (
    <div className={`relative w-full rounded-none overflow-hidden shadow-lg border border-gray-200 bg-neutral-100 ${className}`}>
      
      {/* Floating Info Overlay matching design */}
      <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md p-4 rounded-none shadow-md border border-gray-100 w-2/5 sm:max-w-xs text-left">
        <div className="flex items-start justify-between gap-1">
          <div>
            <h4 className="font-heading text-sm md:text-lg font-bold text-gray-900 leading-tight">
              {HOTEL_INFO.name}
            </h4>
            <hr className='text-gray-600/20'></hr>
            <p className="font-montserrat text-xs md:text-xs text-gray-600 mt-1 leading-snug">
              {HOTEL_INFO.address}
            </p>
          </div>
          {/* <div className="flex items-center gap-1 bg-[#FBF1E4] text-[#D49B4D] px-2 py-0.5 rounded text-xs font-bold shrink-0">
            <Star className="w-3.5 h-3.5 fill-[#D49B4D]" />
            <span>{HOTEL_INFO.rating}</span>
          </div> */}
        </div>

        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <a
            href={HOTEL_INFO.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#1B72E8] hover:bg-blue-700 text-white text-xs font-regular md:font-semibold px-3 py-1.5 rounded-lg shadow-xs transition-colors"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          {/* <span className="text-[11px] text-gray-500 font-medium">Ikorodu, Lagos</span> */}
        </div>
      </div>

      {/* Interactive Map Iframe */}
      <div className="w-full h-full min-h-[360px] sm:min-h-[420px] relative">
        <iframe
          title="Femson Hotels Location Map"
          width="100%"
          height="100%"
          className="w-full h-full min-h-[360px] sm:min-h-[420px] border-0"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=3.485%2C6.595%2C3.535%2C6.635&amp;layer=mapnik&amp;marker=6.6180%2C3.5106"
        />

        {/* Custom Marker Overlay in Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-[#D49B4D] text-white flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="w-3 h-1 bg-black/30 rounded-full mx-auto mt-0.5 blur-xs" />
          </div>
          <span className="mt-1 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap">
            Femson Hotels (21 Femson Dr)
          </span>
        </div>
      </div>
    </div>
  )
}
