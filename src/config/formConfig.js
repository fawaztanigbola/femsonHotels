// Configuration for Femson Hotels Google Form integration and hotel contact points

export const GOOGLE_FORM_CONFIG = {
  // Submission endpoint
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeEe-qD7SrfgZ1KpHjRfik-exVOCvL2iqbLN7U4zaB36Shitg/formResponse',
  
  // Field mappings matched to your exact Google Form
  entries: {
    fullName: 'entry.1016262772',
    email: 'entry.1921155155',
    phone: 'entry.361690316',
    roomType: 'entry.1044520384',
    checkIn: 'entry.1953200139',
    checkOut: 'entry.1621921197',
    adults: 'entry.1972071525',
    children: 'entry.407563054',
    specialNotes: 'entry.36350824',
  },
}

export const HOTEL_INFO = {
  name: 'Femson Hotels',
  tagline: 'Your comfort, Our commitment.',
  preferredTag: 'The Most Preferred Hotel in Ikorodu',
  address: '21 Femson Dr, Ikorodu, Lagos 104101, Lagos, Nigeria.',
  branchNote: '3 branches around the Agric area in Ikorodu, Lagos',
  rating: 4.5,
  reviewsCount: '240+',
  phones: [
    { label: 'Front Desk / Reservations', number: '+234 818 710 7283', tel: '+2348187107283' },
    { label: 'Customer Support', number: '+234 818 987 9084', tel: '+2348189879084' },
    { label: 'Management', number: '+234 803 347 1009', tel: '+2348033471009' },
  ],
  primaryPhone: '+2348187107283',
  whatsappNumber: '2348187107283',
  email: 'femhotels@gmail.com',
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM (Noon)',
  socialLinks: {
    instagram: 'https://instagram.com/femsonhotels',
    facebook: 'https://facebook.com/femsonhotels',
    twitter: 'https://twitter.com/femsonhotels',
  },
  coordinates: {
    lat: 6.6180,
    lng: 3.5106,
  },
  googleMapsUrl: 'https://maps.google.com/?q=Femson+Hotels+21+Femson+Dr+Ikorodu+Lagos',
}
