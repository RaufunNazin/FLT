import { useMemo, useState } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
} from "recharts";
import { useFilteredFlights } from "../hooks/useFilteredFlights";
import { CloseIcon, GraphIcon } from "../../../components/ui/Icons";

export const PriceGraph = () => {
  const { filteredFlights } = useFilteredFlights();
  const [isOpen, setIsOpen] = useState(false);

  const graphData = useMemo(() => {
    return filteredFlights.map((flight) => {
      const date = new Date(flight.departureTime);
      const timeValue = date.getHours() + date.getMinutes() / 60;
      return {
        x: timeValue,
        y: flight.price,
        airline: flight.airline,
        timeLabel: date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        id: flight.id,
      };
    });
  }, [filteredFlights]);

  if (filteredFlights.length === 0) return null;

  return (
    <div className="bg-white rounded-xl overflow-hidden mb-6 shadow-sm border border-neutral-100">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-neutral-50 hover:bg-neutral-100 transition-colors text-left group"
      >
        <div className="flex items-center gap-2">
          <div className="rounded-md text-neutral-500 group-hover:text-neutral-700 transition">
            <GraphIcon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider">
            Price Insights
          </span>
        </div>

        <div
          className={`text-neutral-400 transition-transform duration-300 ease-in-out ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <CloseIcon className="w-5 h-5" />
        </div>
      </button>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-4 h-72 w-full">
          <ResponsiveContainer>
            <ScatterChart margin={{ top: 10, right: 30, bottom: 20, left: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e5e5e5"
              />
              <XAxis
                dataKey="x"
                type="number"
                domain={[0, 24]}
                tickCount={7}
                tickFormatter={(t) => `${t}:00`}
                stroke="#a3a3a3"
                tick={{ fontSize: 12 }}
              >
                <Label
                  value="Departure Time"
                  position="insideBottom"
                  offset={-5}
                  style={{ fontSize: 12, fill: "#a3a3a3" }}
                />
              </XAxis>
              <YAxis
                dataKey="y"
                type="number"
                unit="$"
                stroke="#a3a3a3"
                tick={{ fontSize: 12 }}
                width={45}
              />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border border-neutral-200 shadow-xl rounded-lg text-sm z-50">
                        <p className="font-bold text-neutral-800 mb-1">
                          {data.airline}
                        </p>
                        <div className="space-y-0.5 text-neutral-500 text-xs">
                          <p>
                            Depart:{" "}
                            <span className="font-mono text-neutral-700">
                              {data.timeLabel}
                            </span>
                          </p>
                          <p>
                            Price:{" "}
                            <span className="font-mono text-neutral-700 font-bold">
                              ${data.y}
                            </span>
                          </p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter
                name="Flights"
                data={graphData}
                fill="#404040"
                animationDuration={500}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
