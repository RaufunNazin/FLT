import { useMemo } from "react";
import { useFlightStore } from "../../../store/useFlightStore";
import { applyFilters } from "../../../utils/filterLogic";
import { SORT_OPTIONS } from "../../../enums";

export const useFilteredFlights = () => {
  const rawFlights = useFlightStore((s) => s.rawFlights);
  const filters = useFlightStore((s) => s.filters);
  const sortOption = useFlightStore((s) => s.sortOption);

  const filteredFlights = useMemo(() => {
    const result = applyFilters(rawFlights, filters);

    return result.sort((a, b) => {
      if (sortOption === SORT_OPTIONS.CHEAPEST) {
        return a.price - b.price;
      }
      if (sortOption === SORT_OPTIONS.FASTEST) {
        return a.durationMinutes - b.durationMinutes;
      }
      const scoreA = a.price * 0.7 + a.durationMinutes * 0.3;
      const scoreB = b.price * 0.7 + b.durationMinutes * 0.3;
      return scoreA - scoreB;
    });
  }, [rawFlights, filters, sortOption]);

  const globalStats = useMemo(() => {
    if (rawFlights.length === 0) {
      return {
        minPrice: 0,
        maxPrice: 1000,
        allAirlines: [] as string[],
        airlineCounts: {} as Record<string, number>,
      };
    }

    const prices = rawFlights.map((f) => f.price);
    const uniqueAirlines = Array.from(
      new Set(rawFlights.map((f) => f.airline)),
    ).sort();
    const counts: Record<string, number> = {};
    rawFlights.forEach((f) => {
      counts[f.airline] = (counts[f.airline] || 0) + 1;
    });

    return {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      allAirlines: uniqueAirlines,
      airlineCounts: counts,
    };
  }, [rawFlights]);

  const viewStats = useMemo(() => {
    if (!filteredFlights.length) return { minPrice: 0, minDuration: 0 };

    return {
      minPrice: Math.min(...filteredFlights.map((f) => f.price)),
      minDuration: Math.min(...filteredFlights.map((f) => f.durationMinutes)),
    };
  }, [filteredFlights]);

  return { filteredFlights, globalStats, viewStats };
};
