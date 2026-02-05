export interface WeddingCostInput {
  guestCount: string;
  locationTier: string;
  venueType: string;
  cateringLevel: string;
  photographyExtras: string;
  seasonalityFactor: string;
}

export interface WeddingCostResult {
  totalCostLow: number;
  totalCostHigh: number;
  perGuestCostLow: number;
  perGuestCostHigh: number;
  venueCostLow: number;
  venueCostHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const GUEST_COUNT: Record<string, number> = {
  '50': 50,
  '100': 100,
  '150': 150,
  '200': 200,
  '300': 300,
};

const VENUE_BASE: Record<string, [number, number]> = {
  'backyard': [1000, 3000],
  'community': [2000, 5000],
  'banquet-hall': [5000, 12000],
  'hotel': [8000, 20000],
  'destination': [15000, 40000],
};

const CATERING_PER_GUEST: Record<string, [number, number]> = {
  'budget': [40, 65],
  'standard': [75, 120],
  'premium': [130, 200],
  'luxury': [220, 350],
};

const PHOTO_EXTRAS: Record<string, [number, number]> = {
  'none': [0, 0],
  'photo-only': [1500, 3500],
  'photo-video': [3000, 7000],
  'full-package': [5000, 12000],
  'premium-package': [8000, 20000],
};

const LOCATION_MULT: Record<string, [number, number]> = {
  'rural': [0.7, 0.8],
  'suburban': [0.9, 1.0],
  'urban': [1.1, 1.3],
  'major-metro': [1.3, 1.6],
  'destination': [1.5, 2.0],
};

const SEASON_MULT: Record<string, [number, number]> = {
  'off-peak': [0.75, 0.85],
  'shoulder': [0.9, 1.0],
  'peak': [1.1, 1.25],
  'holiday': [1.3, 1.5],
};

const MISC_BASE: [number, number] = [2000, 6000];

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function calculateWeddingCost(input: WeddingCostInput): WeddingCostResult {
  const guests = GUEST_COUNT[input.guestCount] ?? 100;
  const venue = VENUE_BASE[input.venueType] ?? VENUE_BASE['banquet-hall']!;
  const catering = CATERING_PER_GUEST[input.cateringLevel] ?? CATERING_PER_GUEST['standard']!;
  const photo = PHOTO_EXTRAS[input.photographyExtras] ?? PHOTO_EXTRAS['photo-video']!;
  const loc = LOCATION_MULT[input.locationTier] ?? LOCATION_MULT['suburban']!;
  const season = SEASON_MULT[input.seasonalityFactor] ?? SEASON_MULT['peak']!;

  const venueCostLow = Math.round(venue[0] * loc[0] * season[0]);
  const venueCostHigh = Math.round(venue[1] * loc[1] * season[1]);

  const cateringCostLow = Math.round(catering[0] * guests * loc[0] * season[0]);
  const cateringCostHigh = Math.round(catering[1] * guests * loc[1] * season[1]);

  const photoCostLow = Math.round(photo[0] * season[0]);
  const photoCostHigh = Math.round(photo[1] * season[1]);

  const miscLow = Math.round(MISC_BASE[0] * loc[0] * season[0]);
  const miscHigh = Math.round(MISC_BASE[1] * loc[1] * season[1]);

  const totalCostLow = venueCostLow + cateringCostLow + photoCostLow + miscLow;
  const totalCostHigh = venueCostHigh + cateringCostHigh + photoCostHigh + miscHigh;

  const perGuestCostLow = Math.round(totalCostLow / guests);
  const perGuestCostHigh = Math.round(totalCostHigh / guests);

  const breakdown: WeddingCostResult['breakdown'] = [
    { label: 'Venue', valueLow: fmt(venueCostLow), valueHigh: fmt(venueCostHigh) },
    { label: 'Catering', valueLow: fmt(cateringCostLow), valueHigh: fmt(cateringCostHigh) },
    { label: 'Photography & Extras', valueLow: fmt(photoCostLow), valueHigh: fmt(photoCostHigh) },
    { label: 'Miscellaneous (Flowers, DJ, Decor)', valueLow: fmt(miscLow), valueHigh: fmt(miscHigh) },
    { label: 'Total Wedding Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
    { label: 'Per-Guest Cost', valueLow: fmt(perGuestCostLow), valueHigh: fmt(perGuestCostHigh) },
  ];

  return { totalCostLow, totalCostHigh, perGuestCostLow, perGuestCostHigh, venueCostLow, venueCostHigh, breakdown };
}
