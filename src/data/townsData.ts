// Town pages — one per place people search from, rendered by pages/TownLanding.tsx at /taxi-in/:slug and
// prerendered by scripts/seo-prerender.ts. Node-safe: no imports from React or "@/".
// Only well-known facts are listed (landmarks, which road a town sits on). No made-up distances:
// the exact fare is always the live quote shown when booking.
export interface Town {
  slug: string;
  name: string;
  /** Tamil spelling, used in headings and keywords. */
  ta: string;
  /** Alternate English spellings people search with. */
  alt: string[];
  /** One unique paragraph about getting a taxi here. */
  intro: string;
  /** Places a rider can ask to be picked up from. */
  pickups: string[];
  /** Places near the town people travel to or from. */
  nearby: string[];
  /** Trips people book from here: label + the /theni-to/<slug> page that covers the destination. */
  trips: { label: string; route: string }[];
  /** Neighbouring towns to link to. */
  near: string[];
}

export const TOWNS: Town[] = [
  {
    slug: 'theni',
    name: 'Theni',
    ta: 'தேனி',
    alt: ['Theni Allinagaram', 'Theni town'],
    intro:
      'Theni and Allinagaram are where most of our local rides begin: market runs, hospital visits, railway-station and bus-stand transfers, and the first leg of trips to Madurai, Kodaikanal and Kerala. Book from your door, or from any shop or street in town.',
    pickups: ['Theni New Bus Stand', 'Theni railway station', 'Allinagaram market', 'Madurai Road', 'Your home or street'],
    nearby: ['Veerapandi', 'Periyakulam', 'Bodinayakanur', 'Andipatti'],
    trips: [
      { label: 'Madurai', route: 'madurai' },
      { label: 'Madurai Airport', route: 'madurai-airport' },
      { label: 'Kodaikanal', route: 'kodaikanal' },
      { label: 'Munnar', route: 'munnar' },
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Coimbatore', route: 'coimbatore' },
    ],
    near: ['periyakulam', 'bodinayakanur', 'andipatti', 'veerapandi'],
  },
  {
    slug: 'periyakulam',
    name: 'Periyakulam',
    ta: 'பெரியகுளம்',
    alt: ['Periyakulam town'],
    intro:
      'Periyakulam sits at the foot of the hills, so it is a natural pickup point for Kodaikanal day trips and for visits to Kumbakarai Falls and Sothuparai Dam. Locals also book us for Dindigul, Madurai and Theni rides, including early-morning train and flight connections.',
    pickups: ['Periyakulam bus stand', 'Kumbakarai Falls road', 'Sothuparai Dam road', 'Your home or street'],
    nearby: ['Kumbakarai Falls', 'Sothuparai Dam', 'Theni', 'Devadanapatti'],
    trips: [
      { label: 'Kodaikanal', route: 'kodaikanal' },
      { label: 'Madurai', route: 'madurai' },
      { label: 'Dindigul', route: 'dindigul' },
      { label: 'Trichy', route: 'trichy' },
      { label: 'Coimbatore', route: 'coimbatore' },
    ],
    near: ['theni', 'bodinayakanur', 'veerapandi'],
  },
  {
    slug: 'bodinayakanur',
    name: 'Bodinayakanur',
    ta: 'போடிநாயக்கனூர்',
    alt: ['Bodi', 'Bodinaickanur', 'Bodinayakkanur'],
    intro:
      'Bodinayakanur, known as Bodi, is the Theni district gateway to Munnar through Bodimettu and Top Station, and a busy spice and cardamom market town. Our drivers pick up here for Munnar tea-estate trips, Thekkady, Madurai and the Madurai airport.',
    pickups: ['Bodi bus stand', 'Bodi railway station area', 'Bodimettu road', 'Your home or street'],
    nearby: ['Bodimettu', 'Top Station route', 'Theni', 'Chinnamanur'],
    trips: [
      { label: 'Munnar', route: 'munnar' },
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Madurai', route: 'madurai' },
      { label: 'Madurai Airport', route: 'madurai-airport' },
      { label: 'Kodaikanal', route: 'kodaikanal' },
    ],
    near: ['theni', 'chinnamanur', 'periyakulam'],
  },
  {
    slug: 'cumbum',
    name: 'Cumbum',
    ta: 'கம்பம்',
    alt: ['Kambam', 'Cumbum valley'],
    intro:
      'Cumbum lies in the grape-growing valley close to the Kerala border, which makes it the usual starting point for Kumily, Thekkady and the Mullaiperiyar Dam. Families here book us for Periyar safari days, Munnar trips and long rides to Madurai.',
    pickups: ['Cumbum bus stand', 'Cumbum–Kumily road', 'Gudalur road', 'Your home or street'],
    nearby: ['Kumily', 'Thekkady', 'Gudalur', 'Uthamapalayam'],
    trips: [
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Munnar', route: 'munnar' },
      { label: 'Madurai', route: 'madurai' },
      { label: 'Madurai Airport', route: 'madurai-airport' },
      { label: 'Coimbatore', route: 'coimbatore' },
    ],
    near: ['gudalur', 'uthamapalayam', 'kombai'],
  },
  {
    slug: 'uthamapalayam',
    name: 'Uthamapalayam',
    ta: 'உத்தமபாளையம்',
    alt: ['Uthamapalayam town'],
    intro:
      'Uthamapalayam is on the Theni to Cumbum road, close to Suruli Falls and the Kuchanur Saneeswarar temple. We pick up here for temple and waterfall visits, hospital runs to Theni and Madurai, and drops towards Kerala.',
    pickups: ['Uthamapalayam bus stand', 'Theni–Cumbum road', 'Your home or street'],
    nearby: ['Suruli Falls', 'Kuchanur Saneeswarar temple', 'Chinnamanur', 'Cumbum'],
    trips: [
      { label: 'Madurai', route: 'madurai' },
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Munnar', route: 'munnar' },
      { label: 'Kodaikanal', route: 'kodaikanal' },
    ],
    near: ['chinnamanur', 'cumbum', 'kombai'],
  },
  {
    slug: 'chinnamanur',
    name: 'Chinnamanur',
    ta: 'சின்னமனூர்',
    alt: ['Chinnamanur town'],
    intro:
      'Chinnamanur is a short drive from the Kuchanur Saneeswarar temple and Suruli Falls, so many bookings here are temple visits and weekend outings. It is also on the road between Theni and Cumbum, which makes drops to either end quick to arrange.',
    pickups: ['Chinnamanur bus stand', 'Kuchanur temple road', 'Your home or street'],
    nearby: ['Kuchanur Saneeswarar temple', 'Suruli Falls', 'Uthamapalayam', 'Theni'],
    trips: [
      { label: 'Madurai', route: 'madurai' },
      { label: 'Madurai Airport', route: 'madurai-airport' },
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Munnar', route: 'munnar' },
    ],
    near: ['uthamapalayam', 'theni', 'bodinayakanur'],
  },
  {
    slug: 'andipatti',
    name: 'Andipatti',
    ta: 'ஆண்டிபட்டி',
    alt: ['Andipatti town'],
    intro:
      'Andipatti is on the Theni to Madurai road and near Vaigai Dam, so it is the easiest town in the district to reach Madurai from. Book a drop to Madurai city, the railway junction or the airport, or a ride back to Theni.',
    pickups: ['Andipatti bus stand', 'Theni–Madurai road', 'Vaigai Dam road', 'Your home or street'],
    nearby: ['Vaigai Dam', 'Theni', 'Usilampatti'],
    trips: [
      { label: 'Madurai', route: 'madurai' },
      { label: 'Madurai Airport', route: 'madurai-airport' },
      { label: 'Kodaikanal', route: 'kodaikanal' },
      { label: 'Rameswaram', route: 'rameswaram' },
    ],
    near: ['theni', 'veerapandi', 'periyakulam'],
  },
  {
    slug: 'gudalur',
    name: 'Gudalur',
    ta: 'கூடலூர்',
    alt: ['Gudalur Theni', 'Koodalur'],
    intro:
      'Gudalur, near Cumbum, is right by the Kerala border at Kumily. Visitors and locals book taxis here for Thekkady and Munnar, and for return trips to Madurai and Coimbatore.',
    pickups: ['Gudalur bus stand', 'Kumily road', 'Your home or street'],
    nearby: ['Kumily', 'Thekkady', 'Cumbum'],
    trips: [
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Munnar', route: 'munnar' },
      { label: 'Madurai', route: 'madurai' },
      { label: 'Coimbatore', route: 'coimbatore' },
    ],
    near: ['cumbum', 'uthamapalayam', 'kombai'],
  },
  {
    slug: 'kombai',
    name: 'Kombai',
    ta: 'கோம்பை',
    alt: ['Kombai village'],
    intro:
      'Kombai, the home of the Kombai hound, is a village in the Uthamapalayam area. If you live here or are visiting, you can book a pickup from the village itself for trips to Cumbum, Theni, Thekkady or Madurai.',
    pickups: ['Kombai main road', 'Kombai bus stop', 'Your home or street'],
    nearby: ['Uthamapalayam', 'Cumbum', 'Suruli Falls'],
    trips: [
      { label: 'Thekkady', route: 'thekkady' },
      { label: 'Madurai', route: 'madurai' },
      { label: 'Munnar', route: 'munnar' },
    ],
    near: ['uthamapalayam', 'cumbum', 'chinnamanur'],
  },
  {
    slug: 'veerapandi',
    name: 'Veerapandi',
    ta: 'வீரபாண்டி',
    alt: ['Veerapandi Theni'],
    intro:
      'Veerapandi is close to Theni and is known for the Gowmariamman temple and its Chithirai festival, when roads fill up and travel is hard to arrange. Book a taxi ahead for festival days, or for a ride on to Madurai, Kodaikanal or Thekkady.',
    pickups: ['Veerapandi Gowmariamman temple', 'Veerapandi bus stop', 'Your home or street'],
    nearby: ['Theni', 'Periyakulam', 'Chinnamanur'],
    trips: [
      { label: 'Madurai', route: 'madurai' },
      { label: 'Kodaikanal', route: 'kodaikanal' },
      { label: 'Thekkady', route: 'thekkady' },
    ],
    near: ['theni', 'periyakulam', 'chinnamanur'],
  },
];

export const findTown = (slug: string): Town | undefined => TOWNS.find((t) => t.slug === slug);

/** Four questions per town. The trips and landmarks differ per town; the answers state only what the service does. */
export function townFaqs(t: Town): { q: string; a: string }[] {
  const first = t.trips[0]!.label;
  return [
    { q: `How do I book a taxi in ${t.name}?`, a: `Choose Book a Taxi, enter your pickup in ${t.name} (a landmark such as ${t.pickups[0]} works), pick the trip type and a vehicle, and confirm with an OTP. You can also call us any time.` },
    { q: `Is a taxi available in ${t.name} at night?`, a: `Yes. Theni Taxi runs 24 hours, every day. Night pickups between 10 PM and 6 AM carry a night charge that is shown in your fare before you confirm.` },
    { q: `Can I book a one-way drop from ${t.name} to ${first}?`, a: `Yes. A one-way drop is priced for that single leg only, with no charge for the driver's empty return. The fare for your exact pickup is shown before you book.` },
    { q: `Can I hire a taxi by the hour in ${t.name}?`, a: `Yes. Choose Hourly Rental for a 4, 8 or 12-hour package with a kilometre allowance, useful for hospital visits, shopping or a day of errands around ${t.name}.` },
  ];
}
