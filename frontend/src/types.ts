import type { ReactNode } from "react";

export type SortOption = "best" | "cheapest" | "fastest";

export interface Flight {
  id: string;
  airline: string;
  price: number;
  stops: number;
  durationMinutes: number;
  departureTime: string;
  arrivalTime: string;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
}

export interface SearchResponse {
  count: number;
  data: Flight[];
}

export interface FlightCardProps {
  flight: Flight;
  isCheapest?: boolean;
  isFastest?: boolean;
  onClick?: () => void;
}

export interface LocationResultProps {
  name: string;
  iataCode: string;
  type: string;
  address: string;
}

export interface AirportAutocompleteProps {
  label: string;
  value: string;
  onChange: (code: string) => void;
}

export interface CustomDatePickerProps {
  selected: string;
  onChange: (date: string) => void;
}

interface CustomSelectOption {
  label: string;
  value: string;
}

export interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  label?: string;
}

export interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FlightStore {
  rawFlights: Flight[];
  isLoading: boolean;
  error: string | null;
  filters: FilterState;
  sortOption: SortOption;
  recentSearches: SearchParams[];

  hasSearched: boolean;

  searchFlights: (params: SearchParams) => Promise<void>;
  updateFilter: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K],
  ) => void;
  resetFilters: () => void;
  setSortOption: (option: SortOption) => void;
  addRecentSearch: (params: SearchParams) => void;
}

export interface FilterState {
  priceRange: [number, number] | null;
  stops: number[];
  airlines: string[];
}
