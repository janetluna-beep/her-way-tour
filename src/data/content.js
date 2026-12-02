export const STEPS = [
  {
    id: "milk",
    title: "Milk the Carabao",
    hint: "Click the milk pail as fast as you can to fill it with fresh carabao milk!",
    fact: {
      emoji: "🐃",
      title: "Liquid gold!",
      text: "Kesong puti is made from carabao (water buffalo) milk. It's richer and creamier than cow's milk — that's what gives the cheese its soft, silky texture.",
    },
  },
  {
    id: "heat",
    title: "Heat the Milk",
    hint: "Watch the thermometer! Remove the milk from the heat while it's in the green zone (68–78°C). Don't let it boil!",
    fact: {
      emoji: "🌡️",
      title: "Gentle heat only",
      text: "The milk is warmed slowly and never boiled. Too much heat ruins the delicate proteins — patience makes perfect kesong puti.",
    },
  },
  {
    id: "curdle",
    title: "Add the Vinegar",
    hint: "Click 'Add Vinegar' when the moving marker is inside the green zone. Timing is everything!",
    fact: {
      emoji: "🍶",
      title: "The magic moment",
      text: "A splash of native vinegar (and a pinch of salt) makes the milk curdle — the acid separates the solid curds from the liquid whey. Some makers use rennet instead.",
    },
  },
  {
    id: "cut",
    title: "Cut the Curds",
    hint: "Click every curd to cut it, then drain the whey. Smaller curds make firmer cheese!",
    fact: {
      emoji: "🔪",
      title: "Curds and whey",
      text: "Cutting the curd releases the whey. The curds are then scooped, lightly salted, and pressed by hand into soft white rounds.",
    },
  },
  {
    id: "wrap",
    title: "Wrap in Banana Leaves",
    hint: "Fold all four sides of the banana leaf over the cheese, then tie it up!",
    fact: {
      emoji: "🍃",
      title: "Nature's packaging",
      text: "Kesong puti is traditionally wrapped in fresh banana leaves. The leaves add a subtle aroma, keep the cheese moist — and they're completely biodegradable!",
    },
  },
];

export const QUIZ = [
  {
    q: "What milk is traditionally used to make kesong puti?",
    options: ["Cow's milk", "Carabao (water buffalo) milk", "Goat's milk", "Coconut milk"],
    answer: 1,
  },
  {
    q: "What should you never do when heating the milk?",
    options: ["Stir it", "Let it boil", "Use a pot", "Add salt"],
    answer: 1,
  },
  {
    q: "What makes the milk curdle?",
    options: ["Sugar", "Vinegar (acid)", "Flour", "Ice"],
    answer: 1,
  },
  {
    q: "What is kesong puti traditionally wrapped in?",
    options: ["Plastic wrap", "Banana leaves", "Foil", "Pandan leaves"],
    answer: 1,
  },
  {
    q: "Where is the Kesong Puti Festival celebrated?",
    options: ["Sta. Cruz, Laguna", "Vigan, Ilocos Sur", "Cebu City", "Baguio City"],
    answer: 0,
  },
];

export const INCLUDES = [
  "Round-trip private transportation",
  "1-night accommodation",
  "5 meals (Day 1: breakfast, lunch & dinner · Day 2: breakfast & lunch)",
  "2-day domestic travel insurance",
  "Tour guide and coordination",
  "Heritage and cultural tours",
  "Kesong puti making experience and tasting",
  "Kabisera Cultural Night",
];

export const ITINERARY = [
  {
    day: "Day 1 — Arrival & Festival",
    items: [
      "Breakfast en route to Sta. Cruz, Laguna",
      "Kesong Puti Festival — street dances, local fair, and the town's famous white cheese",
      "Hands-on kesong puti making experience and tasting",
      "Heritage and cultural tour of the town",
      "Dinner and check-in at your accommodation",
    ],
  },
  {
    day: "Day 2 — Culture & Farewell",
    items: [
      "Breakfast at the accommodation",
      "Kabisera Cultural Night send-off brunch",
      "Free time for pasalubong shopping (bring home kesong puti!)",
      "Lunch, then round-trip private transfer home",
    ],
  },
];

export const MAX_STEP_SCORE = 200;
export const MAX_QUIZ_SCORE = QUIZ.length * 40;
