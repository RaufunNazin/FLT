import type { FlightCardProps } from "../../../types";

export const FlightCard = ({
  flight,
  isCheapest,
  isFastest,
  onClick,
}: FlightCardProps) => {
  const formatTime = (isoString: string) =>
    new Date(isoString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <button
      onClick={onClick}
      className="w-full bg-white p-4 rounded-xl border border-neutral-100 shadow-sm hover:shadow-md hover:border-neutral-200 transition-all group relative overflow-hidden text-left"
    >
      <div className="absolute top-0 right-0 flex z-10">
        {isCheapest && (
          <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider">
            Cheapest
          </div>
        )}
        {isFastest && (
          <div
            className={`${
              isCheapest ? "" : "rounded-bl-lg"
            } bg-blue-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider`}
          >
            Fastest
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 sm:w-1/2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-100 rounded-lg flex items-center justify-center text-xs sm:text-sm font-black text-neutral-400 group-hover:bg-neutral-200 transition shrink-0">
            {flight.airline.slice(0, 2).toUpperCase()}
          </div>

          <div>
            <h3 className="font-bold text-neutral-800 text-base sm:text-lg leading-tight">
              {flight.airline}
            </h3>
            <div className="text-sm text-neutral-500 flex items-center gap-2 font-medium mt-1">
              <span>{formatTime(flight.departureTime)}</span>
              <span className="text-neutral-300 text-xs">——→</span>
              <span>{formatTime(flight.arrivalTime)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col items-center sm:justify-center justify-between sm:w-auto sm:mt-0 pl-14 sm:pl-0">
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-wide">
            {Math.floor(flight.durationMinutes / 60)}h{" "}
            {flight.durationMinutes % 60}m
          </p>

          <div
            className={`
            inline-block text-[10px] font-bold px-2 py-0.5 rounded-full sm:mt-1 border
            ${
              flight.stops === 0
                ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                : "bg-neutral-50 text-neutral-500 border-neutral-100"
            }
          `}
          >
            {flight.stops === 0
              ? "DIRECT"
              : `${flight.stops} STOP${flight.stops > 1 ? "S" : ""}`}
          </div>
        </div>

        <div className="absolute top-8 right-4 sm:static sm:w-auto sm:text-right">
          <div className="text-xl sm:text-2xl font-bold text-neutral-800">
            ${flight.price}
          </div>
        </div>
      </div>
    </button>
  );
};
