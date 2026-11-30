import React from 'react'
import { CheckCircle2, Phone, MessageCircle, X } from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'

export default function BookingSuccessModal({ isOpen, onClose, bookingDetails }) {
  if (!isOpen || !bookingDetails) return null

  const whatsappMessage = `Hello Femson Hotels, I just submitted a reservation request on your website. 
Booking Ref: ${bookingDetails.referenceCode}
Name: ${bookingDetails.fullName}
Room: ${bookingDetails.roomType}
Dates: ${bookingDetails.checkIn} to ${bookingDetails.checkOut} (${bookingDetails.totalNights} nights)
Total: ₦${bookingDetails.estimatedTotal?.toLocaleString()}
Please confirm my reservation.`

  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 overflow-hidden">
        
        {/* Top gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[#D49B4D]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Green Check */}
        <div className="text-center pt-2">
          <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4 border border-green-200 shadow-xs">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-gray-900 tracking-wide">
            Reservation Received!
          </h3>
          <p className="font-montserrat text-xs sm:text-sm text-gray-600 mt-1 max-w-sm mx-auto">
            Thank you, <strong className="text-gray-900">{bookingDetails.fullName}</strong>. Your reservation details have been delivered to our hotel management team.
          </p>
        </div>

        {/* Booking Reference Box */}
        <div className="mt-6 bg-[#FAF7F2] border border-[#E5A853]/40 rounded-xl p-4 text-center">
          <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest block">
            Booking Reference Number
          </span>
          <span className="font-heading text-2xl font-bold tracking-widest text-[#D49B4D] mt-0.5 block">
            {bookingDetails.referenceCode}
          </span>
        </div>

        {/* Summary Details */}
        <div className="mt-5 space-y-2.5 text-xs sm:text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <div className="flex justify-between py-1 border-b border-gray-200">
            <span className="text-gray-500">Room Selected:</span>
            <span className="font-bold text-gray-900">{bookingDetails.roomType}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-gray-200">
            <span className="text-gray-500">Duration:</span>
            <span className="font-semibold text-gray-900">
              {bookingDetails.checkIn} &rarr; {bookingDetails.checkOut} ({bookingDetails.totalNights} night{bookingDetails.totalNights > 1 ? 's' : ''})
            </span>
          </div>
          <div className="flex justify-between py-1 border-b border-gray-200">
            <span className="text-gray-500">Guests:</span>
            <span className="text-gray-900">
              {bookingDetails.adults} Adult{bookingDetails.adults > 1 ? 's' : ''}
              {bookingDetails.children > 0 && `, ${bookingDetails.children} Child`}
            </span>
          </div>
          {bookingDetails.estimatedTotal > 0 && (
            <div className="flex justify-between py-1 pt-2 font-bold text-base text-gray-900">
              <span>Estimated Total:</span>
              <span className="text-[#D49B4D]">₦{bookingDetails.estimatedTotal.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Quick Contact & Next Steps */}
        <div className="mt-6 space-y-3">
          <p className="text-[11px] text-gray-500 text-center">
            Our front desk will contact you via phone or email to confirm your check-in. Want immediate confirmation?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-2.5 px-3 rounded-lg text-xs font-ui font-bold uppercase tracking-wider transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Reception</span>
            </a>

            <a
              href={`tel:${HOTEL_INFO.primaryPhone}`}
              className="flex items-center justify-center gap-2 bg-[#111111] hover:bg-black text-white py-2.5 px-3 rounded-lg text-xs font-ui font-bold uppercase tracking-wider transition-colors shadow-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Call Front Desk</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full mt-2 py-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider"
          >
            Done &amp; Close
          </button>
        </div>
      </div>
    </div>
  )
}
