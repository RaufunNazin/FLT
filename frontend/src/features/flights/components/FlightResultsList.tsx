import { useFlightStore } from "../../../store/useFlightStore";
import { useFilteredFlights } from "../hooks/useFilteredFlights";
import { FlightCard } from "./FlightCard";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../../components/ui/States";
import { flightSortLabel, SORT_OPTIONS } from "../../../enums";
import type { SortOption } from "../../../types";
import { PlaneIcon, SearchIcon } from "../../../components/ui/Icons";

export const FlightResultsList = () => {
  const {
    isLoading,
    error,
    resetFilters,
    sortOption,
    setSortOption,
    hasSearched,
  } = useFlightStore();
  const { filteredFlights, viewStats } = useFilteredFlights();

  const options = Object.values(SORT_OPTIONS).map((value) => ({
    value,
    label: flightSortLabel[value],
  }));

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  if (filteredFlights.length === 0) {
    if (!hasSearched) {
      return (
        <EmptyState
          icon={<PlaneIcon />}
          title="Ready to take off?"
          description="Enter your origin, destination, and dates above to find the best flights."
        />
      );
    }
    return (
      <EmptyState
        icon={<SearchIcon />}
        title="No flights found"
        description="We couldn't find any flights matching your criteria. Try different filters."
        action={
          <button
            onClick={resetFilters}
            className="px-6 py-2 bg-neutral-800 text-white text-sm font-bold rounded-lg hover:bg-neutral-900 transition"
          >
            Clear All Filters
          </button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
        <span className="text-sm text-neutral-500 font-medium">
          {filteredFlights.length} results
        </span>
        <CustomSelect
          label="Sort By"
          value={sortOption}
          onChange={(val) => setSortOption(val as SortOption)}
          options={options}
        />
      </div>

      {filteredFlights.map((flight) => (
        <FlightCard
          key={flight.id}
          flight={flight}
          isCheapest={flight.price === viewStats.minPrice}
          isFastest={flight.durationMinutes === viewStats.minDuration}
        />
      ))}
    </div>
  );
};
