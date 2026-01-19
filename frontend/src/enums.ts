export const FILTERS = {
  PRICE_RANGE: "priceRange",
  STOPS: "stops",
  AIRLINES: "airlines",
} as const;

export const SORT_OPTIONS = {
  BEST: "best",
  CHEAPEST: "cheapest",
  FASTEST: "fastest",
} as const;

type SortValue = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];

export const flightSortLabel: Record<SortValue, string> = {
  [SORT_OPTIONS.BEST]: "Recommended",
  [SORT_OPTIONS.CHEAPEST]: "Cheapest",
  [SORT_OPTIONS.FASTEST]: "Fastest",
};

export const PARAMS = {
  ORIGIN: "origin",
  DEST: "dest",
  DATE: "date",
  STOPS: "stops",
  AIRLINES: "airlines",
  MAX_PRICE: "maxPrice",
  SORT: "sort",
} as const;

export const DEBOUNCE_DELAY_MS = 300;

export const RECENT_SEARCHES_KEY = "recentSearches";