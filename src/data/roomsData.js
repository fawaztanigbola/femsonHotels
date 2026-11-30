// Detailed data for Femson Hotels rooms and suites

import roomImg1 from '../assets/sasha-kaunas-TAgGZWz6Qg8-unsplash.jpg'
import roomImg2 from '../assets/linus-mimietz-p3UWyaujtQo-unsplash.jpg'
import roomImg3 from '../assets/point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash.jpg'
import roomImg4 from '../assets/vojtech-bruzek-Yrxr3bsPdS0-unsplash.jpg'
import loungeImg from '../assets/femson-lounge.webp'
import poolImg from '../assets/Femson-pool.webp'
import buildingImg from '../assets/Femson-building1.jpg'

export const ROOMS_DATA = [
  {
    id: 'standard',
    name: 'Standard',
    category: 'Standard Room',
    price: 20000,
    priceFormatted: '₦20,000/Night',
    tag: 'Best Value',
    description:
      'Comfortable and well-appointed rooms with all the essentials for a relaxing stay. Ideal for solo travelers and couples seeking great value without compromising on quality.',
    longDescription:
      'The Standard Room at Femson Hotels offers an inviting blend of cozy relaxation and modern essentials. Outfitted with plush bedding, split-unit air conditioning, high-speed Wi-Fi, and a dedicated en-suite bathroom with 24/7 hot water, it is the premier choice for travelers looking for immaculate comfort at an affordable rate in Ikorodu.',
    capacity: '1 - 2 Guests',
    bed: '1 Queen Bed',
    size: '22 m² / 236 sq ft',
    view: 'Courtyard View',
    images: [roomImg1, roomImg2, loungeImg],
    featured: true,
    amenities: [
      { name: 'High-Speed Wi-Fi', icon: 'Wifi' },
      { name: 'Air Conditioning', icon: 'Wind' },
      { name: 'Flat Screen TV (DSTV)', icon: 'Tv' },
      { name: '24/7 Power Supply', icon: 'Zap' },
      { name: 'En-suite Bathroom & Hot Shower', icon: 'Bath' },
      { name: 'Complimentary Toiletries', icon: 'Sparkles' },
      { name: 'Daily Housekeeping', icon: 'CheckCircle' },
      { name: 'Room Service', icon: 'Bell' },
    ],
  },
  {
    id: 'classic',
    name: 'Classic',
    category: 'Classic Room',
    price: 25000,
    priceFormatted: '₦25,000/Night',
    tag: 'Popular Choice',
    description:
      'Timeless elegance meets modern comfort. These rooms feature tasteful décor, plush bedding, and a cozy atmosphere, perfect for guests who appreciate refined simplicity.',
    longDescription:
      'The Classic Room elevates your stay with thoughtful interior design, warm ambient lighting, and enhanced space. Designed for guests who value quiet sophistication, this room features a comfortable reading/work desk, mini-refrigerator, and premium bed linens for an uninterrupted night of rest.',
    capacity: '2 Guests',
    bed: '1 Queen Bed',
    size: '26 m² / 280 sq ft',
    view: 'City / Quiet Wing',
    images: [roomImg2, roomImg3, poolImg],
    featured: true,
    amenities: [
      { name: 'High-Speed Wi-Fi', icon: 'Wifi' },
      { name: 'Quiet Split AC', icon: 'Wind' },
      { name: 'Smart Flat Screen TV', icon: 'Tv' },
      { name: '24/7 Generator & Solar Backup', icon: 'Zap' },
      { name: 'Mini Refrigerator', icon: 'Coffee' },
      { name: 'Work Desk & Lamp', icon: 'Briefcase' },
      { name: 'En-suite Bathroom & Toiletries', icon: 'Bath' },
      { name: '24/7 Security & Keycard Access', icon: 'ShieldCheck' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    category: 'Premium Room',
    price: 30000,
    priceFormatted: '₦30,000/Night',
    tag: 'Upgraded Comfort',
    description:
      'A step above the ordinary, with more space, upgraded furnishings, and enhanced amenities. Enjoy added comfort and thoughtful touches for a more indulgent stay.',
    longDescription:
      'Step into extra space and refined finishes in our Premium Room. Featuring an expansive king bed, ergonomic desk, custom wardrobe, and complimentary tea/coffee station, this room caters to both business executives and vacationers seeking luxury at a sensible price point.',
    capacity: '2 Guests',
    bed: '1 King Bed',
    size: '32 m² / 344 sq ft',
    view: 'Pool / Garden View',
    images: [roomImg3, roomImg4, loungeImg],
    featured: true,
    amenities: [
      { name: 'Ultra High-Speed Wi-Fi', icon: 'Wifi' },
      { name: 'King Bed with Orthopedic Mattress', icon: 'Bed' },
      { name: 'Smart TV with Streaming Apps', icon: 'Tv' },
      { name: 'Tea & Coffee Maker', icon: 'Coffee' },
      { name: 'Mini Refrigerator', icon: 'Box' },
      { name: '24/7 Room Service & Dining', icon: 'Utensils' },
      { name: 'Complimentary Bottled Water', icon: 'Droplets' },
      { name: 'Luxury Bath Towels & Slippers', icon: 'Bath' },
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe',
    category: 'Deluxe Suite',
    price: 50000,
    priceFormatted: '₦50,000/Night',
    tag: 'Spacious Suite',
    description:
      'Spacious and stylishly designed, with superior bedding, a separate seating area, and premium bath amenities. Ideal for guests who want extra room to unwind.',
    longDescription:
      'The Deluxe Suite is a sanctuary of comfort and style. Featuring a separated parlor seating area with cozy sofas, a dedicated dining/workspace nook, and a spacious bathroom with luxury fittings, this suite gives you ample breathing space to entertain guests or unwind in total peace.',
    capacity: '2 - 3 Guests',
    bed: '1 Super King Bed + Sofa',
    size: '40 m² / 430 sq ft',
    view: 'Panoramic View',
    images: [roomImg4, roomImg1, buildingImg],
    featured: true,
    amenities: [
      { name: 'Private Living / Seating Area', icon: 'Home' },
      { name: 'Super King Bed', icon: 'Bed' },
      { name: 'High-Speed Fiber Wi-Fi', icon: 'Wifi' },
      { name: '2 Large Smart TVs', icon: 'Tv' },
      { name: 'Mini Bar & Electric Kettle', icon: 'Coffee' },
      { name: 'Complimentary Breakfast for 1', icon: 'Utensils' },
      { name: 'Executive Workstation', icon: 'Briefcase' },
      { name: 'VIP Concierge & Laundry Service', icon: 'Sparkles' },
    ],
  },
  {
    id: 'royal',
    name: 'Royal',
    category: 'Royal Suite',
    price: 65000,
    priceFormatted: '₦65,000/Night',
    tag: 'Pure Luxury',
    description:
      'Experience regal luxury in an expansive suite with opulent finishes, a lavish living area, and exclusive services. Designed for those who expect nothing less than grandeur.',
    longDescription:
      'Fit for dignitaries and discerning travelers, the Royal Suite at Femson Hotels offers the pinnacle of hospitality in Ikorodu. Indulge in lavish furnishings, custom velvet upholstery, a grand master bedroom, private dining space, and priority access to our poolside bar and executive services.',
    capacity: '2 - 4 Guests',
    bed: '1 Grand King Bed + Lounge Suite',
    size: '50 m² / 538 sq ft',
    view: 'Agric Skyline & Pool View',
    images: [roomImg2, roomImg4, poolImg],
    featured: true,
    amenities: [
      { name: 'Lavish Separate Living Room', icon: 'Home' },
      { name: 'Grand King Bed with Silk Linens', icon: 'Bed' },
      { name: 'Complimentary Breakfast for 2', icon: 'Utensils' },
      { name: 'Bathtub & Rain Shower', icon: 'Bath' },
      { name: 'Stocked Mini Bar', icon: 'Wine' },
      { name: 'High-Definition Sound & Smart TV', icon: 'Tv' },
      { name: 'Priority Room Service & Valet', icon: 'Bell' },
      { name: 'Access to VIP Pool Lounge', icon: 'Sparkles' },
    ],
  },
  {
    id: 'executives',
    name: 'Executives',
    category: 'Executive Presidential Suite',
    price: 100000,
    priceFormatted: '₦100,000/Night',
    tag: 'Flagship VIP',
    description:
      'Tailored for business travellers, with a dedicated workspace, high-speed Wi-Fi, and access to executive lounge privileges. Productivity and comfort, all in one stay.',
    longDescription:
      'The crown jewel of Femson Hotels. The Executives Suite combines executive productivity with world-class relaxation. Equipped with a private conference-style workstation, lightning-fast dedicated internet, an expansive living salon, and personalized butler and concierge service, it represents the absolute highest standard of luxury hospitality.',
    capacity: '2 - 4 Guests',
    bed: '1 Master King Bed + Executive Sofa',
    size: '65 m² / 700 sq ft',
    view: 'Panoramic Top Floor View',
    images: [roomImg3, roomImg1, loungeImg],
    featured: true,
    amenities: [
      { name: 'Dedicated Executive Workspace & High-Speed Line', icon: 'Briefcase' },
      { name: 'Complimentary Gourmet Breakfast for 2', icon: 'Utensils' },
      { name: 'Spacious Salon & Dining Room', icon: 'Home' },
      { name: 'Full Executive Lounge Access', icon: 'Star' },
      { name: 'Premium Rain Shower & Deep Soaking Tub', icon: 'Bath' },
      { name: 'Complimentary Airport / City Shuttle Assistance', icon: 'Truck' },
      { name: '24/7 Personal Concierge', icon: 'Bell' },
      { name: 'Stocked Refreshment Bar', icon: 'Coffee' },
    ],
  },
]
