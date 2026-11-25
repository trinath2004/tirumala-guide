// Ways to reach Tirumala. Distances are approximate road distances. Timings and rules can change.

export const REACH_MODES = [
  {
    id: "air", icon: "✈️", name: "By air",
    text: "Tirupati Airport (Renigunta) is the nearest airport, roughly 40 to 45 km from Tirumala. It has flights from major cities. Chennai (about 135 to 160 km) and Bengaluru (about 250 km) are larger alternatives.",
    steps: ["Take a taxi, or a bus from the airport to Tirupati (about 15 km).", "From Tirupati, take an APSRTC bus or taxi up the ghat road to Tirumala."],
  },
  {
    id: "rail", icon: "🚆", name: "By train",
    text: "Tirupati railway station is the main station for the hill. It is about 22 to 26 km from Tirumala. Renigunta Junction, about 10 km before Tirupati, is a larger junction with many through trains.",
    steps: ["Tirupati station has TTD facilities nearby (Vishnu Nivasam is opposite the station).", "Free TTD buses and APSRTC buses run to Alipiri and Tirumala.", "Pre-paid taxis and share autos are available outside the station."],
  },
  {
    id: "road", icon: "🚗", name: "By road",
    text: "Tirupati is well connected by national highways. Chennai is about 3 to 4 hours away, Bengaluru about 4 to 5 hours, and Hyderabad about 10 to 12 hours.",
    steps: ["Private vehicles go up from Alipiri by a dedicated uphill ghat road and come down by a separate downhill road.", "Check TTD's current rules on two-wheelers, night driving and vehicle entry hours before you go.", "Parking is limited on the hill. Use the TTD parking areas and follow instructions."],
  },
  {
    id: "bus", icon: "🚌", name: "By bus",
    text: "APSRTC runs frequent buses from Tirupati bus station to Tirumala. Many long-distance buses from other cities end at Tirupati.",
    steps: ["The ride takes about 45 minutes to an hour on the ghat road.", "On the hill, TTD runs free buses between key points such as the bus station, queue complexes and the temple area."],
  },
  {
    id: "walk", icon: "🥾", name: "On foot",
    text: "Two ancient footpaths (sopanamargas) climb from Tirupati to Tirumala. Both are roofed and pass through forest.",
    steps: ["Alipiri Mettu: the classic, longer path.", "Srivari Mettu: the shorter, steeper path starting at Srinivasa Mangapuram."],
  },
];

export const FOOTPATHS = [
  {
    id: "alipiri", name: "Alipiri Mettu", steps: "About 3,550 steps", distance: "About 9 to 11 km (sources differ)", time: "3 to 4 hours (more for elders and children)",
    hours: "Reported open from early morning until about 10 PM. Some sources give shorter hours for children. Confirm locally.",
    start: "Alipiri, about 5 km from Tirupati bus station. TTD runs free buses to Alipiri.",
    notes: ["It is mostly a gentle climb to Mokalla Parvatham (Mokalmettu), then gets steeper.", "Landmarks include the Padalamandapam at Alipiri and the Gali Gopuram.", "Divya Darshan tokens have recently been reported only on the Srivari Mettu side. Check the latest."],
  },
  {
    id: "srivari-mettu", name: "Srivari Mettu", steps: "About 2,388 steps", distance: "About 2.1 km", time: "About 1.5 to 2.5 hours",
    hours: "Reported about 6 AM to 5:30 or 6 PM. Entry of vehicles is stopped earlier in the afternoon.",
    start: "Srinivasa Mangapuram, about 15 km from Tirupati.",
    notes: ["Steeper than Alipiri.", "Free Divya Darshan tokens are issued here (reported daily limit). Tokens are scanned at fixed steps, so do not lose yours.", "Clean drinking water is available along the path."],
  },
];

export const LOCAL_TRANSPORT = [
  "TTD free buses run on the hill between the bus station, Vaikuntam Queue Complexes, accommodation areas and key spots.",
  "Taxis and jeeps on the hill are run by taxi associations with fixed rates for tourist points such as Papavinasanam, Akasa Ganga and Srivari Padalu.",
  "Many places on the hill, such as Silathoranam and the Museum, can be reached on foot or by a short ride from the temple area.",
  "Luggage cloakrooms are available at the Tirupati bus station and near the hill's queue complexes. Do not leave valuables.",
];

export const DISTANCES = [
  { from: "Tirupati bus station", to: "Tirumala", km: "About 22 km by ghat road" },
  { from: "Tirupati railway station", to: "Tirumala", km: "About 22 to 26 km" },
  { from: "Tirupati Airport (Renigunta)", to: "Tirumala", km: "About 40 to 45 km" },
  { from: "Chennai", to: "Tirupati", km: "About 135 to 160 km" },
  { from: "Bengaluru", to: "Tirupati", km: "About 250 km" },
  { from: "Hyderabad", to: "Tirupati", km: "About 550 to 600 km" },
];

export const TRAVEL_TIPS = [
  "The ghat road drive is winding. Carry motion-sickness medicine if you are prone to it.",
  "Plan darshan in the morning, when queues usually move best.",
  "Do not buy 'package' tickets or rooms from agents on the street. Use only the official TTD channels.",
  "In heavy rain, ghat roads and footpaths can be slippery. Wear shoes with a good grip for the walk up.",
];
