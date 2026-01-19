import type { Flight, SearchParams, SearchResponse } from "../types";

const API_BASE = "/api/flights";

export async function fetchFlightsApi(params: SearchParams): Promise<Flight[]> {
  const query = new URLSearchParams({
    origin: params.origin,
    destination: params.destination,
    departureDate: params.departureDate,
  });

  const response = await fetch(`${API_BASE}/search?${query}`);

  if (!response.ok) {
    throw new Error("Failed to fetch flights. Please check your inputs.");
  }

  const result: SearchResponse = await response.json();
  return result.data;
}
