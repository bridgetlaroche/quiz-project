export type PersonalityType =
  | "Artisan Snob"
  | "Social Butterfly"
  | "Night Owl"
  | "Health Nut"
  | "Practical Pragmatist";

export interface Personality {
  name: PersonalityType;
  coffee: string;
  tagline: string;
  image: string;
}

export interface Answer {
  text: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export const personalities: Record<PersonalityType, Personality> = {
  "Artisan Snob": {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/artisan-snob.jpg",
  },
  "Social Butterfly": {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    image: "/social-butterfly.jpg",
  },
  "Night Owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    image: "/night-owl.jpg",
  },
  "Health Nut": {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/health-nut.jpg",
  },
  "Practical Pragmatist": {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/practical-pragmatist.jpg",
  },
};

export const questions: Question[] = [
  {
    question: "Your ideal weekend trip?",
    answers: [
      { text: "A wine region with a curated tasting tour", personality: "Artisan Snob" },
      { text: "A big group trip to a fun city", personality: "Social Butterfly" },
      { text: "An overnight road trip, leaving at midnight", personality: "Night Owl" },
      { text: "A wellness retreat in the mountains", personality: "Health Nut" },
      { text: "Wherever's easy and affordable", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "It's Friday night. What are you doing?",
    answers: [
      { text: "Cooking something new from a recipe I've been saving", personality: "Artisan Snob" },
      { text: "Out with friends — the more the merrier", personality: "Social Butterfly" },
      { text: "Just getting started — my best hours are after 10pm", personality: "Night Owl" },
      { text: "Early evening yoga, then a light dinner", personality: "Health Nut" },
      { text: "Couch, takeout, no apologies", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "How do you pick a restaurant?",
    answers: [
      { text: "I research reviews, menus, and the chef's background", personality: "Artisan Snob" },
      { text: "Wherever the group wants to go", personality: "Social Butterfly" },
      { text: "The late-night spot that's open past midnight", personality: "Night Owl" },
      { text: "Somewhere with fresh, whole ingredients", personality: "Health Nut" },
      { text: "Close, fast, and reliable", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "What's your grocery shopping style?",
    answers: [
      { text: "Farmer's market, seasonal picks, specific brands", personality: "Artisan Snob" },
      { text: "I make it social — grab a friend and browse together", personality: "Social Butterfly" },
      { text: "Late-night grocery runs hit different", personality: "Night Owl" },
      { text: "Organic aisle first, label-reader always", personality: "Health Nut" },
      { text: "In and out in 15 minutes with a list", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "What's your morning routine like?",
    answers: [
      { text: "Carefully timed pour-over while reading the news", personality: "Artisan Snob" },
      { text: "Call a friend while getting ready", personality: "Social Butterfly" },
      { text: "Morning? I just went to bed", personality: "Night Owl" },
      { text: "Meditation, smoothie, journal", personality: "Health Nut" },
      { text: "Alarm, shower, out the door", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "What's your travel packing style?",
    answers: [
      { text: "Curated capsule wardrobe, nothing random", personality: "Artisan Snob" },
      { text: "Overpack because you never know who you'll meet", personality: "Social Butterfly" },
      { text: "Throw it in a bag at 2am before the flight", personality: "Night Owl" },
      { text: "Reusable everything, minimal footprint", personality: "Health Nut" },
      { text: "One bag, done in 10 minutes", personality: "Practical Pragmatist" },
    ],
  },
];
