from fastapi import APIRouter, Depends
from app.models.flight import FlightSearchQuery, FlightSearchResponse

from app.services.amadeus_client import amadeus_client

router = APIRouter()


@router.get("/search", response_model=FlightSearchResponse)
async def search_flights(query: FlightSearchQuery = Depends()):
    search_params = {
        "origin": query.origin,
        "destination": query.destination,
        "departureDate": query.departureDate.isoformat(),
        "adults": query.adults,
        "currencyCode": query.currencyCode,
    }

    if query.returnDate:
        search_params["returnDate"] = query.returnDate.isoformat()

    results = await amadeus_client.search_flights(search_params)

    return {"count": len(results), "data": results}


@router.get("/locations")
async def search_locations(keyword: str):
    return await amadeus_client.search_locations(keyword)
