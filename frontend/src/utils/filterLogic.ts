import type { FilterState, Flight } from "../types";

export const INITIAL_FILTERS: FilterState = {
  priceRange: null,
  stops: [],
  airlines: [],
};

export const matchesFilters = (
  flight: Flight,
  filters: FilterState,
): boolean => {
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    if (flight.price < min || flight.price > max) return false;
  }

  if (filters.stops.length > 0) {
    if (!filters.stops.includes(flight.stops)) return false;
  }

  if (filters.airlines.length > 0) {
    if (!filters.airlines.includes(flight.airline)) return false;
  }

  return true;
};

export const applyFilters = (
  flights: Flight[],
  filters: FilterState,
): Flight[] => {
  const hasFilters =
    filters.priceRange ||
    filters.stops.length > 0 ||
    filters.airlines.length > 0;
  if (!hasFilters) return flights;

  return flights.filter((f) => matchesFilters(f, filters));
};
