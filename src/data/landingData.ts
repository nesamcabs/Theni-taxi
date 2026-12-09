// Vehicle pages (/car/<slug>) and occasion pages (/taxi-for/<slug>): the searches that are not about a town.
// Rendered by pages/LandingPage.tsx and prerendered by scripts/seo-prerender.ts. Node-safe.
// No per-km rates or fares are written here: the rates are set in the admin and change, so the page
// sends the rider to the booking form, which shows the live fare for the exact trip.
export interface LandingPage {
  group: 'car' | 'need';
  slug: string;
  /** Short label used in link lists. */
  name: string;
  /** Tamil label for headings and keywords. */
  ta: string;
  h1: string;
  eyebrow: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  /** One Tamil line shown under the intro. */
  taLine: string;
  sections: { h: string; p: string[] }[];
  /** "Good for" bullets. */
  points: string[];
  trips: { label: string; route: string }[];
  faqs: { q: string; a: string }[];
  /** Paths (without leading slash) of related landing pages. */
  related: string[];
}

export const landingPath = (p: Pick<LandingPage, 'group' | 'slug'>): string => `/${p.group === 'car' ? 'car' : 'taxi-for'}/${p.slug}`;

const T = {
  madurai: { label: 'Madurai', route: 'madurai' },
  airport: { label: 'Madurai Airport', route: 'madurai-airport' },
  kodai: { label: 'Kodaikanal', route: 'kodaikanal' },
  munnar: { label: 'Munnar', route: 'munnar' },
  thekkady: { label: 'Thekkady', route: 'thekkady' },
  cbe: { label: 'Coimbatore', route: 'coimbatore' },
  trichy: { label: 'Trichy', route: 'trichy' },
  rames: { label: 'Rameswaram', route: 'rameswaram' },
  kanya: { label: 'Kanyakumari', route: 'kanyakumari' },
  dgl: { label: 'Dindigul', route: 'dindigul' },
};

export const LANDING_PAGES: LandingPage[] = [
  // ───────────────────────── vehicles ─────────────────────────
  {
    group: 'car',
    slug: 'innova-crysta',
    name: 'Innova & Innova Crysta',
    ta: 'இன்னோவா',
    h1: 'Innova & Innova Crysta Taxi in Theni',
    eyebrow: '7-seater · family & highway',
    title: 'Innova & Crysta Taxi in Theni | Rental & Outstation',
    description: 'Book an Innova or Innova Crysta in Theni for family trips, Munnar and Kodaikanal tours, airport drops and long outstation runs. Fare shown before you book, 24/7.',
    keywords: ['innova taxi theni', 'innova crysta rent theni', 'innova car rental theni', 'innova for rent in theni', 'crysta taxi theni', 'theni innova outstation'],
    intro: 'The Innova is the usual choice when a family, a group of friends or a business party needs room for people and luggage on a long road. Theni Taxi has both the Toyota Innova and the Innova Crysta, a more premium MPV driven by our highway-experienced drivers.',
    taLine: 'இன்னோவா, இன்னோவா கிரிஸ்டா வாடகை கார் தேனியில் கிடைக்கும். குடும்பப் பயணம், மலைப் பயணம், வெளியூர் பயணம் அனைத்துக்கும் முன்பதிவு செய்யலாம்.',
    sections: [
      {
        h: 'When to choose an Innova',
        p: [
          'Pick an Innova for a family of five or six with bags, for a Munnar or Kodaikanal trip where you will stop often, or for a long drop such as Theni to Chennai or Coimbatore where comfort on the highway matters.',
          'Choose the Crysta when the trip is a business visit, a guest pickup or a wedding party and you want the more executive vehicle.',
        ],
      },
      {
        h: 'How to book',
        p: ['Open Book a Taxi, enter pickup and drop, and choose Innova or Innova Crysta from the list. The fare for your exact trip, with GST and any night charge, is shown before you confirm. You pay the driver by cash or UPI after the trip.'],
      },
    ],
    points: ['Family trips of 5 to 7 people', 'Munnar, Thekkady and Kodaikanal tours', 'Airport drops to Madurai, Coimbatore and Trichy', 'Long one-way drops and round trips', 'Business and guest pickups (Crysta)'],
    trips: [T.munnar, T.kodai, T.thekkady, T.madurai, T.cbe, T.trichy],
    faqs: [
      { q: 'Do you have Innova Crysta for rent in Theni?', a: 'Yes. Both the Innova and the Innova Crysta are available. Choose the one you want in the vehicle list when you book and you will see the fare for each.' },
      { q: 'How many people can travel in an Innova?', a: 'It is a 7-seater. Tell us your group size and how much luggage you carry when booking and we will suggest the right car; a larger group may need a Tempo Traveller.' },
      { q: 'Can I take an Innova from Theni to Munnar or Thekkady?', a: 'Yes. Kerala trips are available, and the interstate permit is arranged as part of the trip. Confirm that the trip goes to Kerala when you book.' },
      { q: 'Is the Innova fare the same for one-way and round trip?', a: 'No. A one-way drop is priced for that single leg only, and a round trip is priced for the whole journey. You see the fare for the trip type you choose before you confirm.' },
    ],
    related: ['car/ertiga', 'car/tempo-traveller', 'taxi-for/temple-tour'],
  },
  {
    group: 'car',
    slug: 'ertiga',
    name: 'Ertiga & SUV (6+1)',
    ta: 'எர்டிகா',
    h1: 'Ertiga Taxi in Theni — 6 Passenger SUV',
    eyebrow: '6 passengers · family car',
    title: 'Ertiga Taxi in Theni | 6-Seater SUV Rental',
    description: 'Book an Ertiga or Carens 6-seater taxi in Theni for family trips, one-way drops and outstation tours. Upfront fare, verified drivers, 24 hours a day.',
    keywords: ['ertiga taxi theni', 'ertiga car rental theni', '6 seater taxi theni', 'ertiga for rent in theni', 'suv taxi theni', 'carens taxi theni'],
    intro: 'The Ertiga and Carens class is the practical family car: six passengers, enough boot space for a weekend, and a lower fare than the Innova. It is our most suitable vehicle for a family of four to six going to Madurai, Kodaikanal or Kerala.',
    taLine: 'எர்டிகா, கேரன்ஸ் 6 பேர் அமரும் வாடகை கார் தேனியில் கிடைக்கும். குடும்பப் பயணத்துக்கு ஏற்றது.',
    sections: [
      {
        h: 'A good fit for',
        p: ['Families of four to six, a group of colleagues going to the same place, or a hospital visit where a patient and relatives travel together. If you have a lot of luggage or more than six people, look at the Innova or the Tempo Traveller instead.'],
      },
      {
        h: 'Booking and payment',
        p: ['Choose the SUV (6+1) option when you book. The fare for your exact trip is shown first, nothing is charged when you book, and you pay the driver by cash or UPI at the end of the trip.'],
      },
    ],
    points: ['Family of 4 to 6 with luggage', 'Madurai and Madurai airport runs', 'Kodaikanal and Thekkady day trips', 'Hospital and railway-station transfers', 'Lower cost than an Innova for the same group'],
    trips: [T.madurai, T.airport, T.kodai, T.thekkady, T.dgl, T.cbe],
    faqs: [
      { q: 'Which cars come under the 6-seater SUV category?', a: 'The category covers cars such as the Maruti Ertiga and Kia Carens. The exact model depends on availability and is shown when your driver is assigned.' },
      { q: 'How many passengers fit in an Ertiga?', a: 'Six passengers, plus the driver. For more people or a lot of bags, choose an Innova or a Tempo Traveller.' },
      { q: 'Is an Ertiga available for a Theni to Madurai airport drop?', a: 'Yes. Pick Airport Taxi or a one-way trip, enter your flight time and choose the SUV (6+1) category to see the fare.' },
    ],
    related: ['car/innova-crysta', 'car/sedan', 'taxi-for/hospital'],
  },
  {
    group: 'car',
    slug: 'sedan',
    name: 'Sedan (Dzire, Etios, Aura)',
    ta: 'செடான் கார்',
    h1: 'Sedan Taxi in Theni — Dzire, Etios & Aura',
    eyebrow: '4 passengers · lowest fare',
    title: 'Sedan Taxi in Theni | Dzire, Etios, Aura',
    description: 'Book a Dzire, Etios or Aura sedan taxi in Theni for local rides, Madurai drops and airport transfers. The most economical cab, upfront fare, 24/7.',
    keywords: ['sedan taxi theni', 'dzire taxi theni', 'etios taxi theni', 'theni cab', 'theni car rental', 'cheap taxi theni', 'theni call taxi'],
    intro: 'A sedan is the economical choice for one to four people. It is the car most people book for a ride within Theni, a drop to Madurai or the airport, or a quick run to Dindigul.',
    taLine: 'டிசையர், எட்டியோஸ், ஆரா செடான் கார் தேனியில் குறைந்த கட்டணத்தில் கிடைக்கும். 4 பேர் வரை பயணம் செய்யலாம்.',
    sections: [
      {
        h: 'Best for',
        p: ['One to four people with light luggage. For a family with several bags or for hill roads with a larger group, an Ertiga or an Innova is more comfortable.'],
      },
      {
        h: 'Local and outstation',
        p: ['The same sedan works for a local ride, an hourly rental or an outstation drop. Choose the trip type when you book and you will see the fare before you confirm.'],
      },
    ],
    points: ['Rides within Theni, Bodi, Cumbum and Periyakulam', 'One-way drops to Madurai and Dindigul', 'Airport and railway-station transfers', 'Hourly rental for errands and hospital visits', 'Solo and couple travel'],
    trips: [T.madurai, T.airport, T.dgl, T.kodai, T.trichy, T.cbe],
    faqs: [
      { q: 'Which cars are in the sedan category?', a: 'Cars such as the Maruti Dzire, Toyota Etios and Hyundai Aura. The exact model depends on availability.' },
      { q: 'How many people can travel in a sedan?', a: 'Four passengers, plus the driver.' },
      { q: 'Is a sedan allowed on the Kodaikanal hill road?', a: 'Yes. Sedans run the Kodaikanal ghat road every day. For a larger group, or if you want more space, choose an SUV.' },
    ],
    related: ['car/ertiga', 'car/innova-crysta', 'taxi-for/night-taxi'],
  },
  {
    group: 'car',
    slug: 'tempo-traveller',
    name: 'Tempo Traveller (12 seater)',
    ta: 'டெம்போ டிராவலர்',
    h1: 'Tempo Traveller on Rent in Theni — 12 Seater',
    eyebrow: '12-seater · groups & tours',
    title: 'Tempo Traveller in Theni | 12-Seater on Rent',
    description: 'Book a 12-seater Tempo Traveller in Theni for temple tours, weddings, family groups and hill-station trips. Fare shown before you book, 24 hours a day.',
    keywords: ['tempo traveller theni', 'tempo traveller on rent theni', '12 seater van theni', 'tempo traveller hire theni', 'group taxi theni', 'mini van theni'],
    intro: 'When ten or twelve people travel together, one Tempo Traveller is easier and cheaper than three cars. It keeps the group in one vehicle for a temple tour, a family function, a wedding guest transfer or a Munnar and Thekkady holiday.',
    taLine: 'டெம்போ டிராவலர் 12 இருக்கை வாகனம் தேனியில் வாடகைக்கு கிடைக்கும். கோயில் சுற்றுலா, திருமணம், குடும்பக் குழுப் பயணத்துக்கு ஏற்றது.',
    sections: [
      {
        h: 'Group trips that suit a Tempo Traveller',
        p: ['Temple tours with many stops, a wedding party travelling to another town, an office or college outing, or a family holiday to Kerala. The driver stays with the group, so there is no need to organise several cars.'],
      },
      {
        h: 'Book early',
        p: ['Tempo Travellers are fewer than cars, so book a few days ahead for festival days, muhurtham dates and holiday weekends. Pick the Tempo Traveller option in the vehicle list to see the fare.'],
      },
    ],
    points: ['Temple tours: Madurai, Rameswaram, Palani', 'Wedding and function guests', 'Munnar, Thekkady and Kodaikanal holidays', 'Office, school and college outings', 'Airport and railway pickups for a group'],
    trips: [T.madurai, T.rames, T.munnar, T.thekkady, T.kodai, T.kanya],
    faqs: [
      { q: 'How many seats does the Tempo Traveller have?', a: 'It is a 12-seater. If your group is bigger, call us and we will help you plan more than one vehicle.' },
      { q: 'Can a Tempo Traveller go to Kerala?', a: 'Yes. Trips to Munnar and Thekkady are available. Tell us at booking that the trip goes to Kerala so that the permit is arranged.' },
      { q: 'Can I book a Tempo Traveller for several days?', a: 'Yes. Choose a round trip and add your stops, and the same driver stays with the group for the whole trip.' },
    ],
    related: ['taxi-for/wedding', 'taxi-for/temple-tour', 'car/innova-crysta'],
  },

  // ───────────────────────── occasions ─────────────────────────
  {
    group: 'need',
    slug: 'wedding',
    name: 'Wedding & function',
    ta: 'திருமண வாடகை கார்',
    h1: 'Wedding & Function Taxi in Theni',
    eyebrow: 'Weddings · functions · guest pickups',
    title: 'Wedding Car & Function Taxi in Theni',
    description: 'Book cars and Tempo Travellers in Theni for weddings, functions and family events. Guest pickups from stations and airports, on-time early-morning starts, 24/7.',
    keywords: ['wedding car theni', 'wedding taxi theni', 'function car rental theni', 'marriage car booking theni', 'guest pickup taxi theni', 'திருமண கார் தேனி'],
    intro: 'A wedding needs transport to be on time and in the right number. Theni Taxi arranges cars for the family, a Tempo Traveller for a group of guests, and pickups from the railway station, bus stand or Madurai airport, with early-morning starts for muhurtham.',
    taLine: 'திருமணம், விழாக்களுக்கு கார், டெம்போ டிராவலர் வாடகைக்கு கிடைக்கும். விருந்தினர்களை ரயில் நிலையம், விமான நிலையத்திலிருந்து அழைத்து வர முன்பதிவு செய்யலாம்.',
    sections: [
      {
        h: 'What we arrange',
        p: ['Family cars for the day, guest pickups from Theni, Madurai and Dindigul, groups moved between the home and the hall in a Tempo Traveller, and a drop for guests going back after the function.'],
      },
      {
        h: 'Tips for booking',
        p: ['Book as early as you can, especially for muhurtham dates and festival weeks. Give the pickup time and the exact address or hall name, and tell us how many people and how much luggage to expect. For several vehicles, call us so that we can plan them together.'],
      },
    ],
    points: ['Family cars on the wedding day', 'Guest pickups from station, bus stand and airport', 'Tempo Traveller for a group of 12', 'Early-morning muhurtham starts', 'Drops for guests after the function'],
    trips: [T.madurai, T.airport, T.dgl, T.cbe, T.trichy],
    faqs: [
      { q: 'Can I book several cars for one wedding?', a: 'Yes. You can book each vehicle on the site, or call us to plan a set of cars and a Tempo Traveller together.' },
      { q: 'Can the car start very early in the morning?', a: 'Yes. We run 24 hours. A night charge applies to pickups between 10 PM and 6 AM and is shown in the fare before you confirm.' },
      { q: 'Can you bring guests from Madurai airport?', a: 'Yes. Share the flight number and we track the landing time, so the driver reaches the airport when your guests land.' },
      { q: 'Do I pay in advance?', a: 'No. Nothing is charged when you book. You pay the driver by cash or UPI after the trip.' },
    ],
    related: ['car/tempo-traveller', 'car/innova-crysta', 'taxi-for/temple-tour'],
  },
  {
    group: 'need',
    slug: 'hospital',
    name: 'Hospital & medical visit',
    ta: 'மருத்துவமனை பயணம்',
    h1: 'Hospital Taxi in Theni — Madurai & Medical Trips',
    eyebrow: 'Hospital visits · check-ups · discharge',
    title: 'Hospital Taxi in Theni | Madurai & Medical Trips',
    description: 'Taxi for hospital visits from Theni to Madurai, Coimbatore and local hospitals. Early pickups for appointments, waiting while you are inside, and discharge drops. 24/7.',
    keywords: ['hospital taxi theni', 'theni to madurai hospital taxi', 'medical taxi theni', 'hospital car theni', 'patient taxi theni', 'மருத்துவமனை கார் தேனி'],
    intro: 'People from Theni, Bodi, Cumbum and Periyakulam often travel to Madurai or Coimbatore for treatment. We arrange a comfortable car for the appointment day, with a pickup that suits the doctor timing and a driver who waits while you are inside.',
    taLine: 'மதுரை, கோயம்புத்தூர் மருத்துவமனைக்குச் செல்ல கார் வாடகைக்கு கிடைக்கும். சிகிச்சைக்குப் பின் திரும்பவும் முன்பதிவு செய்யலாம்.',
    sections: [
      {
        h: 'For appointments and check-ups',
        p: ['Choose a round trip when you want the same car to wait and bring you back. Choose a one-way drop when you will stay for treatment and return later. For a long wait, an hourly rental can suit the day.'],
      },
      {
        h: 'Discharge and return',
        p: ['Book the return car in advance for the discharge day and tell us the hospital name and the time. These are ordinary taxis, not ambulances; for a medical emergency, please call 108.'],
      },
    ],
    points: ['Madurai hospitals, including Government Rajaji Hospital', 'Coimbatore and Trichy treatment trips', 'Local hospital visits in Theni district', 'Round trips where the car waits', 'Discharge drops back home'],
    trips: [T.madurai, T.dgl, T.cbe, T.trichy],
    faqs: [
      { q: 'Can the driver wait while I am in the hospital?', a: 'Yes. Book a round trip, or an hourly rental for a long visit. Waiting is billed as shown in your fare, and you see it before you confirm.' },
      { q: 'Is this an ambulance service?', a: 'No. These are normal taxis. For a medical emergency, call 108.' },
      { q: 'Can I book an early-morning pickup for an appointment?', a: 'Yes. We run 24 hours. A night charge applies between 10 PM and 6 AM and is shown before you confirm.' },
      { q: 'Which car is best for a patient?', a: 'A sedan is enough for one patient and one companion. An Ertiga gives more room when a patient and several relatives travel together.' },
    ],
    related: ['car/ertiga', 'car/sedan', 'taxi-for/night-taxi'],
  },
  {
    group: 'need',
    slug: 'temple-tour',
    name: 'Temple tour',
    ta: 'கோயில் சுற்றுலா',
    h1: 'Temple Tour Taxi from Theni — Palani, Madurai, Rameswaram',
    eyebrow: 'Temple tours · pilgrimage · multi-day',
    title: 'Temple Tour Taxi from Theni | Palani, Madurai',
    description: 'Temple tour cars and Tempo Travellers from Theni: Madurai Meenakshi, Palani, Rameswaram, Kuchanur and more. Plan your stops, one driver for the whole trip, 24/7.',
    keywords: ['temple tour theni', 'temple tour taxi theni', 'theni to rameswaram taxi', 'theni to palani taxi', 'pilgrimage taxi theni', 'கோயில் சுற்றுலா கார் தேனி', 'aanmeega payanam car'],
    intro: 'A temple trip works best when one driver and one vehicle stay with you for the whole journey. We plan the order of the temples with you and wait while you do darshan, from a one-day Madurai trip to a multi-day tour to Rameswaram.',
    taLine: 'மதுரை மீனாட்சி, பழனி, ராமேஸ்வரம் உள்ளிட்ட கோயில் சுற்றுலாவுக்கு கார், டெம்போ டிராவலர் வாடகைக்கு கிடைக்கும். ஆன்மீகப் பயணத்தை நீங்கள் விரும்பும்படி திட்டமிடலாம்.',
    sections: [
      {
        h: 'Popular temple trips from Theni',
        p: [
          'Madurai Meenakshi Amman Temple is the most common one-day trip. Palani Murugan Temple lies on the way to Coimbatore, and many families stop there. Rameswaram is usually a round trip with one night, and Kuchanur Saneeswarar and Veerapandi Gowmariamman are close to home.',
          'For pilgrims going to Kerala, trips to places such as Sabarimala through Kumily can also be planned. Tell us the dates and the route when you book.',
        ],
      },
      {
        h: 'How the trip works',
        p: ['Choose a round trip, add your stops, and tell us how many people travel. The driver waits at each temple and the fare is shown for the whole trip before you confirm. For groups of ten or more, a Tempo Traveller is usually easier.'],
      },
    ],
    points: ['Madurai Meenakshi Amman Temple', 'Palani Murugan Temple', 'Rameswaram and Dhanushkodi', 'Kuchanur Saneeswarar and Veerapandi Gowmariamman', 'Multi-day tours with one driver'],
    trips: [T.madurai, T.rames, T.cbe, T.kanya, T.thekkady],
    faqs: [
      { q: 'Can I add many temples in one trip?', a: 'Yes. Choose a round trip and add each stop when you book. The driver waits at every temple while you do darshan.' },
      { q: 'Can we do Theni to Rameswaram and back in one day?', a: 'It is possible but a very long day. Most families choose one night at Rameswaram, and the driver stays with the group for the whole trip.' },
      { q: 'Which vehicle is best for a temple tour?', a: 'An Innova or Ertiga for a family, and a Tempo Traveller for ten or more people.' },
      { q: 'Do you plan the route for us?', a: 'You tell us the temples and the days, and we help you with the order and timing. The fare you see when you book covers the trip you enter.' },
    ],
    related: ['car/tempo-traveller', 'car/innova-crysta', 'taxi-for/wedding'],
  },
  {
    group: 'need',
    slug: 'night-taxi',
    name: 'Night taxi (24×7)',
    ta: 'இரவு டாக்ஸி',
    h1: 'Night Taxi in Theni — 24 Hours, 7 Days',
    eyebrow: 'Open all night · every day',
    title: 'Night Taxi in Theni | 24×7 Cab Booking',
    description: 'A taxi in Theni any time of night. Late train and bus arrivals, early flights from Madurai, and urgent trips. Fare including night charge shown before you book.',
    keywords: ['night taxi theni', '24 hours taxi theni', 'theni taxi at night', 'late night cab theni', 'early morning taxi theni', 'இரவு டாக்ஸி தேனி', '24x7 cab theni'],
    intro: 'Theni Taxi runs 24 hours a day, every day. A late train or bus, a flight at dawn from Madurai, or an urgent trip in the middle of the night: book from the site, or call us any time.',
    taLine: 'தேனியில் இரவு நேரத்திலும் டாக்ஸி கிடைக்கும். 24 மணி நேரமும் வாரத்தின் எல்லா நாட்களும் சேவை உண்டு.',
    sections: [
      {
        h: 'What to expect at night',
        p: ['A night charge applies to pickups between 10 PM and 6 AM. It is part of the fare you see before you confirm, so there is nothing added after the trip. Give your exact pickup point and a phone number that is on, so the driver can find you.'],
      },
      {
        h: 'Early flights and late arrivals',
        p: ['For an early flight from Madurai, book the evening before and tell us the flight time; we plan the pickup so that you reach the airport with time to spare. For a late arrival, share the train or flight number and the driver is there when you land.'],
      },
    ],
    points: ['Late train, bus and flight arrivals', 'Early-morning flights from Madurai airport', 'Urgent hospital and family trips', 'Pickups from any village around Theni', 'Fare with night charge shown first'],
    trips: [T.airport, T.madurai, T.dgl, T.cbe],
    faqs: [
      { q: 'Is a taxi really available at 2 AM?', a: 'Yes, we run 24 hours. For a night pickup, book ahead where you can and call us if it is urgent.' },
      { q: 'What is the night charge?', a: 'A night charge applies to pickups between 10 PM and 6 AM. The amount for your trip is included in the fare shown before you confirm.' },
      { q: 'Can I book a taxi for an early flight?', a: 'Yes. Book the evening before, share the flight time, and we plan the pickup so that you reach Madurai airport in time.' },
    ],
    related: ['car/sedan', 'taxi-for/hospital', 'car/ertiga'],
  },
];

export const findLanding = (group: LandingPage['group'], slug: string): LandingPage | undefined =>
  LANDING_PAGES.find((p) => p.group === group && p.slug === slug);

export const landingByPath = (rel: string): LandingPage | undefined => LANDING_PAGES.find((p) => `${p.group === 'car' ? 'car' : 'taxi-for'}/${p.slug}` === rel);
