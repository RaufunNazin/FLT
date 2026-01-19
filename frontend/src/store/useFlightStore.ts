import { create } from "zustand";
import { INITIAL_FILTERS } from "../utils/filterLogic";
import { fetchFlightsApi } from "../api/flights";
import type { FlightStore } from "../types";
import { RECENT_SEARCHES_KEY, SORT_OPTIONS } from "../enums";

export const useFlightStore = create<FlightStore>((set, get) => ({
  rawFlights: [],
  isLoading: false,
  error: null,
  filters: INITIAL_FILTERS,
  sortOption: SORT_OPTIONS.BEST,
  recentSearches: JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || "[]"),

  hasSearched: false,

  searchFlights: async (params) => {
    set({
      isLoading: true,
      error: null,
      rawFlights: [],
      filters: INITIAL_FILTERS,
      hasSearched: true,
    });

    get().addRecentSearch(params);

    try {
      const flights = await fetchFlightsApi(params);
      set({ rawFlights: flights, isLoading: false });
    } catch (err) {
      set({
        isLoading: false,
        error:
          err instanceof Error ? err.message : "An unexpected error occurred",
      });
    }
  },

  updateFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  resetFilters: () => set({ filters: INITIAL_FILTERS }),

  setSortOption: (option) => set({ sortOption: option }),

  addRecentSearch: (params) => {
    const current = get().recentSearches;
    const filtered = current.filter(
      (s) =>
        !(s.origin === params.origin && s.destination === params.destination),
    );
    const newHistory = [params, ...filtered].slice(0, 5);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(newHistory));
    set({ recentSearches: newHistory });
  },
}));
