// Darshan information. Prices and rules are as publicly reported in 2026 and TTD revises them from time to time.
// `check: true` means: confirm on the official TTD portal before you travel.
// This app only explains. Tickets are arranged only on the official TTD portal.

export const DARSHAN_TYPES = [
  {
    id: "ssd", name: "Slotted Sarva Darshan (SSD)", cost: "Free", tag: "Free",
    who: "Anyone",
    how: "A free token with a time slot is issued at counters in Tirupati (reported to open from about 5 AM daily). Carry your original Aadhaar card. Tokens are valid for the day they are issued.",
    wait: "Reported around 2 to 8 hours, depending on the day.",
    notes: ["Arrive at the Vaikuntam Queue Complex at the time written on your token.", "Group members need to be present and carry their own ID."],
    check: true,
  },
  {
    id: "sarva", name: "Sarva Darshan (free queue)", cost: "Free", tag: "Free",
    who: "Anyone",
    how: "Enter the Vaikuntam Queue Complex (VQC) and wait in the compartments. Food, drinking water and toilets are provided inside.",
    wait: "The queue runs about 18 to 20 hours a day. Waits can be very long on weekends, festivals and holidays.",
    notes: ["Bring only what you need. Bags and phones are not allowed inside the temple."],
    check: true,
  },
  {
    id: "sed", name: "Special Entry Darshan (Rs 300)", cost: "Rs 300 per person", tag: "Paid",
    who: "Anyone with a pre-booked slot",
    how: "Tickets are released online by TTD each month for dates about three months ahead, usually at 10 AM on the release day. There are no walk-in counters for this ticket. Each slot has a reporting time.",
    wait: "Reported around 1 to 2.5 hours. Includes one laddu.",
    notes: ["Demand is very high. Many attempts fail within minutes of release.", "TTD announces each release date a few days beforehand on its official channels."],
    check: true,
  },
  {
    id: "srivani", name: "SRIVANI Darshan", cost: "Donation to the SRIVANI Trust, plus a small ticket (reported Rs 10,000 + Rs 500)", tag: "Donation",
    who: "Donors to the SRIVANI Trust",
    how: "Online quota released monthly, and limited counters on the hill. Amounts are set by TTD and change.",
    wait: "Shorter than Sarva Darshan.",
    notes: ["Always confirm the current amount and process on the official portal."],
    check: true,
  },
  {
    id: "vip", name: "VIP Break Darshan", cost: "Rs 500 (non-protocol, as reported)", tag: "Paid",
    who: "Protocol and recommended visitors, as per TTD rules",
    how: "Allotted by TTD on request and recommendation, with strict limits. It is not an on-demand ticket.",
    wait: "Short, with a break-time slot.",
    notes: ["Beware of agents who offer it for money. TTD does not sell it through brokers."],
    check: true,
  },
  {
    id: "divya", name: "Divya Darshan (for walkers)", cost: "Free", tag: "Free",
    who: "Pilgrims who walk up the hill",
    how: "Walkers receive a free token and a reporting slot. Token issue has recently been reported only on the Srivari Mettu side. The token is checked and stamped at points along the path, so keep it until the end.",
    wait: "Shorter than Sarva Darshan.",
    notes: ["Tokens are not transferable.", "The token has your photograph and reporting time."],
    check: true,
  },
  {
    id: "senior", name: "Senior citizens, differently abled and chronically ill", cost: "Free", tag: "Free",
    who: "Senior citizens (65 and above), differently abled and chronically ill pilgrims, with proof",
    how: "A free special-darshan quota is released online each month. Carry proof of age or disability and the original ID.",
    wait: "A short, separate queue with a time slot.",
    notes: ["A helper may accompany the pilgrim, as per TTD rules."],
    check: true,
  },
  {
    id: "infant", name: "Parents with infants", cost: "Free", tag: "Free",
    who: "Parents with a child under one year",
    how: "Use the special entrance at the Supadam area. Carry the child's birth proof and the parents' ID.",
    wait: "Short, in specified hours.",
    notes: ["Check the entry hours on the day. They change with crowd levels."],
    check: true,
  },
  {
    id: "nri", name: "NRI Special Entry Darshan", cost: "Rs 300 (as reported)", tag: "Paid",
    who: "Non-resident Indians with proof",
    how: "Visit the NRI counter with your passport, visa and NRI proof. Hours are reported as daytime only.",
    wait: "Short.",
    notes: ["Confirm hours and documents on the official portal."],
    check: true,
  },
  {
    id: "anga", name: "Anga Pradakshinam", cost: "Free (token needed)", tag: "Free",
    who: "Pilgrims who want to perform the traditional rolling circumambulation",
    how: "Tokens are released online each month in limited numbers and issued with a biometric check. The ritual is held very early in the morning.",
    wait: "A fixed morning slot.",
    notes: ["It is meant for devotees who can do it comfortably.", "Traditional dress is expected."],
    check: true,
  },
];

// Typical daily rhythm of the temple. Times shift on festival days and some Fridays.
export const DAILY_SCHEDULE = [
  { time: "About 2:30 AM", item: "Suprabhatam (the temple wakes the Lord)" },
  { time: "About 3:30 AM", item: "Thomala Seva (garlands)" },
  { time: "About 4:00 AM", item: "Koluvu and Panchanga Sravanam" },
  { time: "About 4:15 AM", item: "Sahasra Nama Archana" },
  { time: "From early morning", item: "Sarva Darshan queues begin to move" },
  { time: "About 12:00 PM to 5:00 PM", item: "Kalyanotsavam, Unjal Seva, Arjitha Brahmotsavam and Vasanthotsavam" },
  { time: "About 5:30 PM", item: "Sahasra Deepalankara Seva" },
  { time: "Evening", item: "Utsava processions on some days" },
  { time: "About 1:30 AM (about 10:30 PM on Fridays)", item: "Ekantha Seva, after which the temple closes" },
];

export const TEMPLE_HOURS = "The temple is open for darshan roughly 18 to 20 hours a day, from about 2:30 AM until about 1:30 AM. It can close for hours on certain days, such as during Koil Alwar Tirumanjanam and eclipses, and darshan timings change during Brahmotsavam.";

// The monthly release pattern TTD has followed in 2026. Dates are for the month THREE months ahead.
export const RELEASE_PATTERN = [
  { what: "Arjitha Sevas: Suprabhatam, Thomala, Archana, Ashtadala Pada Padmaradhana", when: "Around the 18th, 10 AM (with an electronic dip draw)" },
  { what: "Arjitha Sevas: Kalyanotsavam, Unjal Seva, Arjitha Brahmotsavam, Sahasra Deepalankara Seva", when: "Around the 21st, 10 AM" },
  { what: "Anga Pradakshinam tokens, SRIVANI tickets, free tokens for seniors and the differently abled", when: "Around the 23rd to 24th" },
  { what: "Special Entry Darshan (Rs 300)", when: "Around the 24th to 25th, 10 AM" },
  { what: "TTD accommodation quota", when: "Around the 24th to 25th, 3 PM" },
];
export const RELEASE_NOTE = "These are patterns seen in 2026. TTD announces the exact date of every release a few days in advance, and the dates can move.";

export const DRESS_CODE = [
  "Men: dhoti, or kurta with pyjama or trousers.",
  "Women: saree, half-saree, or salwar kameez with a dupatta.",
  "Children: neat and modest clothes.",
  "Traditional dress is required for Arjitha Sevas and special entries.",
  "Shorts, sleeveless tops and ripped clothes are not suitable.",
];

export const RULES = [
  "Mobile phones, cameras, smart watches and electronic devices are not allowed inside the temple. Use the cloakrooms and lockers provided.",
  "Footwear is not allowed inside. There are stands near the entrance.",
  "Carry your ORIGINAL government photo ID (Aadhaar is mostly needed). Photocopies are not accepted at most counters.",
  "Tirumala is strictly vegetarian. Meat, alcohol, tobacco and similar items are prohibited.",
  "Do not pay anyone who offers quick darshan or rooms. Report such people to the TTD helpline 155257.",
  "Follow the staff and the Srivari Seva volunteers. Do not push in queues.",
  "Do not litter. Use the dustbins and the free drinking-water points.",
];

export const DARSHAN_TIPS = [
  "Weekdays outside holidays and school vacations are generally less crowded than weekends.",
  "Book your darshan and room together if you can, and keep both on the same mobile number.",
  "Take any medicines, a water bottle and a light shawl. The hill can be cool and wet.",
  "Wear light, comfortable clothes in the queue. Waits can be long.",
  "Keep your token or ticket in a plastic cover. Rain is common.",
  "Elderly pilgrims should use the senior citizen quota and carry proof.",
];
