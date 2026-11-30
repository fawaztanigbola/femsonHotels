// import React, { useState } from 'react'
// import InteractiveMap from '../components/InteractiveMap'
// import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
// import { HOTEL_INFO } from '../config/formConfig'
// import Underline from '../components/Underline'

// export default function ContactPage() {
//   const [formSubmitted, setFormSubmitted] = useState(false)
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: 'General Inquiry',
//     message: '',
//   })

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setFormSubmitted(true)
//     setTimeout(() => {
//       setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' })
//     }, 5000)
//   }

//   return (
//     <div className="min-h-screen bg-[#FAF7F2] py-10 sm:py-16">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Header */}
//         <div className="text-center mb-12 sm:mb-16">
//           <span className="text-xs font-bold font-ui uppercase tracking-widest text-[#D49B4D] block mb-1">
//             G E T &nbsp; I N &nbsp; T O U C H
//           </span>
//           <h1 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
//             CONTACT <span className="text-[#D49B4D]">FEMSON HOTELS</span>
//           </h1>
//           <Underline />
//           <p className="font-montserrat text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mt-2">
//             Have questions about room availability, event hosting, or reservations? Reach out to our 24/7 reception team.
//           </p>
//         </div>

//         {/* 4 Info Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
//           <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-start gap-4">
//             <div className="p-3 rounded-xl bg-[#FBF1E4] text-[#D49B4D] shrink-0">
//               <MapPin className="w-6 h-6" />
//             </div>
//             <div>
//               <h4 className="font-heading text-lg font-bold uppercase text-gray-900">Hotel Address</h4>
//               <p className="font-montserrat text-xs text-gray-600 mt-1 leading-relaxed">
//                 {HOTEL_INFO.address}
//               </p>
//               <span className="text-[11px] font-semibold text-[#D49B4D] block mt-1">3 Agric Branches</span>
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-start gap-4">
//             <div className="p-3 rounded-xl bg-[#FBF1E4] text-[#D49B4D] shrink-0">
//               <Phone className="w-6 h-6" />
//             </div>
//             <div>
//               <h4 className="font-heading text-lg font-bold uppercase text-gray-900">Phone Numbers</h4>
//               <div className="space-y-0.5 mt-1 text-xs text-gray-600 font-montserrat">
//                 {HOTEL_INFO.phones.map((p) => (
//                   <a
//                     key={p.number}
//                     href={`tel:${p.tel}`}
//                     className="block hover:text-[#D49B4D] transition-colors"
//                   >
//                     {p.number}
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-start gap-4">
//             <div className="p-3 rounded-xl bg-[#FBF1E4] text-[#D49B4D] shrink-0">
//               <Mail className="w-6 h-6" />
//             </div>
//             <div>
//               <h4 className="font-heading text-lg font-bold uppercase text-gray-900">Email Address</h4>
//               <p className="font-montserrat text-xs text-gray-600 mt-1">
//                 Direct management &amp; reservations:
//               </p>
//               <a
//                 href={`mailto:${HOTEL_INFO.email}`}
//                 className="font-montserrat text-xs font-semibold text-[#D49B4D] hover:underline block mt-1"
//               >
//                 {HOTEL_INFO.email}
//               </a>
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-start gap-4">
//             <div className="p-3 rounded-xl bg-[#FBF1E4] text-[#D49B4D] shrink-0">
//               <Clock className="w-6 h-6" />
//             </div>
//             <div>
//               <h4 className="font-heading text-lg font-bold uppercase text-gray-900">Front Desk Hours</h4>
//               <p className="font-montserrat text-xs text-gray-600 mt-1 leading-relaxed">
//                 24 Hours Daily &bull; 7 Days a Week
//               </p>
//               <span className="text-[11px] text-gray-400 block mt-1">
//                 Check-in: {HOTEL_INFO.checkInTime} &bull; Check-out: {HOTEL_INFO.checkOutTime}
//               </span>
//             </div>
//           </div>

//         </div>

//         {/* Map & Contact Form */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
//           {/* Map Column */}
//           <div className="lg:col-span-6 space-y-6">
//             <InteractiveMap className="min-h-[460px]" />
//           </div>

//           {/* Form Column */}
//           <div className="lg:col-span-6 bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-gray-100">
//             <span className="text-xs font-bold font-ui uppercase tracking-widest text-[#D49B4D] block mb-1">
//               F A S T &nbsp; R E S P O N S E
//             </span>
//             <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-gray-900 mb-6">
//               Send An Inquiry
//             </h3>

//             {formSubmitted ? (
//               <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex items-center gap-3">
//                 <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
//                 <div>
//                   <h5 className="font-bold text-sm">Message Sent Successfully!</h5>
//                   <p className="text-xs text-green-700 mt-0.5">
//                     Thank you. A member of our hotel team will respond to your inquiry via phone or email.
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
//                       Full Name
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       placeholder="Your full name"
//                       value={form.name}
//                       onChange={(e) => setForm({ ...form, name: e.target.value })}
//                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D]"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
//                       Email Address
//                     </label>
//                     <input
//                       type="email"
//                       required
//                       placeholder="you@example.com"
//                       value={form.email}
//                       onChange={(e) => setForm({ ...form, email: e.target.value })}
//                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D]"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
//                       Phone Number
//                     </label>
//                     <input
//                       type="tel"
//                       placeholder="e.g. +234 801 234 5678"
//                       value={form.phone}
//                       onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D]"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
//                       Subject
//                     </label>
//                     <select
//                       value={form.subject}
//                       onChange={(e) => setForm({ ...form, subject: e.target.value })}
//                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D]"
//                     >
//                       <option value="General Inquiry">General Inquiry</option>
//                       <option value="Room Booking">Room Booking</option>
//                       <option value="Corporate / Event Hosting">Corporate / Event Hosting</option>
//                       <option value="Pool / Lounge Access">Pool / Lounge Access</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
//                     Your Message
//                   </label>
//                   <textarea
//                     rows="4"
//                     required
//                     placeholder="Tell us how we can help you..."
//                     value={form.message}
//                     onChange={(e) => setForm({ ...form, message: e.target.value })}
//                     className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#D49B4D] resize-none"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-sm uppercase tracking-wider py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
//                 >
//                   <Send className="w-4 h-4" />
//                   <span>Send Message</span>
//                 </button>
//               </form>
//             )}
//           </div>

//         </div>

//       </div>
//     </div>
//   )
// }


import React from 'react'
import InteractiveMap from '../components/InteractiveMap'
import Underline from '../components/Underline'
import { MapPin, Phone, Mail, CheckCircle, Send } from 'lucide-react'
import { HOTEL_INFO } from '../config/formConfig'
import { useState } from 'react'

const ContactPage = () => {
  const [contactSubmitted, setContactSubmitted] = useState(false)
    const [contactForm, setContactForm] = useState({
      name: '',
      email: '',
      message: '',
    })

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setContactSubmitted(true)
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' })
    }, 4000)
  }

  return (
    <div>
      {/* 5. Contact Us Section */}
      <section id="contact-section" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
              CONTACT <span className="text-[#D49B4D]">US</span>
            </h2>
            <Underline />
          </div>

          {/* Interactive Map Block */}
          <div className="relative isolate z-0 mb-14">
            <InteractiveMap />
          </div>

          {/* Two-Column Contact Information & Get In Touch Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Contact Info */}
            <div className='relative z-20 lg:col-span-6 space-y-6'>
            <div className="bg-white -mt-40 z-20 drop-shadow-xl outline/5 w-4/5 mx-auto px-4 py-6 md:px-8 md:py-10 flex flex-col gap-5 ">
              <span className="text-lg text-center font-bold font-ui uppercase  tracking-widest text-[#D49B4D] block">
                I N F O R M A T I O N
              </span>

              {/* Address */}
              <div className='flex'>
                <MapPin className="size-8 my-auto mr-3 text-[#D49B4D]" />
                <div>
                  <h4 className="font-heading text-lg font-bold uppercase text-gray-900 mb-1 flex items-center gap-2">
                  ADDRESS
                </h4>
                <p className="font-montserrat text-sm text-gray-600 leading-relaxed">
                  {HOTEL_INFO.address}
                </p>
                </div>
                
              </div>

              {/* Phone / Fax */}
              <div className='flex'>
                <Phone className="size-8 my-auto mr-3 text-[#D49B4D]" />
                <div>
                  <h4 className="font-heading text-lg font-bold uppercase text-gray-900 mb-1 flex items-center gap-2">
                  
                    PHONE / RESERVATIONS
                  </h4>
                  <div className="space-y-1 font-montserrat text-sm text-gray-600">
                    {HOTEL_INFO.phones.map((p) => (
                      <a
                        key={p.number}
                        href={`tel:${p.tel}`}
                        className="block hover:text-[#D49B4D] transition-colors"
                      >
                        {p.number}
                      </a>
                    ))}
                  </div>
                </div>
                
              </div>

              {/* Email */}
              <div className='flex'>
                <Mail className="size-8 my-auto mr-3 text-[#D49B4D]" />

                <div>
                  <h4 className="font-heading text-lg font-bold uppercase text-gray-900 mb-1 flex items-center gap-2">
                  
                    E-MAIL
                  </h4>
                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="font-montserrat text-sm text-gray-600 hover:text-[#D49B4D] transition-colors"
                  >
                    {HOTEL_INFO.email}
                  </a>
                </div>
                
              </div>

              
            </div>
            <div className="pt-4 border-t border-gray-100">
                <h3 className="font-heading text-3xl px-4 md:px-8 sm:text-5xl font-bold uppercase text-gray-900 leading-tight">
                  If you have any questions don’t hesitate to reach out to{' '}
                  <span className="text-[#D49B4D]">US</span>
                </h3>
              </div>
            </div>

            {/* Right: Get In Touch Form */}
            <div className="lg:col-span-6 bg-[#FAF7F2] p-6 sm:p-8 rounded-none border border-gray-200/80 shadow-sm">
              <span className="text-lg text-center font-bold font-ui uppercase tracking-widest text-[#D49B4D] block mb-2">
                G E T &nbsp; I N &nbsp; T O U C H
              </span>
              <h3 className="font-heading text-center text-2xl font-bold uppercase text-gray-900 mb-6">
                Send Us a Message
              </h3>

              {contactSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
                  <div>
                    <h5 className="font-bold text-sm">Message Sent Successfully!</h5>
                    <p className="text-xs text-green-700 mt-0.5">
                      Thank you for contacting Femson Hotels. Our customer service team will respond shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Your Message
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Enter your message..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#D49B4D] focus:ring-1 focus:ring-[#D49B4D] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D49B4D] hover:bg-[#C2893D] text-white font-ui font-bold text-sm tracking-wider uppercase px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage