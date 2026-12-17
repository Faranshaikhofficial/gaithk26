/**
 * GANITH 2026 – Master Events Data
 * All 8 Official Events of GANITH 2026 – The Elementals
 * Strictly adhering to official association rules and details.
 */

window.GANITH_EVENTS = [
  {
    id: "inauguration",
    key: "inauguration",
    title: "Inauguration & Orientation",
    tagline: "The Ceremonial Cosmic Confluence of GANITH 2026",
    category: "Ceremonial Opening",
    day: "Day 1 • Dec 17",
    dayNumber: 1,
    time: "11:00 AM - 12:00 PM",
    venue: "Auditorium",
    participation: "Open to All Registered Delegates & Guests",
    participationType: "Open Access",
    teamSize: "Delegation & general entry",
    prize: "Certificate of Attending",
    prizeAmount: 0,
    fee: "Free",
    paymentStatus: "FREE",
    elements: ["agni", "jal", "prithvi", "vayu", "akash"],
    primaryElement: "akash",
    badgeColor: "var(--color-space)",
    accentGlow: "rgba(168, 85, 247, 0.4)",
    image: "assets/images/event_inauguration.jpg",
    description: "The official opening of GANITH 2026, introducing the festival, its theme The Elementals, activities, and cosmic vision. Dignitary addresses, traditional lamp lighting, and unveil of The Elementals trophy.",
    detailedRules: [
      "All registered participants, college representatives, and guests must be seated by 10:45 AM at the Auditorium.",
      "Formal lamp lighting ceremony and keynote address by College Principal & MSA Heads.",
      "Unveiling of the GANITH 2026 Elementals Champions Shield.",
      "Orientation on event schedule, points leaderboard, and venue navigation.",
      "Certificate of Attending awarded to all registered participants.",
      "Event Coordinators: Karan (+91 85911 54197) & Namrata (+91 73045 50390)."
    ],
    highlights: [
      "The Elementals convergence ceremony",
      "Unveiling of the Champions Trophy",
      "Keynote addresses & orientation briefing"
    ]
  },
  {
    id: "national-seminar",
    key: "seminar",
    title: "Seminar on Capital Markets",
    tagline: "From Trading Screens to Surveillance Systems • Speaker: Ashwin Ambalathara",
    category: "Academic Seminar & Keynote",
    day: "Day 1 • Dec 17",
    dayNumber: 1,
    time: "12:00 PM - 2:00 PM",
    venue: "Auditorium",
    participation: "Open to All Students & Faculty",
    participationType: "Open Access",
    teamSize: "Open academic session",
    topic: "Capital Markets: From Trading Screens to Surveillance Systems",
    speaker: "Ashwin Ambalathara (Senior Executive)",
    prize: "Certificates & Research Honors",
    prizeAmount: 0,
    fee: "Free",
    paymentStatus: "FREE",
    elements: ["akash", "earth"],
    primaryElement: "akash",
    badgeColor: "var(--color-water)",
    accentGlow: "rgba(0, 210, 255, 0.4)",
    image: "assets/images/event_seminar.jpg",
    description: "An insightful seminar on Capital Markets – From Trading Screens to Surveillance Systems, delivered by Senior Executive Ashwin Ambalathara. Explore market structure, quantitative analytics, live trading mechanics, and modern surveillance systems.",
    detailedRules: [
      "Open to all delegates, undergraduate/postgraduate scholars, and faculty.",
      "Topic: 'Capital Markets: From Trading Screens to Surveillance Systems' by Speaker Ashwin Ambalathara (Senior Executive).",
      "Interactive Q&A session following the keynote address at the Auditorium.",
      "Certificate of Participation awarded to all registered attendees.",
      "Event Coordinators: Ganesh (+91 99870 58408) & Tehmeed (+91 88503 18254)."
    ],
    highlights: [
      "Keynote by Ashwin Ambalathara (Senior Executive)",
      "From Trading Screens to Surveillance Systems",
      "Interactive Q&A & industry insights"
    ]
  },
  {
    id: "treasure-hunt",
    key: "treasureHunt",
    title: "Elementals Treasure Hunt",
    tagline: "Unravel Cosmic Secrets Across Campus Dimensions",
    category: "Campus Exploration & Logic",
    day: "Day 1 • Dec 17",
    dayNumber: 1,
    time: "11:00 AM - 4:00 PM",
    venue: "Old Canteen",
    participation: "Team (3–4 participants)",
    participationType: "Team",
    teamSize: "3–4 participants",
    prize: "1st: UPTO ₹2,000 | 2nd: UPTO ₹1,000",
    prizeTiers: [
      { rank: "1st", amount: "₹2,000" },
      { rank: "2nd", amount: "₹1,000" }
    ],
    prizeAmount: 3000,
    fee: "₹200/team",
    paymentStatus: "PAID",
    elements: ["earth", "vayu"],
    primaryElement: "earth",
    badgeColor: "var(--color-earth)",
    accentGlow: "rgba(16, 185, 129, 0.4)",
    image: "assets/images/event_treasure.jpg",
    description: "A thrilling campus exploration challenge where teams follow clues, solve mathematical puzzles and uncover hidden connections. Participants must use logical reasoning, observation, mathematical thinking and teamwork to progress through the challenge.",
    detailedRules: [
      "Entry fee: ₹200 per team for teams of 3 to 4 participants (reporting at Old Canteen).",
      "Clues are spread across designated zones at the PCACS Campus.",
      "Each clue unlocks a mathematical cipher leading to the next coordinate waypoint.",
      "Any tampering with campus fixtures or unauthorized assistance results in immediate disqualification.",
      "Fastest teams claim 1st Prize UPTO ₹2,000 and 2nd Prize UPTO ₹1,000.",
      "Event Coordinators: Kartik (+91 84510 30022) & Tanvi (+91 99202 83711)."
    ],
    highlights: [
      "Multi-layered geometric ciphers",
      "Dynamic campus coordinates",
      "Elemental checkpoints"
    ]
  },
  {
    id: "maths-sprint",
    key: "mathsSprint",
    title: "MathSprint – Think or Sink",
    tagline: "Gear up, form your team, and be the ultimate MathSprint champion!",
    category: "Rapid Mental Math & Logic",
    day: "Day 2 • Dec 18",
    dayNumber: 2,
    time: "11:00 AM - 4:00 PM",
    venue: "To Be Announced",
    participation: "Team",
    participationType: "Team",
    teamSize: "Team entry",
    prize: "UPTO ₹1,000",
    prizeTiers: [
      { amount: "₹1,000" }
    ],
    prizeAmount: 1000,
    fee: "₹100/team",
    paymentStatus: "PAID",
    elements: ["agni"],
    primaryElement: "agni",
    badgeColor: "var(--color-fire)",
    accentGlow: "rgba(255, 87, 34, 0.4)",
    image: "assets/images/event_maths.jpg",
    description: "A fast-paced mathematical competition that challenges teams to solve problems under time pressure. Test calculation speed, accuracy, logical thinking and collaborative problem-solving ability.",
    detailedRules: [
      "Entry fee: ₹100 per team across all collegiate institutions.",
      "Round 1: Rapid-fire arithmetic and series deduction (30 questions, 15 minutes).",
      "Round 2: Elimination speed sprint – sudden death mental math matrix.",
      "Round 3: Grand Finale blitz board challenge with UPTO ₹1,000 prize.",
      "Calculators or external computing devices are strictly prohibited.",
      "Event Coordinators: Chinmayi (+91 96536 69944), Anusha (+91 98928 91290) & Harsha (+91 91460 45435)."
    ],
    highlights: [
      "Rapid-fire countdown pressure",
      "Mental speed & pattern recognition",
      "Sudden-death knockout rounds"
    ]
  },
  {
    id: "chess-arena",
    key: "chess",
    title: "Chess Tournament",
    tagline: "Geometric Strategy On The 64-Square Battlefield",
    category: "Strategic Board Championship",
    day: "Day 2 • Dec 18",
    dayNumber: 2,
    time: "11:00 AM onwards",
    venue: "Lab 6",
    participation: "Individual (Swiss Blitz)",
    participationType: "Individual",
    teamSize: "1 participant",
    format: "Swiss Blitz (3 min + 2 sec increment)",
    maxParticipants: 64,
    prize: "1st Prize: UPTO ₹1,000",
    prizeTiers: [
      { rank: "1st Prize", amount: "₹1,000" }
    ],
    prizeAmount: 1000,
    fee: "₹50/person",
    paymentStatus: "PAID",
    elements: ["earth", "akash"],
    primaryElement: "akash",
    badgeColor: "var(--color-space)",
    accentGlow: "rgba(168, 85, 247, 0.4)",
    image: "assets/images/event_chess.jpg",
    description: "A competitive chess arena where players face strategic challenges in a fast-paced blitz format. Participants must demonstrate tactical awareness, strategic planning, concentration and decision-making.",
    detailedRules: [
      "Format: FIDE-compliant Swiss System blitz tournament (Entry fee: ₹50 per person) at Lab 6.",
      "Time Control: 3 minutes + 2 seconds Fischer increment per move.",
      "1st Prize winner claims UPTO ₹1,000 cash award and Grandmaster Arena honors.",
      "Standard FIDE tie-break systems (Buchholz & Sonneborn-Berger) apply.",
      "Event Coordinators: Snigdha (+91 98679 04107) & Tanvi (+91 99202 83711)."
    ],
    highlights: [
      "64-player Swiss tournament bracket",
      "Precision blitz time controls (3+2)",
      "Live digital game projection"
    ]
  },
  {
    id: "escape-matrix",
    key: "escapeMatrix",
    title: "Escape the Matrix",
    tagline: "Cryptographic Deduction in a Simulated Reality",
    category: "Futuristic Escape Room",
    day: "Day 2 • Dec 18",
    dayNumber: 2,
    time: "11:00 AM - 4:00 PM",
    venue: "Class Room",
    participation: "Team (2–3 participants)",
    participationType: "Team",
    teamSize: "2–3 participants",
    duration: "45 minutes",
    prize: "1st: UPTO ₹2,000 | 2nd: UPTO ₹1,000",
    prizeTiers: [
      { rank: "1st", amount: "₹2,000" },
      { rank: "2nd", amount: "₹1,000" }
    ],
    prizeAmount: 3000,
    fee: "₹200/team",
    paymentStatus: "PAID",
    elements: ["akash"],
    primaryElement: "akash",
    badgeColor: "var(--color-space)",
    accentGlow: "rgba(168, 85, 247, 0.4)",
    image: "assets/images/event_matrix.jpg",
    description: "A futuristic escape-room challenge where participants must decode clues, solve logical puzzles and uncover hidden patterns to escape the matrix before time runs out. It tests analytical thinking, teamwork, pattern recognition and problem-solving.",
    detailedRules: [
      "Teams of 2 to 3 operatives enter locked scenario chambers (₹200 per team) in Class Room.",
      "Chamber countdown timer starts at exactly 45:00 minutes.",
      "Puzzles involve binary decoders, laser grid mathematics, and topological locks.",
      "Each incorrect master override attempt deducts 2 minutes from team timer.",
      "Fastest completions claim 1st Prize UPTO ₹2,000 and 2nd Prize UPTO ₹1,000.",
      "Event Coordinators: Sacchi (+91 97696 16849) & Aditya (+91 99871 04755)."
    ],
    highlights: [
      "Physical & digital room locks",
      "Time-deficit penalty mechanics",
      "Cryptographic pattern challenges"
    ]
  },
  {
    id: "stumble-guys",
    key: "stumbleGuys",
    title: "Stumble Guys",
    tagline: "Race • Survive • Be the Last! Stumble Guys Tournament",
    category: "Online Game • Knockout Royale",
    day: "Day 2 • Dec 18",
    dayNumber: 2,
    time: "4:00 PM onwards",
    venue: "Online",
    participation: "Individual (Online Custom Lobby)",
    participationType: "Individual",
    teamSize: "1 participant",
    prize: "UPTO ₹1,000",
    prizeTiers: [
      { amount: "₹1,000" }
    ],
    prizeAmount: 1000,
    fee: "₹50",
    paymentStatus: "PAID",
    elements: ["agni", "vayu"],
    primaryElement: "agni",
    badgeColor: "var(--color-fire)",
    accentGlow: "rgba(255, 87, 34, 0.4)",
    image: "assets/images/event_stumble.jpg",
    description: "A thrilling online multiplayer knockout party royale where contenders race, dodge rotating obstacles, and outlast rivals across chaotic elimination rounds to claim the final crown.",
    detailedRules: [
      "Online gaming tournament entry fee: ₹50 per participant (Held Online from 4:00 PM onwards).",
      "Custom tournament lobbies featuring multi-round obstacle races and elimination survival maps.",
      "Players must have Stumble Guys pre-installed and updated on their mobile devices.",
      "The Grand Finale lobby champion claims the UPTO ₹1,000 cash prize.",
      "Emulators, hacks, or unauthorized third-party mods are strictly banned."
    ],
    highlights: [
      "32-player custom knockout lobbies",
      "Fast obstacle & survival finale rounds",
      "UPTO ₹1,000 championship cash prize"
    ]
  },
  {
    id: "spin-the-wheel",
    key: "spinTheWheel",
    title: "Spin & Win",
    tagline: "Math Meets Luck! Are You Lucky Enough?",
    category: "Fun Mathematical Challenge",
    day: "Day 2 • Dec 18",
    dayNumber: 2,
    time: "11:00 AM - 4:00 PM",
    venue: "Old Canteen",
    participation: "Individual",
    participationType: "Individual",
    teamSize: "1 participant",
    prize: "UPTO ₹1,000",
    prizeTiers: [
      { amount: "₹1,000" }
    ],
    prizeAmount: 1000,
    fee: "₹50",
    paymentStatus: "PAID",
    elements: ["agni", "jal", "vayu"],
    primaryElement: "vayu",
    badgeColor: "var(--color-gold)",
    accentGlow: "rgba(245, 158, 11, 0.4)",
    image: "assets/images/event_spin.jpg",
    description: "An exhilarating interactive game combining mathematical probability, rapid mental challenges, and instant fortunes! Spin the grand Elementals Wheel at Old Canteen, unlock multiplier categories, solve the mystery equation, and compete for top cash prizes.",
    detailedRules: [
      "Open to all registered individual festival participants (Entry fee: ₹50) at Old Canteen.",
      "Each player gets a spin on the calibrated 8-segment Elementals wheel of fortune.",
      "Landing on a sector reveals a rapid mathematical riddle, logic teaser, or jackpot multiplier.",
      "Solve the puzzle within 60 seconds to claim points and advance.",
      "Top scorer wins UPTO ₹1,000 cash prize.",
      "Event Coordinators: Aryaditya (+91 96193 27646) & Rameen (+91 99203 90323)."
    ],
    highlights: [
      "Real-time spinning fortune wheel",
      "UPTO ₹1,000 cash prize",
      "Fast 60-second probability & logic showdown"
    ]
  }
];

window.GANITH_SCHEDULE = {
  day1: [
    { time: "11:00 AM - 12:00 PM", title: "Inauguration & Orientation", venue: "Auditorium", element: "akash", id: "inauguration", desc: "Ceremonial launch of GANITH 2026, dignitary address & The Elementals unveiling." },
    { time: "11:00 AM - 4:00 PM", title: "Elementals Treasure Hunt", venue: "Old Canteen", element: "earth", id: "treasure-hunt", desc: "Campus exploration and multi-dimensional cryptographic hunt." },
    { time: "12:00 PM - 2:00 PM", title: "Seminar on Capital Markets", venue: "Auditorium", element: "akash", id: "national-seminar", desc: "Speaker Ashwin Ambalathara: 'From Trading Screens to Surveillance Systems'." }
  ],
  day2: [
    { time: "11:00 AM onwards", title: "Chess Tournament", venue: "Lab 6", element: "earth", id: "chess-arena", desc: "Swiss Blitz championship (3m + 2s Fischer increment)." },
    { time: "11:00 AM - 4:00 PM", title: "MathSprint – Think or Sink", venue: "To Be Announced", element: "agni", id: "maths-sprint", desc: "Rapid-fire mathematical problem-solving under extreme time pressure." },
    { time: "11:00 AM - 4:00 PM", title: "Escape the Matrix", venue: "Class Room", element: "akash", id: "escape-matrix", desc: "45-minute futuristic logic escape-room challenge." },
    { time: "11:00 AM - 4:00 PM", title: "Spin & Win", venue: "Old Canteen", element: "vayu", id: "spin-the-wheel", desc: "Interactive probability challenge, instant fortune wheel, and top cash rewards." },
    { time: "4:00 PM onwards", title: "Stumble Guys", venue: "Online", element: "agni", id: "stumble-guys", desc: "High-energy online obstacle knockout tournament." }
  ]
};
