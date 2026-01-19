import { useState, useEffect } from "react";
import { fetchLocationsApi } from "../../../api/locations";
import type { LocationResultProps } from "../../../types";
import { DEBOUNCE_DELAY_MS } from "../../../enums";

export const useLocationSearch = (initialValue: string) => {
  const [query, setQuery] = useState(initialValue);
  const [results, setResults] = useState<LocationResultProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (query.length < 2 || query === initialValue) return;

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await fetchLocationsApi(query);
        setResults(data);
      } catch (error) {
        console.error(error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, DEBOUNCE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [query, initialValue]);

  return { query, setQuery, results, setResults, isLoading };
};
