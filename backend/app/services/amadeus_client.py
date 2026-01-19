import httpx
import time
import re
from fastapi import HTTPException
from app.core.config import get_settings
from app.models.flight import Flight

settings = get_settings()


class AmadeusClient:
    def __init__(self):
        self.client = httpx.AsyncClient(timeout=20.0)
        self.token = None
        self.token_expiry = 0

    async def _get_access_token(self):
        """
        Fetches or returns cached OAuth2 token.
        """
        if self.token and time.time() < self.token_expiry:
            return self.token

        try:
            response = await self.client.post(
                f"{settings.AMADEUS_BASE_URL}/v1/security/oauth2/token",
                data={
                    "grant_type": "client_credentials",
                    "client_id": settings.AMADEUS_CLIENT_ID,
                    "client_secret": settings.AMADEUS_CLIENT_SECRET,
                },
            )
            response.raise_for_status()
            data = response.json()

            self.token = data["access_token"]
            self.token_expiry = time.time() + data["expires_in"] - 10
            return self.token
        except httpx.HTTPError as e:
            print(f"Auth Failed: {e}")
            raise HTTPException(
                status_code=503, detail="Upstream authentication failed"
            )

    def _parse_duration(self, duration: str) -> int:
        """Parses PT2H30M -> 150 minutes"""
        match = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?", duration)
        if not match:
            return 0
        hours = int(match.group(1) or 0)
        minutes = int(match.group(2) or 0)
        return hours * 60 + minutes

    def _normalize_flight(self, offer: dict, dictionaries: dict) -> Flight:
        try:
            itinerary = offer["itineraries"][0]
            segments = itinerary["segments"]

            carrier_code = offer["validatingAirlineCodes"][0]
            airline_name = dictionaries.get("carriers", {}).get(
                carrier_code, carrier_code
            )

            return Flight(
                id=offer["id"],
                airline=airline_name,
                price=float(offer["price"]["total"]),
                currency=offer["price"]["currency"],
                stops=len(segments) - 1,
                durationMinutes=self._parse_duration(itinerary["duration"]),
                departureTime=segments[0]["departure"]["at"],
                arrivalTime=segments[-1]["arrival"]["at"],
            )
        except Exception as e:
            print(f"Normalization Error: {e}")
            return None

    async def search_flights(self, params: dict):
        token = await self._get_access_token()
        headers = {"Authorization": f"Bearer {token}"}

        api_params = {
            "originLocationCode": params["origin"],
            "destinationLocationCode": params["destination"],
            "departureDate": params["departureDate"],
            "adults": params["adults"],
            "currencyCode": params["currencyCode"],
            "max": 20,
        }

        if "returnDate" in params:
            api_params["returnDate"] = params["returnDate"]

        try:
            response = await self.client.get(
                f"{settings.AMADEUS_BASE_URL}/v2/shopping/flight-offers",
                headers=headers,
                params=api_params,
            )

            if response.status_code == 429:
                raise HTTPException(status_code=429, detail="Rate limit exceeded")

            response.raise_for_status()
            data = response.json()

            dictionaries = data.get("dictionaries", {})
            raw_offers = data.get("data", [])

            normalized = []
            for offer in raw_offers:
                flight = self._normalize_flight(offer, dictionaries)
                if flight:
                    normalized.append(flight)

            return normalized

        except httpx.HTTPStatusError as e:
            print(f"Amadeus API Error: {e.response.text}")
            raise HTTPException(status_code=400, detail="Flight search failed")

    async def search_locations(self, keyword: str):
        """
        Autocomplete for Cities and Airports using Amadeus Reference Data
        """
        token = await self._get_access_token()
        headers = {"Authorization": f"Bearer {token}"}

        params = {
            "subType": "CITY,AIRPORT",
            "keyword": keyword,
            "page[limit]": 10,
            "view": "LIGHT",
        }

        try:
            response = await self.client.get(
                f"{settings.AMADEUS_BASE_URL}/v1/reference-data/locations",
                headers=headers,
                params=params,
            )
            response.raise_for_status()
            data = response.json().get("data", [])

            results = []
            for item in data:
                results.append(
                    {
                        "name": item.get("name"),
                        "iataCode": item.get("iataCode"),
                        "type": item.get("subType"),
                        "address": item.get("address", {}).get("countryName", ""),
                    }
                )
            return results

        except httpx.HTTPError as e:
            print(f"Location Search Error: {e}")
            return []


amadeus_client = AmadeusClient()
