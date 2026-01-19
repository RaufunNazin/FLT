import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useLocationSearch } from "../hooks/useLocationSearch";
import { useDropdownPosition } from "../../../hooks/useDropdownPosition";
import { useClickOutside } from "../../../hooks/useClickOutside";
import type { AirportAutocompleteProps } from "../../../types";
import { LoadingIcon } from "../../../components/ui/Icons";

export const AirportAutocomplete = ({
  label,
  value,
  onChange,
}: AirportAutocompleteProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { query, setQuery, results, isLoading } = useLocationSearch(value);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const coords = useDropdownPosition(wrapperRef, isOpen);

  useClickOutside(
    wrapperRef,
    () => {
      setIsOpen(false);
      if (!value) setQuery("");
      else if (query !== value) setQuery(value);
    },
    dropdownRef,
  );

  const handleSelect = (code: string) => {
    onChange(code);
    setQuery(code);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value.toUpperCase());
    setIsOpen(true);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block pl-1">
        {label}
      </label>

      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder="City or Airport"
          className="w-full p-3 bg-white border-none rounded-lg focus:ring-2 ring-neutral-300 outline-none font-mono text-neutral-800 font-bold tracking-wide shadow-sm"
        />
        {isLoading && (
          <div className="absolute right-3 top-3.5 text-neutral-400 animate-spin">
            <LoadingIcon />
          </div>
        )}
      </div>

      {isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "absolute",
              top: coords.top,
              left: coords.left,
              width: coords.width,
            }}
            className="bg-white rounded-lg shadow-2xl border border-neutral-100 z-9999 max-h-64 overflow-y-auto"
          >
            {results.length > 0
              ? results.map((item) => (
                  <div
                    key={`${item.iataCode}-${item.type}`}
                    onClick={() => handleSelect(item.iataCode)}
                    className="px-4 py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-50 last:border-0 flex justify-between items-center group"
                  >
                    <div>
                      <span className="font-bold text-neutral-700 text-sm block">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">
                        {item.address} • {item.type}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold bg-neutral-100 text-neutral-500 px-2 py-1 rounded group-hover:bg-neutral-200 group-hover:text-neutral-800 transition">
                      {item.iataCode}
                    </span>
                  </div>
                ))
              : !isLoading &&
                query.length > 2 && (
                  <div className="p-3 text-center text-xs text-neutral-400 font-bold">
                    NO RESULTS FOUND
                  </div>
                )}
          </div>,
          document.body,
        )}
    </div>
  );
};
