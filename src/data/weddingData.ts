export type RitualIconKey =
  | "ganesha"
  | "haldi"
  | "mandap"
  | "grahshanti"
  | "lunch"
  | "baarat"
  | "hastmelap"
  | "dinner";

/** Drives each ceremony card's sky: sunrise, sunset or a starry night. */
export type TimeOfDay = "morning" | "evening" | "night";

export interface WeddingFunction {
  id: string;
  name: string;
  timeOfDay: TimeOfDay;
  time: string;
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

export interface Person {
  /** First name, shown large in script on the first screen */
  name: string;
  fullName: string;
  parentsLabel: string;
  /** One entry per line: line breaks are chosen here, never left to the browser */
  parentsLines: string[];
}

export interface WeddingData {
  assets: WeddingAssets;
  auspiciousHeader: string;
  /** Devanagari invocation shown above the names */
  auspiciousHeaderDeva: string;
  openingShayari: string;
  bride: Person;
  groom: Person;
  mainDate: {
    dayOfWeek: string;
    fullDate: string;
    day: string;
    month: string;
    year: string;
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
    name: "Srushti",
    fullName: "Srushti Gandhi",
    parentsLabel: "Daughter of",
    parentsLines: ["Smt. Vaishaliben &", "Shri Kirankumar Gandhi"],
  },
  groom: {
    name: "Mann",
    fullName: "Mann Patel",
    parentsLabel: "Son of",
    parentsLines: ["Smt. Jignasaben &", "Shri Pravinbhai Patel"],
  },
  mainDate: {
    dayOfWeek: "Friday",
    fullDate: "29th January 2027",
    day: "29",
    month: "January",
    year: "2027",
  },
  monogram: "S & M",
  entryOverlay: {
    sealLabel: "S & M",
    subtitle: "Shubh Vivah",
    subtitleDeva: "शुभ विवाह",
    tapHint: "Tap the royal seal to open invitation",
  },
  functionsHeading: {
    eyebrow: "Shubh Prasang",
    title: "Wedding Ceremonies",
    subtitle:
      "Friday, 29th January 2027 · a day of sacred rituals, joy and celebration",
  },
  functions: [
    {
      id: "ganesh-sthapana",
      name: "Ganesh Sthapana",
      timeOfDay: "morning",
      time: "8:00 AM",
      vibe: "Auspicious Beginning",
      description:
        "Invoking Lord Ganesha's blessings for a joyful and obstacle-free celebration.",
      icon: "ganesha",
      accentColor: "crimson",
    },
    {
      id: "pithi-haldi",
      name: "Pithi / Haldi",
      timeOfDay: "morning",
      time: "9:00 AM",
      vibe: "Turmeric & Marigold",
      description:
        "Golden turmeric, fragrant rosewater and playful blessings under the morning sun.",
      icon: "haldi",
      accentColor: "marigold",
    },
    {
      id: "mandap-muhurat",
      name: "Mandap Muhurat",
      timeOfDay: "morning",
      time: "9:30 AM",
      vibe: "Sacred Pillars & Blessings",
      description:
        "Raising the sacred mandap pillars with Vedic chants and ancestral grace.",
      icon: "mandap",
      accentColor: "gold",
    },
    {
      id: "grahshanti",
      name: "Grahshanti",
      timeOfDay: "morning",
      time: "10:45 AM",
      vibe: "Peace & Harmony",
      description:
        "Navagraha prayers for harmony, prosperity and lifelong serenity.",
      icon: "grahshanti",
      accentColor: "crimson",
    },
    {
      id: "jaan-prasthan",
      name: "Jaan Prasthan",
      timeOfDay: "evening",
      time: "4:30 PM",
      vibe: "Music, Dhol & Dance",
      description:
        "The groom's procession sets out amidst dhol beats, shehnai and joyful dance.",
      icon: "baarat",
      accentColor: "gold",
    },
    {
      id: "hast-melap",
      name: "Hast Melap",
      timeOfDay: "night",
      time: "9:15 PM",
      vibe: "Sacred Union of Hands",
      description:
        "Under a sky full of stars, two hands and two hearts are joined forever.",
      icon: "hastmelap",
      accentColor: "crimson",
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
      "Your presence is the most cherished gift. Come bless Srushti & Mann as they begin their forever together.",
  },
  venue: {
    eyebrow: "Wedding Venue",
    name: "Aatithya Party Plot",
    city: "Vemali · Vadodara",
    addressLines: [
      "Sama-Savli Road, Canal Road,",
      "Behind McDonald's, Vemali,",
      "Vadodara 390024",
    ],
    mapUrl: "https://maps.app.goo.gl/jmE9LAaniiotgXoE8",
    mapButtonLabel: "Open in Google Maps",
  },
  footer: {
    familiesLine: "With warm regards from the Gandhi & Patel families",
    closingNote: "Awaiting your gracious presence",
    backToTopLabel: "Back to Top",
  },
};
