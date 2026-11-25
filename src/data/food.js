// Food on and near the hill. Tirumala is strictly vegetarian.

export const FOOD_FREE = [
  { id: "f-annaprasadam", name: "Matrusri Tarigonda Vengamamba Annaprasadam Complex", icon: "🍛", cost: "Free", text: "TTD's main free-meals complex on the hill. Hot vegetarian meals are served to a very large number of pilgrims every day, in shifts from morning to late night. Free Annaprasadam began in 1985.", ll: [13.6823, 79.3515], query: "Matrusri Tarigonda Vengamamba Annaprasadam Complex Tirumala", hours: "Served through the day in shifts. Check the boards on the day." },
  { id: "f-queue", name: "Free food and drinks inside the queue complexes", icon: "🥛", cost: "Free", text: "In the Vaikuntam Queue Complex compartments, TTD serves drinking water, milk, tea or coffee, and light food at set times.", ll: [13.6807, 79.3472], query: "Vaikuntam Queue Complex Tirumala", hours: "While you wait in the queue." },
];

export const FOOD_PRASADAM = [
  { id: "p-laddu", name: "Tirupati Laddu", icon: "🟡", text: "The famous prasadam made by TTD. Laddu counters near the temple exit sell extra laddus at a set price. Pilgrims with darshan tickets receive laddus as per their ticket type.", note: "The price per laddu is published by TTD (a small laddu has been reported at Rs 50). Confirm at the counter." },
  { id: "p-vada", name: "Vada, pulihora and other prasadam", icon: "🥣", text: "Temple prasadam such as pulihora (tamarind rice), dadhyonnam (curd rice), vada and sweet pongal is offered at set times after darshan." },
];

export const FOOD_STALLS = [
  { id: "s-canteens", name: "Vegetarian canteens and tiffin stalls on the hill", icon: "🥞", text: "Licensed vegetarian canteens and tiffin stalls serve idli, dosa, pongal, meals and tea near the bus station, the mada streets and the queue complexes. Names and stall counts change, so ask at the information counters.", ll: [13.6836, 79.3501], query: "vegetarian restaurant Tirumala" },
  { id: "s-ttd-canteens", name: "TTD-run canteens near accommodation areas", icon: "☕", text: "Simple, low-cost meals and snacks near cottage areas and PACs.", ll: [13.6802, 79.3490], query: "TTD canteen Tirumala" },
  { id: "s-drink", name: "Free drinking-water points", icon: "💧", text: "Free drinking water is available at many points on the hill and along both footpaths.", ll: [13.6829, 79.3481], query: "drinking water Tirumala" },
];

export const FOOD_TIRUPATI = [
  { id: "r-bhimas", name: "Hotel Bhimas (several outlets)", icon: "🍽️", text: "A well-known Tirupati hotel with Andhra-style meals and tiffins.", query: "Hotel Bhimas Tirupati" },
  { id: "r-railway", name: "Vegetarian restaurants near Tirupati railway station", icon: "🍛", text: "Many pure-vegetarian meals and tiffin places lie around the station and Vishnu Nivasam.", query: "pure vegetarian restaurant near Tirupati railway station" },
  { id: "r-busstand", name: "Vegetarian restaurants near Tirupati bus station", icon: "🥘", text: "A cluster of hotels near Srinivasam and the bus station.", query: "pure vegetarian restaurant near Tirupati bus station" },
  { id: "r-alipiri", name: "Tiffin stalls near Alipiri", icon: "🥞", text: "Quick breakfast before or after the walk up the hill.", query: "tiffin Alipiri Tirupati" },
  { id: "r-tiruchanoor", name: "Meals near Tiruchanoor", icon: "🍚", text: "Simple meals near the Padmavathi temple.", query: "restaurant near Padmavathi Temple Tiruchanoor" },
];

export const FOOD_TIPS = [
  "Tirumala is strictly vegetarian. Meat, eggs, alcohol and tobacco are not allowed.",
  "Free Annaprasadam is available to all pilgrims without a ticket.",
  "Drink only from the TTD water points or sealed bottles, and wash your hands before eating.",
  "Non-vegetarian food is available only in Tirupati and not on the hill.",
  "Carry light snacks for children and elders if you will wait in queues.",
];
