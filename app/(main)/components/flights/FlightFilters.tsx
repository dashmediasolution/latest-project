
"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";
import type {
    FlightOffer,
    FlightFiltersState,
} from "@/lib/flights/types";
import { getOperatingAirline, getOfferPrice } from "@/lib/flights/utils";

interface Props {
    offers: FlightOffer[];
    filters: FlightFiltersState;
    onChange: (filters: FlightFiltersState) => void;
    onReset: () => void;
}

export default function FlightFilters({
    offers,
    filters,
    onChange,
    onReset,
}: Props) {
    const airlines = Array.from(
        new Set(offers.map(getOperatingAirline))
    ).sort();

    const prices = offers.map(getOfferPrice);

    const min = prices.length ? Math.floor(Math.min(...prices)) : 0;
    const max = prices.length ? Math.ceil(Math.max(...prices)) : 10000;

    const update = (key: keyof FlightFiltersState, value: unknown) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    const toggleAirline = (airline: string) => {
        const selected = filters.airlines.includes(airline);

        update(
            "airlines",
            selected
                ? filters.airlines.filter((item) => item !== airline)
                : [...filters.airlines, airline]
        );
    };

    const checkboxClass =
        "h-3.5 w-3.5 rounded border-slate-300 accent-[#0878ff]";

    return (
        <aside className="overflow-hidden w-full rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={18} />
                    <h3 className="text-xs font-bold text-slate-800">
                        Flight Filters
                    </h3>
                </div>

                <button
                    type="button"
                    onClick={onReset}
                    className="flex items-center gap-1 text-[10px] font-semibold text-blue-600 hover:text-blue-800"
                >
                    <RotateCcw size={11} />
                    Reset All
                </button>
            </div>

            {/* Stops */}
            <div className="border-b border-slate-100 p-3">
                <h4 className="mb-3 text-[11px] font-bold text-slate-800">
                    Stop
                </h4>

                {[
                    { value: "0", label: "Non-Stop" },
                    { value: "1", label: "1 Stop" },
                    { value: "2+", label: "2+ Stops" },
                ].map((item) => (
                    <label
                        key={item.value}
                        className="mb-2 flex cursor-pointer items-center gap-2 text-[10px] text-slate-600 last:mb-0"
                    >
                        <input
                            type="checkbox"
                            checked={filters.stops === item.value}
                            onChange={() =>
                                update(
                                    "stops",
                                    filters.stops === item.value
                                        ? "all"
                                        : item.value
                                )
                            }
                            className={checkboxClass}
                        />
                        {item.label}
                    </label>
                ))}
            </div>

            {/* Price Range */}
            <div className="border-b border-slate-100 p-3">
                <h4 className="mb-3 text-[11px] font-bold text-slate-800">
                    Price Range
                </h4>

                <input
                    type="range"
                    min={min}
                    max={max || 10000}
                    step={1}
                    value={Math.min(filters.maxPrice || max, max || 10000)}
                    onChange={(e) =>
                        update("maxPrice", Number(e.target.value))
                    }
                    className="w-full cursor-pointer accent-[#0878ff]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-slate-500">
                    <span>{min.toLocaleString()}</span>
                    <span>
                        {(filters.maxPrice || max).toLocaleString()}
                    </span>
                </div>
            </div>

            {/* Airlines */}
            <div className="border-b border-slate-100 p-3">
                <h4 className="mb-3 text-[11px] font-bold text-slate-800">
                    Airlines
                </h4>

                {airlines.length === 0 && (
                    <p className="text-[10px] text-slate-400">
                        No airline data available
                    </p>
                )}

                {airlines.map((airline) => (
                    <label
                        key={airline}
                        className="mb-2 flex cursor-pointer items-center gap-2 text-[10px] text-slate-600 last:mb-0"
                    >
                        <input
                            type="checkbox"
                            checked={filters.airlines.includes(airline)}
                            onChange={() => toggleAirline(airline)}
                            className={checkboxClass}
                        />

                        <span className="truncate">{airline}</span>
                    </label>
                ))}
            </div>

            {/* Departure */}
            <div className="border-b border-slate-100 p-3">
                <h4 className="mb-2 text-[11px] font-bold text-slate-800">
                    Departure Time
                </h4>

                <select
                    value={filters.departureTime}
                    onChange={(e) =>
                        update("departureTime", e.target.value)
                    }
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[10px] outline-none focus:border-blue-400"
                >
                    <option value="all">Any Time</option>
                    <option value="morning">Morning (5 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="evening">Evening (5 PM - 9 PM)</option>
                    <option value="night">Night (9 PM - 5 AM)</option>
                </select>
            </div>

            {/* Arrival */}
            <div className="p-3">
                <h4 className="mb-2 text-[11px] font-bold text-slate-800">
                    Arrival Time
                </h4>

                <select
                    value={filters.arrivalTime}
                    onChange={(e) =>
                        update("arrivalTime", e.target.value)
                    }
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[10px] outline-none focus:border-blue-400"
                >
                    <option value="all">Any Time</option>
                    <option value="morning">Morning (5 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="evening">Evening (5 PM - 9 PM)</option>
                    <option value="night">Night (9 PM - 5 AM)</option>
                </select>
            </div>
        </aside>
    );
}
