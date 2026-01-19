import { useState } from "react";
import { useFlightStore } from "../../../store/useFlightStore";
import { updateUrlParams } from "../../../hooks/useUrlSync";
import { CustomDatePicker } from "../../../components/ui/CustomDatePicker";
import { AirportAutocomplete } from "./AirportAutocomplete";

export const SearchForm = () => {
  const { searchFlights, recentSearches } = useFlightStore();

  const [formData, setFormData] = useState({
    origin: "NYC",
    destination: "LON",
    departureDate: new Date().toISOString().split("T")[0],
  });

  const handleSearch = (origin: string, dest: string, date: string) => {
    updateUrlParams(origin, dest, date);
    searchFlights({ origin, destination: dest, departureDate: date });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(formData.origin, formData.destination, formData.departureDate);
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-4 bg-neutral-100/80 p-4 rounded-xl backdrop-blur-md shadow-sm border border-white/50"
      >
        <div className="flex gap-2 flex-1">
          <div className="flex-1">
            <AirportAutocomplete
              label="Origin"
              value={formData.origin}
              onChange={(code) =>
                setFormData((prev) => ({ ...prev, origin: code }))
              }
            />
          </div>
          <div className="flex-1">
            <AirportAutocomplete
              label="Destination"
              value={formData.destination}
              onChange={(code) =>
                setFormData((prev) => ({ ...prev, destination: code }))
              }
            />
          </div>
        </div>

        <div className="md:w-48">
          <CustomDatePicker
            selected={formData.departureDate}
            onChange={(date) =>
              setFormData({ ...formData, departureDate: date })
            }
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-neutral-800 text-white font-bold rounded-lg hover:bg-neutral-900 transition shadow-lg active:scale-95 text-sm tracking-wide"
          >
            SEARCH
          </button>
        </div>
      </form>

      {recentSearches.length > 0 && (
        <div className="mt-3 flex gap-2 flex-wrap px-1">
          <span className="text-xs text-neutral-400 font-medium py-1">
            Recent Searches:
          </span>
          {recentSearches.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setFormData({
                  origin: s.origin,
                  destination: s.destination,
                  departureDate: s.departureDate,
                });
                handleSearch(s.origin, s.destination, s.departureDate);
              }}
              className="text-xs bg-white/50 hover:bg-white text-neutral-600 px-3 py-1 rounded-full border border-neutral-200 transition font-medium"
            >
              {s.origin} → {s.destination}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
