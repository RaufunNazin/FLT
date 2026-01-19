import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../styles/datepicker.css";
import { CalendarIcon } from "./Icons";
import type { CustomDatePickerProps } from "../../types";

export const CustomDatePicker = ({
  selected,
  onChange,
}: CustomDatePickerProps) => {
  const dateValue = selected
    ? new Date(selected + "T12:00:00")
    : new Date();

  const handleChange = (d: Date | null) => {
    if (d) {
      onChange(d.toISOString().split("T")[0]);
    }
  };

  return (
    <div className="w-full relative z-20">
      <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block pl-1">
        Departure
      </label>

      <div className="relative">
        <DatePicker
          selected={dateValue}
          onChange={handleChange}
          dateFormat="MMM dd, yyyy"
          minDate={new Date()}
          portalId="datepicker-portal"
          popperPlacement="bottom-start"
          className="w-full p-3 bg-white border-none rounded-lg focus:ring-2 ring-neutral-300 outline-none text-neutral-800 font-bold tracking-wide cursor-pointer shadow-sm font-mono text-sm"
        />

        <div className="absolute right-3 top-3.5 pointer-events-none text-neutral-400">
          <CalendarIcon />
        </div>
      </div>
    </div>
  );
};
