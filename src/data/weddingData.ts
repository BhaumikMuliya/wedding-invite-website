export type RitualIconKey =
  | "ganesha"
  | "haldi"
  | "mandap"
  | "grahshanti"
  | "lunch"
  | "baarat"
  | "hastmelap"
  | "dinner";

export interface WeddingFunction {
  id: string;
  name: string;
  dayLabel: string;
  date: string;
  time: string;
  dressCode: string;
  vibe: string;
  description: string;
  icon: RitualIconKey;
  accentColor: "crimson" | "gold" | "marigold";
}

export interface WeddingAssets {
  /** Canva watercolor Gujarati palace & temple (white background) shown at the base of the hero */
  heroIllustration: string;
  /** Botanical floral garland divider image */
  floralDivider: string;
  /** Optional custom background paper texture image path (leave empty for pure CSS paper grain) */
  backgroundTexture: string;
  /** Optional custom petal sprite image path (leave empty for crisp inline watercolor SVG petals) */
  petalImage: string;
  /** Canva watercolor corner bouquet (white roses, marigold, jasmine, gold paisley) on white */
  floralCorner: string;
  /** Canva watercolor haveli double doors (portrait, symmetrical) for the mobile intro */
  doorImage: string;
}

export interface WeddingData {
  assets: WeddingAssets;
  auspiciousHeader: string;
  /** Devanagari invocation shown above the names */
  auspiciousHeaderDeva: string;
  openingShayari: string;
  bride: {
    name: string;
    parentsLabel: string;
    parentsNames: string;
  };
  groom: {
    name: string;
    parentsLabel: string;
    parentsNames: string;
  };
  mainDate: {
    dayOfWeek: string;
    fullDate: string;
    vikramSamvat: string;
  };
  monogram: string;
  entryOverlay: {
    sealLabel: string;
    subtitle: string;
    subtitleDeva: string;
    tapHint: string;
  };
  functionsHeading: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  functions: WeddingFunction[];
  blessingsInterlude: {
    sanskritTitle: string;
    sanskritTitleDeva: string;
    sanskritSubtitle: string;
    shayariLines: string[];
    gujaratiWelcome: string;
  };
  venue: {
    eyebrow: string;
    name: string;
    city: string;
    addressLines: string[];
    mapUrl: string;
    mapButtonLabel: string;
  };
  footer: {
    familiesLine: string;
    closingNote: string;
    backToTopLabel: string;
  };
}

export const weddingData: WeddingData = {
  assets: {
    heroIllustration: "/images/gujarati-palace.jpg",
    floralDivider: "/images/floral-garland.jpg",
    backgroundTexture: "/images/paper-texture.jpg",
    petalImage: "",
    floralCorner: "/images/floral-corner.png",
    doorImage: "/images/haveli-doors.jpg",
  },
  auspiciousHeader: "|| Shree Ganeshay Namah ||",
  auspiciousHeaderDeva: "॥ श्री गणेशाय नमः ॥",
  openingShayari:
    "Two souls, two families, one sacred bond—blessed by tradition, written in the stars, and celebrated with those we love most.",
  bride: {
    name: "Aarohi",
    parentsLabel: "Daughter of",
    parentsNames: "Smt. Neha & Shri Rajeshbhai Patel",
  },
  groom: {
    name: "Vivaan",
    parentsLabel: "Son of",
    parentsNames: "Smt. Kavita & Shri Nileshbhai Shah",
  },
  mainDate: {
    dayOfWeek: "Saturday",
    fullDate: "14th February 2027",
    vikramSamvat: "Magh Sud Atham · Vikram Samvat 2083",
  },
  monogram: "A & V",
  entryOverlay: {
    sealLabel: "A & V",
    subtitle: "Shubh Vivah",
    subtitleDeva: "शुभ विवाह",
    tapHint: "Tap the royal seal to open invitation",
  },
  functionsHeading: {
    eyebrow: "Shubh Prasang",
    title: "Wedding Ceremonies",
    subtitle: "Swipe through two days of sacred rituals, joy, and celebration",
  },
  functions: [
    {
      id: "ganesh-sthapana",
      name: "Ganesh Sthapana",
      dayLabel: "Day 1 · Morning",
      date: "Friday, 13th Feb 2027",
      time: "8:30 AM",
      dressCode: "Traditional Silk / Bandhani",
      vibe: "Auspicious Beginning",
      description: "Invoking Lord Ganesha's blessings for a joyful and obstacle-free celebration.",
      icon: "ganesha",
      accentColor: "crimson",
    },
    {
      id: "pithi-haldi",
      name: "Pithi / Haldi",
      dayLabel: "Day 1 · Late Morning",
      date: "Friday, 13th Feb 2027",
      time: "10:45 AM",
      dressCode: "Shades of Haldi Yellow",
      vibe: "Turmeric & Marigold Splash",
      description: "Golden turmeric, fragrant rosewater, and playful blessings under the morning sun.",
      icon: "haldi",
      accentColor: "marigold",
    },
    {
      id: "mandap-muhurat",
      name: "Mandap Muhurat",
      dayLabel: "Day 1 · Afternoon",
      date: "Friday, 13th Feb 2027",
      time: "1:15 PM",
      dressCode: "Festive Ethnic",
      vibe: "Sacred Pillars & Blessings",
      description: "Raising the sacred mandap pillars with Vedic chants and ancestral grace.",
      icon: "mandap",
      accentColor: "gold",
    },
    {
      id: "grahshanti",
      name: "Grahshanti",
      dayLabel: "Day 1 · Evening",
      date: "Friday, 13th Feb 2027",
      time: "5:00 PM",
      dressCode: "Graceful Pastel or Crimson",
      vibe: "Peace & Harmony",
      description: "Traditional Navagraha prayers for harmony, prosperity, and lifelong serenity.",
      icon: "grahshanti",
      accentColor: "crimson",
    },
    {
      id: "lunch",
      name: "Lunch",
      dayLabel: "Day 2 · Afternoon",
      date: "Saturday, 14th Feb 2027",
      time: "12:00 PM",
      dressCode: "Comfortable Festive",
      vibe: "Traditional Gujarati Feast",
      description: "An authentic Gujarati thali served with warmth, sweets, and family hospitality.",
      icon: "lunch",
      accentColor: "marigold",
    },
    {
      id: "jaan-prasthan",
      name: "Jaan Prasthan / Baarat",
      dayLabel: "Day 2 · Afternoon",
      date: "Saturday, 14th Feb 2027",
      time: "3:30 PM",
      dressCode: "Royal Safa & Festive",
      vibe: "Music, Dhol & Dance",
      description: "The royal groom's procession arrives amidst dhol beats, shehnai, and joyful dance.",
      icon: "baarat",
      accentColor: "gold",
    },
    {
      id: "hast-melap",
      name: "Hast Melap",
      dayLabel: "Day 2 · Sunset",
      date: "Saturday, 14th Feb 2027",
      time: "5:45 PM",
      dressCode: "Royal Heritage Attire",
      vibe: "Sacred Union of Hands",
      description: "As the golden hour sets, two hands and two hearts are joined forever under the mandap.",
      icon: "hastmelap",
      accentColor: "crimson",
    },
    {
      id: "dinner",
      name: "Dinner",
      dayLabel: "Day 2 · Night",
      date: "Saturday, 14th Feb 2027",
      time: "8:00 PM",
      dressCode: "Evening Regal",
      vibe: "Grand Reception Feast",
      description: "An enchanting evening of music, laughter, and a grand celebratory dinner.",
      icon: "dinner",
      accentColor: "gold",
    },
  ],
  blessingsInterlude: {
    sanskritTitle: "Atithi Devo Bhava",
    sanskritTitleDeva: "अतिथि देवो भव",
    sanskritSubtitle: "Our Guests Are Our Greatest Blessing",
    shayariLines: [
      "Kumkum na pagle padharjo, sneh na bandhan bandhajo,",
      "Tamari haajri thi aa shubh avsar vadhu ujjwal banse.",
    ],
    gujaratiWelcome:
      "Your presence is the most cherished gift. Come bless Aarohi & Vivaan as they begin their forever together.",
  },
  venue: {
    eyebrow: "Wedding Venue",
    name: "The Grand Heritage Courtyard",
    city: "Ahmedabad · Gujarat",
    addressLines: [
      "Sarkhej–Gandhinagar Highway, Near Rajpath Club",
      "Bodakdev, Ahmedabad, Gujarat 380054",
    ],
    mapUrl: "https://maps.google.com/?q=Bodakdev+Ahmedabad+Gujarat+380054",
    mapButtonLabel: "Open in Google Maps",
  },
  footer: {
    familiesLine: "With warm regards from the Patel & Shah Families",
    closingNote: "Awaiting your gracious presence",
    backToTopLabel: "Back to Top",
  },
};
