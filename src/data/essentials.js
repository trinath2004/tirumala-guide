// Practical help: FAQ, packing list, cautions and sample plans.

export const FAQ = [
  { q: "Is entry to the temple free?", a: "Yes. Sarva Darshan and Slotted Sarva Darshan are free. Special Entry Darshan, SRIVANI, VIP Break and the sevas are paid." },
  { q: "How early should I book?", a: "Special Entry Darshan, sevas and rooms are released online about three months ahead and sell out quickly. Free tokens are issued on the day." },
  { q: "Can I carry my phone inside?", a: "No. Mobile phones, cameras and electronic devices are not allowed inside the temple. Use the cloakrooms and lockers." },
  { q: "Is non-vegetarian food allowed?", a: "No. Tirumala is strictly vegetarian, and alcohol and tobacco are prohibited." },
  { q: "Are there private hotels on the hill?", a: "No. Rooms on the hill are run by TTD, plus a few mutts. Private hotels are in Tirupati." },
  { q: "Where do I leave my luggage?", a: "Cloakrooms and lockers are available at the bus stations, queue complexes and the PACs. Do not leave valuables." },
  { q: "What if the rooms are full?", a: "Try the CRO on arrival, the free PAC halls, or a TTD or private room in Tirupati. Do not pay brokers." },
  { q: "Which footpath should I take?", a: "Alipiri is longer and gentler. Srivari Mettu is shorter and steeper, and currently has the Divya Darshan token counter." },
  { q: "What is the Divya Darshan token?", a: "A free token for walkers that gives a shorter queue at a set time. Keep it safe and report on time." },
  { q: "Is there a dress code?", a: "Traditional dress is expected, and required for sevas and special entries. Avoid shorts and sleeveless tops." },
  { q: "Do children need a ticket?", a: "Rules vary by age and darshan type. Infants under one year have a special entry. Check the Darshan page." },
  { q: "How do I report touts or fake websites?", a: "Call the TTD helpline 155257, and use only the official TTD portal." },
];

export const PACKING = [
  "Original government photo ID for every adult (Aadhaar for most counters)",
  "Printed or saved copies of tickets, with the mobile number used to book",
  "Traditional clothes for darshan, and a light jacket or shawl",
  "Comfortable footwear for the walk, plus a spare pair of socks",
  "Water bottle, snacks, and medicines",
  "A small bag with a lock for lockers, and a raincoat or umbrella",
  "A small amount of cash, plus UPI",
];

export const CAUTIONS = [
  "Use only the official TTD portal for tickets and rooms. Many fake websites exist.",
  "Never pay agents or touts for darshan, rooms or laddus. Report them to 155257.",
  "Beware of people who offer to 'help' with the hair offering or darshan for money.",
  "Monkeys on the hill snatch food and bags. Do not carry food in your hand.",
  "Keep valuables with you in the queue, and use the lockers outside.",
  "In bad weather, avoid the footpaths and forest tracks.",
];

export const PLANS = [
  {
    id: "one-day", title: "One day: darshan and the essentials", icon: "☀️", who: "Short visit by road",
    steps: [
      { time: "Early morning", text: "Reach Tirupati. Visit Sri Padmavathi Ammavari Temple, Tiruchanoor, first if you follow tradition (about 1 to 1.5 hours).", place: "padmavathi" },
      { time: "Morning", text: "Drive or take a bus to Tirumala. Collect your SSD token earlier or join the Sarva Darshan queue.", place: "temple" },
      { time: "Midday", text: "After darshan, eat the free Annaprasadam. Collect laddu prasadam.", place: null },
      { time: "Afternoon", text: "Visit Swami Pushkarini and Sri Varahaswami Temple, then Silathoranam if time allows.", place: "varaha" },
      { time: "Evening", text: "Return to Tirupati by bus or taxi.", place: null },
    ],
  },
  {
    id: "two-day", title: "Two days: darshan plus the hill's sights", icon: "🌄", who: "Families and first-timers",
    steps: [
      { time: "Day 1 morning", text: "Tiruchanoor for Sri Padmavathi, then Kapila Teertham.", place: "padmavathi" },
      { time: "Day 1 afternoon", text: "Reach Tirumala, check in to your room, rest.", place: null },
      { time: "Day 1 evening", text: "Visit the Pushkarini, Varahaswami temple and the Museum.", place: "museum" },
      { time: "Day 2 morning", text: "Darshan of Lord Venkateswara.", place: "temple" },
      { time: "Day 2 afternoon", text: "By jeep: Srivari Padalu, Akasa Ganga and Papavinasanam, then Silathoranam.", place: "akasa" },
    ],
  },
  {
    id: "three-day", title: "Three days: a full pilgrimage", icon: "🛕", who: "Pilgrims who want the temples of Tirupati too",
    steps: [
      { time: "Day 1", text: "Govindaraja Swamy, Kodandarama Swamy and Kapila Teertham in Tirupati. ISKCON in the evening.", place: "govindaraja" },
      { time: "Day 2", text: "Tiruchanoor in the morning, then up to Tirumala for darshan. Sevas in the evening if you hold tickets.", place: "temple" },
      { time: "Day 3", text: "A morning trip to Srinivasa Mangapuram and Chandragiri Fort, or to Srikalahasti, before you leave.", place: "mangapuram" },
    ],
  },
  {
    id: "walkers", title: "Walking pilgrims", icon: "🥾", who: "Those who climb by Alipiri or Srivari Mettu",
    steps: [
      { time: "Evening before", text: "Reach Tirupati. Collect the Divya Darshan token as per the current rules.", place: "mangapuram" },
      { time: "Early morning", text: "Take the free TTD bus to Alipiri or Srinivasa Mangapuram and start the climb. Carry water.", place: null },
      { time: "On the path", text: "Keep your token for the scanning points. Rest at the shelters.", place: null },
      { time: "Reaching Tirumala", text: "Report to the queue as written on the token, then take darshan.", place: "temple" },
    ],
  },
  {
    id: "elders", title: "With senior citizens or young children", icon: "👵", who: "Easy pace, shorter waits",
    steps: [
      { time: "Weeks ahead", text: "Check the special free quotas for senior citizens and for parents with infants, and keep proof ready.", place: null },
      { time: "Day before", text: "Stay in Tirupati or at a TTD room on the hill. Avoid the footpaths.", place: null },
      { time: "Darshan day", text: "Use the special entrance and the TTD free bus on the hill. Rest after darshan.", place: "temple" },
    ],
  },
];
