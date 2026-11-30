import React from 'react'
import Underline from './Underline'
import buildingImg from '../assets/Femson-building1.jpg'

const AboutSect = () => {
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8">
        
        {/* Decorative Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-gray-900">
            WELCOME TO <span className="text-[#E9C284]">FEMSON HOTELS</span>
          </h2>
          {/* Triple Gold Line Decorator */}
          <Underline />
        </div>

        {/* About Grid: Building Image Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-0">
          
          {/* Left: Building Photo */}
          <div className="">
            <div className=" rounded-none overflow-hidden shadow-2xl w-full h-64 sm:h-72 lg:h-150 bg-neutral-200">
              <img
                src={buildingImg}
                alt="Femson Hotel Building Exterior"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" /> */}
              {/* <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded-lg border border-white/10 font-ui tracking-wider uppercase">
                Femson Hotel &bull; Suite &bull; Bar &bull; Club
              </div> */}
            </div>
          </div>

          {/* Right: About Story */}
          <div className="relative z-10 bg-white shadow-lg p-6
      mx-4 -mt-20            /* mobile: overlaps bottom of image */
      lg:mx-0 lg:mt-0 lg:-ml-24 lg:p-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-xs font-bold font-ui uppercase tracking-widest text-[#D49B4D]">
                A B O U T &nbsp; U S
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
              The Most Preferred Hotel in Ikorodu
            </h3>

            <div className="space-y-4 font-montserrat text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                Femson Hotels is a name you can trust for comfort, convenience, and genuine hospitality in Ikorodu, Lagos. With three branches around the Agric area, a Femson stay is always close to where you need to be.
              </p>
              <p>
                Each of our hotels offers a perfect blend of business and leisure, with comfortable rooms, quality dining, and relaxing amenities in one welcoming space. We pair these with warm, attentive service that meets high standards.
              </p>
              <p>
                Your security is our priority, and our caring team is always on hand to make every stay memorable.
              </p>
            </div>

            {/* Brand Motto */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="font-heading font-bold text-sm sm:text-base text-gray-800 ">
                <span className="text-gray-900 font-bold">Femson Hotels.</span>{' '}
                <span className="text-[#D49B4D]">Your comfort,</span>{' '}
                <span className="text-gray-900">Our commitment.</span>
              </p>
            </div>
          </div>
        </div>
      </section>
  )
}

export default AboutSect