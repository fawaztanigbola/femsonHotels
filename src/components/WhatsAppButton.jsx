import React from 'react'
import { MessageCircle } from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Femson Hotels, I would like to inquire about room availability and reservations.'
  )}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none"
      title="Chat with Reception"
    >
      <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
      <span className="text-xs font-ui font-bold uppercase tracking-wider hidden sm:inline-block">
        WhatsApp Us
      </span>
    </a>
  )
}
