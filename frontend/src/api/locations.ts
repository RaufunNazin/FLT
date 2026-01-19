import type { LocationResultProps } from "../types";

export async function fetchLocationsApi(
  keyword: string,
): Promise<LocationResultProps[]> {
  const response = await fetch(`/api/flights/locations?keyword=${keyword}`);

  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }

  return response.json();
}
