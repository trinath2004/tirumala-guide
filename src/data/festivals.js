// Special days at Tirumala, by month. Months only: most dates follow the lunar calendar and change every year.
// TTD announces exact dates and darshan changes. Confirm before you plan.

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const FESTIVALS = [
  { id: "vaikunta", name: "Vaikunta Ekadasi and Dwadasi", emoji: "🌅", months: [12, 1], text: "The north gate of the sanctum, the Vaikunta Dwaram, is opened for pilgrims for about ten days. This is one of the biggest crowds of the year.", tips: "Booking is by a special online quota. Expect heavy queues.", moves: true },
  { id: "rathasapthami", name: "Ratha Saptami", emoji: "☀️", months: [1, 2], text: "Sun worship day. The Lord is taken out on seven different vahanas in a single day, starting at sunrise.", tips: "Processions go around the four mada streets through the day.", moves: true },
  { id: "vasanthotsavam", name: "Vasanthotsavam", emoji: "🌸", months: [3, 4], text: "A three-day spring festival with the Utsava images, around Ugadi time.", tips: "Arjitha Vasanthotsavam is a ticketed seva on normal days.", moves: true },
  { id: "ugadi", name: "Ugadi", emoji: "🌼", months: [3, 4], text: "Telugu new year. A special panchanga reading is held and the temple is decorated with flowers.", tips: "Koil Alwar Tirumanjanam, a cleaning ritual, is held a few days before and darshan is restricted for some hours.", moves: true },
  { id: "ramanavami", name: "Sri Rama Navami", emoji: "🏹", months: [3, 4], text: "Special processions and rituals celebrate Rama's birth.", tips: "Sri Kodandarama Swamy Temple in Tirupati is the main venue for related events.", moves: true },
  { id: "teppotsavam", name: "Teppotsavam (float festival)", emoji: "🛶", months: [3, 4], text: "The deities float on decorated rafts in the Swami Pushkarini tank in the evenings.", tips: "Held for several days. Evening crowds gather along the tank.", moves: true },
  { id: "hanuman", name: "Hanuman Jayanthi", emoji: "🐒", months: [4, 5], text: "Celebrated at Anjanadri (the Jabali Teertham area) and the Bedi Anjaneya temple.", tips: "Special pujas at the Hanuman shrines on the hill.", moves: true },
  { id: "padmavathi-parinayam", name: "Padmavathi Parinayotsavam", emoji: "💍", months: [5, 6], text: "A three-day festival of the divine wedding, celebrated at Narayanavanam and Tirumala.", tips: "Check the exact days with TTD.", moves: true },
  { id: "anivara", name: "Anivara Asthanam", emoji: "📜", months: [7], text: "The annual accounts day. The temple's financial year starts and the Lord holds a special court.", tips: "Darshan is adjusted on the day.", moves: false },
  { id: "janmashtami", name: "Sri Krishna Janmashtami and Utlotsavam", emoji: "🪈", months: [8, 9], text: "Krishna's birthday. The Utlotsavam (pot-breaking festival) follows.", tips: "Held on the mada streets in the evening.", moves: true },
  { id: "pavitrotsavam", name: "Pavitrotsavam", emoji: "🧵", months: [8, 9], text: "A three-day ritual of cleansing and atonement for any lapses in worship over the year.", tips: "Sevas are limited on these days.", moves: true },
  { id: "brahmotsavam", name: "Annual Brahmotsavam", emoji: "🎪", months: [9, 10], text: "The grand nine-day festival. The Lord is taken in procession on a new vahana every morning and evening. Lakhs of pilgrims come. The fifth night, the Garuda Seva, draws the largest crowd. In some years, an extra Brahmotsavam is held at Navaratri.", tips: "Rooms and tickets sell out early. Most Arjitha Sevas are suspended. Book far ahead.", moves: true },
  { id: "pushpayagam", name: "Pushpa Yagam", emoji: "🌺", months: [11], text: "A flower-offering ritual with large amounts of flowers brought from many places.", tips: "Held in the Kartika month.", moves: true },
  { id: "karthika", name: "Karthika Deepotsavam", emoji: "🪔", months: [11], text: "A festival of lamps in the holy Karthika month.", tips: "Lamps are lit across the temple and the hill.", moves: true },
  { id: "padmavathi-brahmotsavam", name: "Sri Padmavathi Brahmotsavam (Tiruchanoor)", emoji: "👑", months: [11], text: "The nine-day annual festival at Tiruchanoor. It ends with the Panchami Teertham on the temple tank.", tips: "A very large crowd gathers on the last day.", moves: true },
  { id: "garuda-monthly", name: "Garuda Seva (every full-moon day)", emoji: "🦅", months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], text: "The Lord rides the Garuda vahana in procession on the mada streets on every Pournami (full-moon day) evening.", tips: "A small number of special tickets may be given for darshan on the day. Confirm locally.", moves: true },
];

export const BRAHMOTSAVAM_DAYS = [
  { day: "Day 1", morning: "Dhwajarohanam (flag hoisting)", evening: "Pedda Sesha Vahanam" },
  { day: "Day 2", morning: "Chinna Sesha Vahanam", evening: "Hamsa Vahanam" },
  { day: "Day 3", morning: "Simha Vahanam", evening: "Muthyapu Pandiri Vahanam" },
  { day: "Day 4", morning: "Kalpavriksha Vahanam", evening: "Sarva Bhoopala Vahanam" },
  { day: "Day 5", morning: "Mohini Avataram", evening: "Garuda Vahanam (Garuda Seva)" },
  { day: "Day 6", morning: "Hanumantha Vahanam", evening: "Swarna Ratham and Gaja Vahanam" },
  { day: "Day 7", morning: "Suryaprabha Vahanam", evening: "Chandraprabha Vahanam" },
  { day: "Day 8", morning: "Rathotsavam (chariot)", evening: "Aswa Vahanam" },
  { day: "Day 9", morning: "Chakra Snanam (holy bath in the tank)", evening: "Dhwajavarohanam (flag lowering)" },
];

export const WEEKLY_DAYS = [
  { day: "Monday", text: "Visesha Pooja in the morning." },
  { day: "Tuesday", text: "Ashtadala Pada Padmaradhana in the morning." },
  { day: "Wednesday", text: "Sahasra Kalasabhishekam in the morning." },
  { day: "Thursday", text: "Tiruppavada Seva, and Poolangi Alankaram in the evening." },
  { day: "Friday", text: "Abhishekam and Nijapada Darshanam before dawn. The Lord's bath is a major draw, so Friday is busy." },
  { day: "Saturday", text: "Considered a special day for Lord Venkateswara. Crowds are heavy." },
  { day: "Sunday", text: "Heavy holiday crowds." },
];

export const CROWD_NOTE = "Pilgrims in the hundreds of thousands can arrive over the Brahmotsavam days. Plan well ahead for every festival listed here.";
