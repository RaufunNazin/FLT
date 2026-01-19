/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from "react";
import { useFlightStore } from "../store/useFlightStore";
import type { SortOption } from "../types";
import { FILTERS, PARAMS, SORT_OPTIONS } from "../enums";

const isValidSort = (val: string | null): val is SortOption => {
  const validOptions: SortOption[] = [
    SORT_OPTIONS.BEST,
    SORT_OPTIONS.CHEAPEST,
    SORT_OPTIONS.FASTEST,
  ];
  return val !== null && validOptions.includes(val as SortOption);
};

export const useUrlSync = () => {
  const { searchFlights, rawFlights, filters, updateFilter, setSortOption } =
    useFlightStore();

  const isMounted = useRef(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);

    const searchData = {
      origin: p.get(PARAMS.ORIGIN),
      destination: p.get(PARAMS.DEST),
      departureDate: p.get(PARAMS.DATE),
    };

    if (
      searchData.origin &&
      searchData.destination &&
      searchData.departureDate &&
      rawFlights.length === 0
    ) {
      searchFlights({
        origin: searchData.origin,
        destination: searchData.destination,
        departureDate: searchData.departureDate,
      });
    }

    const stops = p.get(PARAMS.STOPS);
    if (stops) updateFilter(FILTERS.STOPS, stops.split(",").map(Number));

    const airlines = p.get(PARAMS.AIRLINES);
    if (airlines) updateFilter(FILTERS.AIRLINES, airlines.split(","));

    const maxPrice = p.get(PARAMS.MAX_PRICE);
    if (maxPrice) updateFilter(FILTERS.PRICE_RANGE, [0, parseFloat(maxPrice)]);

    const sort = p.get(PARAMS.SORT);
    if (isValidSort(sort)) {
      setSortOption(sort);
    }

    isMounted.current = true;
  }, []);

  useEffect(() => {
    if (!isMounted.current || rawFlights.length === 0) return;

    const url = new URL(window.location.href);

    const setOrDelete = (key: string, value: string, condition: boolean) => {
      if (condition) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    };

    setOrDelete(
      PARAMS.STOPS,
      filters.stops.join(","),
      filters.stops.length > 0,
    );
    setOrDelete(
      PARAMS.AIRLINES,
      filters.airlines.join(","),
      filters.airlines.length > 0,
    );
    setOrDelete(
      PARAMS.MAX_PRICE,
      filters.priceRange?.[1].toString() || "",
      !!filters.priceRange,
    );

    window.history.replaceState({}, "", url);
  }, [filters, rawFlights]);
};

export const updateUrlParams = (origin: string, dest: string, date: string) => {
  const url = new URL(window.location.href);

  url.searchParams.set(PARAMS.ORIGIN, origin);
  url.searchParams.set(PARAMS.DEST, dest);
  url.searchParams.set(PARAMS.DATE, date);

  [PARAMS.STOPS, PARAMS.AIRLINES, PARAMS.MAX_PRICE, PARAMS.SORT].forEach(
    (key) => url.searchParams.delete(key),
  );

  window.history.pushState({}, "", url);
};
