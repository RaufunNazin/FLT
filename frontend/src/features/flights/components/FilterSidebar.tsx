import { FILTERS } from "../../../enums";
import { useFlightStore } from "../../../store/useFlightStore";
import { useFilteredFlights } from "../hooks/useFilteredFlights";

export const FilterSidebar = () => {
  const { filters, updateFilter } = useFlightStore();
  const { globalStats } = useFilteredFlights();

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    updateFilter("priceRange", [globalStats.minPrice, val]);
  };

  return (
    <div className="bg-neutral-100/80 p-4 rounded-lg shadow-sm space-y-6">
      <h2 className="text-xs text-neutral-700 font-bold uppercase">FILTERS</h2>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs text-neutral-700 font-bold uppercase">
            Price
          </h3>
          <span className="text-xs font-semibold text-neutral-700 bg-neutral-200 px-2 py-0.5 rounded">
            Up to $
            {(filters.priceRange?.[1] ?? globalStats.maxPrice).toFixed(2)}
          </span>
        </div>

        <input
          type="range"
          min={globalStats.minPrice}
          max={globalStats.maxPrice}
          step={0.1}
          value={filters.priceRange?.[1] ?? globalStats.maxPrice}
          onChange={handlePriceChange}
          className="w-full h-1 accent-neutral-700 cursor-pointer"
        />

        <div className="flex justify-between text-[11px] text-gray-500">
          <span>${globalStats.minPrice.toFixed(2)}</span>
          <span>${globalStats.maxPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs text-neutral-700 font-bold uppercase">Stops</h3>
        <div className="flex gap-2 pl-2 justify-between">
          {[0, 1, 2].map((stop) => {
            const active = filters.stops.includes(stop);
            return (
              <button
                key={stop}
                onClick={() => {
                  const next = active
                    ? filters.stops.filter((s) => s !== stop)
                    : [...filters.stops, stop];
                  updateFilter(FILTERS.STOPS, next);
                }}
                className={`
                  px-3 py-1.5 rounded-md text-xs font-medium border transition
                  ${
                    active
                      ? "bg-neutral-800 text-white border-neutral-800"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-neutral-100"
                  }
                `}
              >
                {stop === 0 ? "Non-stop" : `${stop} stop${stop > 1 ? "s" : ""}`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs text-neutral-700 font-bold uppercase">
          Airlines
        </h3>
        <div className="max-h-64 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
          {globalStats.allAirlines.map((airline) => {
            const active = filters.airlines.includes(airline);
            const count = globalStats.airlineCounts[airline] || 0;

            return (
              <label
                key={airline}
                className={`
                  flex items-center justify-between pl-2 py-1.5 rounded cursor-pointer transition
                  ${active ? "bg-neutral-200" : "hover:bg-neutral-100"}
                `}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => {
                      const next = active
                        ? filters.airlines.filter((a) => a !== airline)
                        : [...filters.airlines, airline];
                      updateFilter(FILTERS.AIRLINES, next);
                    }}
                    className="accent-neutral-700 shrink-0"
                  />
                  <span className="text-sm text-gray-700 truncate">
                    {airline}
                  </span>
                </div>

                <span className="text-xs text-gray-500 py-0.5 rounded ml-2">
                  {count} {count === 1 ? "flight" : "flights"}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
