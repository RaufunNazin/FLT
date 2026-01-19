import { useState } from "react";
import { FilterSidebar } from "../../features/flights/components/FilterSidebar";
import { PriceGraph } from "../../features/flights/components/PriceGraph";
import { FlightResultsList } from "../../features/flights/components/FlightResultsList";
import { SearchForm } from "../../features/search/components/SearchForm";
import { MobileFilterDrawer } from "../../features/flights/components/MobileFilterDrawer";
import { useFlightStore } from "../../store/useFlightStore";
import { useUrlSync } from "../../hooks/useUrlSync";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const SearchLayout = () => {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const { rawFlights } = useFlightStore();

  useUrlSync();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <div className="flex-1 pb-8">
        <div className="bg-white z-30">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <SearchForm />
          </div>
        </div>

        <div className="container mx-auto p-4 mt-8 max-w-6xl">
          <div className="lg:hidden mb-4 flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-600">
              {rawFlights.length > 0
                ? `${rawFlights.length} flights found`
                : ""}
            </span>
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border rounded-full shadow-sm text-sm font-medium"
            >
              Filters
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24">
                {" "}
                <FilterSidebar />
              </div>
            </aside>

            <main className="lg:col-span-3">
              <PriceGraph />
              <FlightResultsList />
            </main>
          </div>
        </div>
      </div>

      <Footer />

      <MobileFilterDrawer
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
      />
    </div>
  );
};
