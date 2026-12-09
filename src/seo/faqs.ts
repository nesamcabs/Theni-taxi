// FAQ text shared by the pages and by the build-time prerender (scripts/seo-prerender.ts).
// Node-safe: no React, no path aliases.

export interface Faq { q: string; a: string }

export const LOCAL_FAQS: Faq[] = [
  { q: 'What counts as a local taxi trip in Theni?', a: 'Any pickup and drop within about 40 km of each other — anywhere inside Theni, Bodinayakanur, Cumbum, Periyakulam, Kambam and Chinnamanur, or between them.' },
  { q: 'Can I book a taxi for a few hours, not just point-to-point?', a: 'Yes — choose Hourly Rental when booking for a package of 4, 8 or 12 hours with an included kilometre allowance, ideal for shopping, hospital visits or running errands across town.' },
  { q: 'How quickly can a local taxi reach me in Theni?', a: 'Most local pickups are arranged within 15–30 minutes, depending on driver availability near your location.' },
  { q: 'Do local taxi fares include waiting time?', a: 'A short wait at pickup is included; extended waiting is billed per the category’s waiting rate, shown upfront in your fare breakdown before you confirm.' },
];

export const OUTSTATION_FAQS: Faq[] = [
  { q: 'What is the difference between one-way and round-trip outstation fares?', a: 'A one-way drop is priced for that single leg only — no charge for the driver’s empty return. A round trip is priced for the full out-and-back journey with one driver for the whole trip.' },
  { q: 'Is there a minimum distance for an outstation booking?', a: 'Trips over about 40 km one way are priced as outstation, which includes a per-km rate plus driver allowance rather than the local fare structure.' },
  { q: 'Can I add stops on a round trip?', a: 'Yes — tell us your planned stops (temples, viewpoints, sightseeing) when booking, or let the driver know en route; waiting time is included in round-trip pricing within reason.' },
  { q: 'Do you charge extra at night?', a: 'A modest night charge applies for pickups between 10 PM and 6 AM, shown in your fare breakdown before you confirm — never added after the trip.' },
];

export const AIRPORT_FAQS: Faq[] = [
  { q: 'Do you track my flight for airport pickup?', a: 'Yes — share your flight number when booking and we track the actual landing time, adjusting your pickup for reasonable delays at no extra cost.' },
  { q: 'How early should I book an airport drop from Theni?', a: 'Book at least a few hours ahead where possible; for Madurai Airport we recommend leaving 3 hours before departure.' },
  { q: 'Can I book a one-way airport drop only?', a: 'Yes — Airport Taxi bookings are one-way by default; book a separate return trip whenever you land back.' },
  { q: 'Is there a waiting charge at arrivals?', a: 'A reasonable wait at arrivals is included; our driver will have your name ready and meet you at the terminal.' },
];

export const TOUR_FAQS: Faq[] = [
  { q: 'Can you customise a tour package?', a: 'Yes — call or WhatsApp us with your preferred stops and days, and we’ll quote a tailored package.' },
  { q: 'Does the package price include the driver’s stay?', a: 'For multi-day tours, driver accommodation and daily allowance are included in the quoted package price.' },
  { q: 'Can I book a package online?', a: 'Tour packages are confirmed by phone or WhatsApp so we can tailor the itinerary; browse packages below and enquire for a quote.' },
];

export const GENERAL_FAQS: Faq[] = [
  { q: 'How do I book a taxi in Theni?', a: 'Tap Book a Taxi, choose your pickup and drop, pick a trip type and time, then choose a vehicle. You confirm your phone number by OTP and the booking is sent for confirmation.' },
  { q: 'How is the fare calculated?', a: 'Local trips are priced on base fare plus distance and time; outstation trips are priced per kilometre plus a driver allowance. GST (5%) and any night charge are shown before you confirm — the price you see is the price you pay.' },
  { q: 'Do I need to pay online?', a: 'No — every Theni Taxi booking is pay-later. Settle with the driver by cash or UPI at the end of the trip.' },
  { q: 'Can I cancel a booking?', a: 'Yes. Cancellation is free before a driver is assigned, and usually free for a short window after assignment; a small fee may apply once a driver is already on the way — shown clearly before you cancel.' },
  { q: 'What if I need to change my pickup time?', a: 'Call or WhatsApp us with the new time and we’ll update it, subject to driver availability.' },
  { q: 'Do you operate at night?', a: 'Yes — Theni Taxi runs 24 hours, 7 days a week, for both local and outstation trips.' },
  { q: 'Which areas do you serve?', a: 'Local rides across Theni, Bodinayakanur, Cumbum, Periyakulam, Kambam and Chinnamanur, plus outstation trips to Madurai, Kodaikanal, Munnar, Thekkady, Coimbatore, Trichy, Rameswaram and more.' },
];

