
"use client";

import { ArrowDownUp } from "lucide-react";
import type { FlightSort } from "@/lib/flights/types";

interface Props {
    sort: FlightSort;
    onChange: (value: FlightSort) => void;
    resultCount: number;
}

export default function FlightSortBar({
    sort,
    onChange,
    resultCount,
}: Props) {
    return (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-slate-500 sm:text-xs">
                Showing{" "}
                <strong className="text-slate-800">{resultCount}</strong>{" "}
                flights
            </p>

            <div className="flex items-center gap-2">
                <ArrowDownUp size={13} className="text-slate-500" />

                <span className="text-[10px] text-slate-600">
                    Sort by:
                </span>

                <select
                    value={sort}
                    onChange={(e) =>
                        onChange(e.target.value as FlightSort)
                    }
                    className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-medium text-slate-700 outline-none focus:border-blue-400"
                >
                    <option value="price-low">Lowest Price</option>
                    <option value="price-high">Highest Price</option>
                    <option value="duration-short">Shortest Duration</option>
                    <option value="duration-long">Longest Duration</option>
                </select>
            </div>
        </div>
    );
}
