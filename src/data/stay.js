// Stay: TTD (government trust) rooms, mutts and hotels. No booking happens in this app.
// ll = approximate [lat, lng]. Pins are approximate: use the "Open in Maps" link for exact directions.

export const STAY_REFERENCE = {
  total: "About 7,500 rooms on the Tirumala hill",
  cheap: "Nearly 5,000 of them at Rs 50 and Rs 100",
  source: "Figures stated by the TTD Executive Officer in January 2023 (Deccan Herald). They may have changed since, and they do not show how many rooms are free today.",
};

// Groups for the live-availability panel. Numbers are NOT stored in the code.
// Fill them in public/availability.json (see README). Until then the panel says "not updated".
export const AVAILABILITY_GROUPS = [
  { id: "rs50", name: "Rs 50 rooms (basic cottages)", note: "Basic rooms in the older cottage areas." },
  { id: "rs100", name: "Rs 100 rooms", note: "The most sought-after budget rooms." },
  { id: "mid", name: "Rs 200 to Rs 600 rooms", note: "Non-AC and some AC rooms." },
  { id: "ac", name: "AC rooms and suites (Rs 800 and above)", note: "Premium TTD rooms and suites." },
  { id: "pac", name: "Free PAC halls and dormitories", note: "Pilgrim Amenities Complexes with lockers and bathrooms." },
];

export const TTD_ACCOMMODATION = [
  { id: "t-cottages", type: "TTD cottages and guest houses", price: "Rs 50 to Rs 2,500", how: "Online quota (about 90 days ahead) or the Central Reception Office (CRO) on arrival.", text: "TTD is the only provider on the hill besides a few mutts. Rooms range from basic Rs 50 and Rs 100 rooms to AC rooms and suites." },
  { id: "t-pac", type: "Pilgrim Amenities Complexes (PACs)", price: "Free", how: "Walk in. First come, first served. Lockers are provided.", text: "Large halls with free lockers, bathrooms and drinking water. PAC-1 to PAC-4 and Venkatadri Nilayam (reported as PAC-5) are among them." },
  { id: "t-tirupati", type: "TTD rooms in Tirupati", price: "Rs 200 to Rs 1,500 (as reported)", how: "Online quota or the counters at the complexes.", text: "Srinivasam (opposite the bus station), Vishnu Nivasam (opposite the railway station) and Madhavam are TTD complexes in Tirupati. They are useful if you cannot find a room on the hill." },
];

export const STAY_AREAS = [
  { id: "area-padmavathi", name: "Sri Padmavathi Guest House area", text: "Cottage groups such as Alwar Tank, Anjanadri Nagar, Garudadri Nagar, Hill View, Sanku Mitta, Seshadri Nagar, TB Cottages and Valley View. Rents range from Rs 50 to a few thousand rupees.", ll: [13.6798, 79.3492] },
  { id: "area-venkateswara", name: "Sri Venkateswara Guest House area", text: "A cluster of cottages and guest houses near the temple. Reported tariffs range from budget non-AC rooms to AC rooms.", ll: [13.6812, 79.3503] },
  { id: "area-varaha", name: "Sri Varahaswami Guest House, Rambagicha, HUDC and Travellers Bungalows", text: "Older, lower-cost cottage areas near Varahaswami temple and the tank. Reported tariffs start very low.", ll: [13.6828, 79.3485] },
];

export const STAY_POINTS = [
  { id: "cro", name: "Central Reception Office (CRO), Tirumala", kind: "TTD", text: "Spot allotment of rooms for pilgrims. Reported to open from early morning. Carry original Aadhaar. Free tokens, lockers and information are nearby.", ll: [13.6826, 79.3503], query: "CRO Central Reception Office Tirumala" },
  { id: "bhudevi", name: "Bhudevi Complex, Alipiri", kind: "TTD", text: "Near the Alipiri bus stop. Divya Darshan tokens for walkers have been issued here in the past.", ll: [13.6537, 79.4118], query: "Bhudevi Complex Alipiri Tirupati" },
  { id: "srinivasam", name: "Srinivasam, Tirupati", kind: "TTD", text: "TTD pilgrim complex opposite Tirupati bus station, with rooms, free dormitories, lockers and token counters.", ll: [13.6299, 79.4176], query: "Srinivasam TTD Tirupati" },
  { id: "vishnu-nivasam", name: "Vishnu Nivasam, Tirupati", kind: "TTD", text: "TTD complex opposite Tirupati railway station, with rooms and token counters.", ll: [13.6277, 79.4203], query: "Vishnu Nivasam TTD Tirupati" },
  { id: "madhavam", name: "Madhavam, Tirupati", kind: "TTD", text: "A TTD guest house in Tirupati with larger rooms and suites.", ll: [13.6289, 79.4151], query: "Madhavam TTD guest house Tirupati" },
];

export const TTD_ROOM_RULES = [
  "Online booking usually needs a darshan or seva ticket linked to the same mobile number.",
  "Rooms are normally allotted for 24 hours. Staying longer attracts a higher rent, and TTD may charge more after 48 and 72 hours.",
  "Carry original ID for every adult. TTD uses biometric or facial checks at some counters.",
  "A refundable deposit is collected at check-in and returned when you vacate.",
  "Tirumala accommodation is only through TTD. Do not pay brokers. Report them to 155257.",
  "During the Brahmotsavam and other festivals, rooms sell out within minutes. Book far ahead or stay in Tirupati.",
];

export const MUTTS = [
  { id: "m-hathiramji", name: "Sri Hathiramji Mutt", text: "Opposite the main shrine, close to the Vaikuntam complex, the laddu counters and the Pushkarini. The mutt managed the temple's administration from 1843 to 1932. Rooms are run by the mutt, not by TTD.", ll: [13.6836, 79.3481], query: "Hathiramji Mutt Tirumala" },
  { id: "m-parakala", name: "Sri Parakala Mutt", text: "On North Mada Street. Houses the Sri Lakshmi Hayagreeva Sannidhi. Lodging and a marriage hall are available on request.", ll: [13.6841, 79.3475], query: "Sri Parakala Mutt Tirumala North Mada Street" },
  { id: "m-uttaradi", name: "Uttaradi Mutt", text: "A simple, affordable stay for devotees. Meal hours follow the mutt's schedule.", ll: [13.6819, 79.3478], query: "Uttaradi Mutt Tirumala" },
  { id: "m-pushpagiri", name: "Sri Pushpagiri Mutt", text: "A mutt guest house near the temple. Reserve by contacting the mutt directly.", ll: [13.6822, 79.3489], query: "Pushpagiri Mutt Tirumala" },
  { id: "m-raghavendra", name: "Sri Raghavendra Swamy Mutt", text: "The Mantralayam mutt's branch in Tirumala. Reserve with the mutt office.", ll: [13.6815, 79.3495], query: "Raghavendra Swamy Mutt Tirumala" },
  { id: "m-kashi", name: "Tirumala Kashi Mutt", text: "A traditional mutt known for its rituals and simple accommodation.", ll: [13.6832, 79.3472], query: "Kashi Mutt Tirumala" },
  { id: "m-vyasaraja", name: "Sri Vyasaraja Mutt (Sosale)", aka: "vyasaraya vyasaraj vyasa raja sosale madhva", text: "A Madhva-tradition mutt of the Vyasaraja (Sosale) lineage. Rooms, if any, are run by the mutt and not by TTD, and the mutt does not publish how many are free. Contact the mutt office to ask. For how busy the temple is today, see the Today page.", ll: [13.6829, 79.3479], query: "Vyasaraja Mutt Tirumala", noRoomFeed: true },
  { id: "m-jeeyangar", name: "Pedda and Chinna Jeeyangar Mutts", text: "The two historic Jeeyangar mutts, founded in Ramanuja's tradition, which oversee many temple rituals. They are religious institutions rather than hotels.", ll: [13.6838, 79.3478], query: "Pedda Jeeyangar Mutt Tirumala" },
];
export const MUTT_NOTE = "Mutts run their own rooms and rules. Most have no online booking. Contact the mutt directly, and expect limited rooms. Exact locations on the pin are approximate.";

// Hotels in Tirupati. There are no private hotels on the Tirumala hill itself.
export const TIRUPATI_HOTELS = [
  { id: "h-haritha", name: "AP Tourism Haritha Hotel, Tirupati", tier: "Government (AP Tourism)", area: "Tirupati", text: "State tourism department hotel. Check current rooms and rates with APTDC.", query: "Haritha Hotel Tirupati APTDC" },
  { id: "h-fortune", name: "Fortune Select Grand Ridge", tier: "Premium", area: "Tirupati", text: "A larger business and leisure hotel in the town.", query: "Fortune Select Grand Ridge Tirupati" },
  { id: "h-marasa", name: "Marasa Sarovar Portico", tier: "Premium", area: "Tirupati", text: "A modern hotel with restaurants.", query: "Marasa Sarovar Portico Tirupati" },
  { id: "h-bhimas-d", name: "Hotel Bhimas Deluxe", tier: "Mid-range", area: "Tirupati", text: "A well-known mid-range hotel and restaurant near the centre.", query: "Hotel Bhimas Deluxe Tirupati" },
  { id: "h-bhimas-p", name: "Hotel Bhimas Paradise", tier: "Mid-range", area: "Tirupati", text: "Part of the Bhimas group.", query: "Hotel Bhimas Paradise Tirupati" },
  { id: "h-pai", name: "Pai Viceroy", tier: "Mid-range", area: "Tirupati", text: "A popular pilgrim hotel in town.", query: "Pai Viceroy Tirupati" },
  { id: "h-minerva", name: "Minerva Grand", tier: "Mid-range", area: "Tirupati", text: "A hotel near the centre of town.", query: "Minerva Grand Tirupati" },
  { id: "h-sindhuri", name: "Hotel Sindhuri Park", tier: "Mid-range", area: "Tirupati", text: "A mid-range hotel.", query: "Hotel Sindhuri Park Tirupati" },
  { id: "h-rajpark", name: "Raj Park Hotel", tier: "Budget to mid-range", area: "Tirupati", text: "A mid-priced hotel in the town.", query: "Raj Park Hotel Tirupati" },
];
export const HOTEL_NOTE = "This is a short list of hotels commonly used by pilgrims, not every hotel in Tirupati. Hotels open, close and change. Rates are not shown here because they change daily, so check the current price and reviews on Google Maps or the hotel's own website.";
