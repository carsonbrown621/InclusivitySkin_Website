// Skin Finder data, ported from Kelsea's ChatGPT service finder.
// Every match here is chosen by Kelsea ahead of time: no live AI, no surprises.
// To change a recommendation, price or package, edit this file only.
// Prices checked against Vagaro on Dec 2, 2026. Keep in sync with services.json.

export const goals = {
  glow: {
    title: 'Glow & hydration', detail: 'Dryness, dullness or a refresh', icon: '✧',
    recommended: 'hydro', compare: ['hydro', 'oxygen', 'radiance'], seasonal: 'holiday',
    why: 'Start here if your skin feels dry or dull and you want a facial that pairs cleansing and exfoliation with hydration.',
  },
  congestion: {
    title: 'Breakouts & congestion', detail: 'Clogged pores or uneven surface', icon: '◌',
    recommended: 'hydro', compare: ['hydro', 'rds', 'oxygen'], seasonal: 'clear',
    why: 'If clogged pores are your main concern, ask about a Hydrofacial for a cleanse, exfoliation and extractions. Kelsea can help you decide if a peel makes sense for your skin.',
  },
  tone: {
    title: 'Uneven tone & dark spots', detail: 'Sun spots, discoloration or redness', icon: '◐',
    recommended: 'consult', compare: ['ipl', 'clearlift', 'berry'], seasonal: 'pigment',
    why: 'Discoloration has different causes. Start by having Kelsea review your skin tone and the type of discoloration so you can discuss which light, laser or peel options are appropriate.',
  },
  texture: {
    title: 'Texture & acne scars', detail: 'Post-acne marks or rough texture', icon: '≋',
    recommended: 'micro', compare: ['micro', 'clearlift', 'rds'], seasonal: 'pigment',
    why: 'If you want to soften the appearance of shallow acne scars or uneven texture, ask about traditional microneedling. A consultation can help tell discoloration apart from texture and guide your options.',
  },
  firmness: {
    title: 'Fine lines & firmness', detail: 'Early lines or loss of firmness', icon: '⌁',
    recommended: 'clearlift', compare: ['clearlift', 'micro', 'rf'], seasonal: 'pigment',
    why: 'Ask about the ClearLift Laser Facial if fine lines and firmness are your priorities. You can also compare traditional and RF microneedling during a consultation.',
  },
  hair: {
    title: 'Laser hair removal', detail: 'Face or body treatment areas', icon: '◎',
    recommended: 'laser',
    why: 'Choose an area to compare a single visit with an eight-treatment series. At your laser consultation, Kelsea can confirm the size category and review how your hair color and skin tone affect your options.',
  },
};

export const services = {
  hydro: { name: 'Hydrofacial', price: 165, package: 'Ask about a series',
    detail: 'Cleansing, exfoliation, extractions and hydration in one facial. Consider it for congestion or a refreshed, hydrated feel.' },
  oxygen: { name: 'O2Glow Facial', price: 165, package: 'See seasonal packages',
    detail: 'An oxygen facial to discuss for a brighter look when dullness is your main concern.' },
  radiance: { name: 'Radiance Renewal Facial', price: 200, package: 'See seasonal packages',
    detail: 'A facial option for clients who want an all-around refresh with a focus on radiance.' },
  rds: { name: 'FactorFive RDS Peel', price: 250, package: 'See seasonal packages',
    detail: 'A resurfacing peel to discuss for congestion, uneven texture or dullness. Ask what to expect during recovery.' },
  ipl: { name: 'IPL Photofacial', price: 300, package: 'Ask about a series',
    detail: 'A light-based option for certain sun spots or visible redness. Suitability depends on your skin tone and the cause of the discoloration.' },
  clearlift: { name: 'ClearLift Laser Facial', price: 300, package: '4 sessions · $1,000',
    detail: 'A non-ablative laser facial to discuss for fine lines, firmness and some uneven tone.' },
  berry: { name: '5-Berry Pigment Peel', price: null, package: 'Ask at consultation',
    detail: 'A peel option to discuss for uneven tone. Ask whether it’s appropriate for your skin before booking.' },
  micro: { name: 'Traditional Microneedling', price: 250, package: '4 sessions · $900',
    detail: 'An option to discuss for the appearance of shallow acne scars, uneven texture and fine lines.' },
  rf: { name: 'RF Microneedling', price: 500, package: 'Ask about a series',
    detail: 'Uses radiofrequency energy with microneedles. Discuss suitability and risks with a licensed health care provider experienced with the device.' },
  consult: { name: 'Skin consultation', price: 0, unit: 'consultation' },
};

export const areas = {
  small: { label: 'Small', examples: 'Underarms, bikini line, chin and lip', visit: 75, series: 500 },
  medium: { label: 'Medium', examples: 'Brazilian, lower legs, full face', visit: 150, series: 1000 },
  large: { label: 'Large', examples: 'Upper legs, full arms, full back', visit: 225, series: 1500 },
  xl: { label: 'Extra large', examples: 'Both full legs', visit: 275, series: 2500 },
  full: { label: 'Full body', examples: 'Confirm included areas at your consultation', visit: null, series: 4500 },
};

// Seasonal packages. Each shows only between its start and end dates (Boise time).
// Add next month's specials here; expired ones hide themselves.
const seasonalPackages = [
  { key: 'holiday', title: 'December · Holiday Glow', price: 525, start: '2026-11-28', end: '2026-12-31',
    detail: 'Radiance Renewal Facial, FactorFive RDS Peel and O2Glow Facial.' },
  { key: 'pigment', title: 'December · Goodbye Pigment', price: 700, start: '2026-11-28', end: '2026-12-31',
    detail: '5-Berry Pigment Peel, ClearLift Laser Facial and Traditional Microneedling.' },
  { key: 'clear', title: 'December · Clear for Christmas', price: 500, start: '2026-11-28', end: '2026-12-31',
    detail: 'FactorFive RDS Peel, Hydrofacial and O2Glow Facial.' },
];

const boiseDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Boise', year: 'numeric', month: '2-digit', day: '2-digit' });

export function getOffers(goal, date = new Date()) {
  const today = boiseDate.format(date); // YYYY-MM-DD
  const key = goals[goal].seasonal;
  return seasonalPackages.filter((p) => p.key === key && today >= p.start && today <= p.end);
}

export function getMatch(goal, area) {
  const selection = goals[goal];
  if (goal === 'hair') {
    const tier = areas[area];
    return {
      ...selection,
      recommendation: { name: 'Laser Hair Removal', price: tier.visit ?? tier.series, unit: tier.visit ? 'per visit' : 'series price' },
      tier,
    };
  }
  const service = services[selection.recommended];
  return {
    ...selection,
    recommendation: { ...service, unit: service.unit ?? 'per visit' },
    comparisons: selection.compare.map((key) => services[key]),
  };
}

export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
