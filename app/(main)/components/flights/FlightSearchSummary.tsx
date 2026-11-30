
"use client";

import { useRouter } from "next/navigation";
import { MapPin, CalendarDays, Users, Pencil } from "lucide-react";
import type { FlightSearchInput } from "@/lib/flights/types";
import { formatDate } from "@/lib/flights/utils";

export default function FlightSearchSummary({
    search,
}: {
    search: FlightSearchInput;
}) {
    const router = useRouter();
    const segment = search.segments[0];

    const returnDate =
        segment.return || search.segments[1]?.departure;

    const passengers =
        search.adults + search.children + search.infants;

    return (
        <div className="relative z-10 mx-auto -mt-8 max-w-[1440px] px-3 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:p-4">
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-center">

                    <div className="min-w-0">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            From
                        </p>
                        <div className="flex items-center gap-2">
                            <MapPin size={15} className="shrink-0 text-blue-600" />
                            <span className="truncate text-xs font-semibold text-slate-800 sm:text-sm">
                                {segment.from}
                            </span>
                        </div>
                    </div>

                    <div className="min-w-0">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            To
                        </p>
                        <div className="flex items-center gap-2">
                            <MapPin size={15} className="shrink-0 text-blue-600" />
                            <span className="truncate text-xs font-semibold text-slate-800 sm:text-sm">
                                {segment.to}
                            </span>
                        </div>
                    </div>

                    <div>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            Departure
                        </p>
                        <div className="flex items-center gap-2">
                            <CalendarDays size={15} className="shrink-0 text-blue-600" />
                            <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                                {formatDate(segment.departure)}
                            </span>
                        </div>
                    </div>

                    <div>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            Return
                        </p>
                        <div className="flex items-center gap-2">
                            <CalendarDays size={15} className="shrink-0 text-blue-600" />
                            <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                                {returnDate ? formatDate(returnDate) : "One Way"}
                            </span>
                        </div>
                    </div>

                    <div className="col-span-2 flex items-center justify-between border-t border-slate-100 pt-3 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                                Travelers & Class
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                                <Users size={15} className="text-blue-600" />
                                <span className="text-xs font-semibold text-slate-800">
                                    {passengers} Travelers · {search.travelClass}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => router.push("/#flight-search")}
                            className="flex shrink-0 items-center gap-1.5 rounded-full border border-blue-200 px-3 py-2 text-[10px] font-semibold text-blue-600 transition hover:bg-blue-50"
                        >
                            <Pencil size={12} />
                            Modify Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
