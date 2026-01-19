from pydantic import BaseModel, Field, field_validator
from datetime import date
from typing import Optional


class Flight(BaseModel):
    id: str
    airline: str
    price: float
    currency: str
    stops: int
    durationMinutes: int
    departureTime: str
    arrivalTime: str


class FlightSearchResponse(BaseModel):
    count: int
    data: list[Flight]


class FlightSearchQuery(BaseModel):
    origin: str = Field(
        ..., min_length=3, max_length=3, pattern="^[A-Z]{3}$", description="IATA Code"
    )
    destination: str = Field(
        ..., min_length=3, max_length=3, pattern="^[A-Z]{3}$", description="IATA Code"
    )
    departureDate: date
    returnDate: Optional[date] = None
    adults: int = Field(default=1, ge=1, le=9)
    currencyCode: str = Field(default="USD", min_length=3, max_length=3)

    @field_validator("destination")
    def origin_differs_from_dest(cls, v, values):
        if "origin" in values.data and v == values.data["origin"]:
            raise ValueError("Destination cannot be the same as Origin")
        return v
