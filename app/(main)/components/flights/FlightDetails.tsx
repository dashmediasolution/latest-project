
"use client";

import { Clock, Plane, MapPin } from "lucide-react";
import type { FlightSlice } from "@/lib/flights/types";
import { formatTime, getDuration } from "@/lib/flights/utils";

export default function FlightDetails({
    slice,
}: {
    slice: FlightSlice;
}) {
    return (
        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-3 sm:p-4">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold text-slate-800">
                    Flight itinerary
                </p>
                <span className="text-[10px] font-medium text-slate-500">
                    {getDuration(slice.duration)}
                </span>
            </div>

            <div className="space-y-4">
                {slice.segments.map((segment, index) => (
                    <div key={segment.id || index}>
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                            <div>
                                <p className="text-lg font-bold text-slate-900">
                                    {formatTime(segment.departing_at)}
                                </p>
                                <p className="text-xs font-semibold text-slate-700">
                                    {segment.origin.iata_code}
                                </p>
                                <p className="mt-1 text-[10px] text-slate-500">
                                    {segment.origin.name}
                                </p>
                            </div>

                            <div className="flex flex-col items-center gap-1">
                                <Clock size={13} className="text-blue-600" />
                                <div className="h-px w-12 bg-blue-300 sm:w-20" />
                                <span className="text-[9px] text-slate-500">
                                    {getDuration(segment.duration)}
                                </span>
                            </div>

                            <div className="text-right">
                                <p className="text-lg font-bold text-slate-900">
                                    {formatTime(segment.arriving_at)}
                                </p>
                                <p className="text-xs font-semibold text-slate-700">
                                    {segment.destination.iata_code}
                                </p>
                                <p className="mt-1 text-[10px] text-slate-500">
                                    {segment.destination.name}
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-blue-100 pt-3 text-[10px] text-slate-600">
                            <Plane size={12} className="text-blue-600" />
                            <span>
                                {segment.operating_carrier.name}
                            </span>
                            <span>·</span>
                            <span>
                                {segment.operating_carrier.iata_code}{" "}
                                {segment.operating_carrier_flight_number}
                            </span>

                            {segment.aircraft?.name && (
                                <>
                                    <span>·</span>
                                    <span>{segment.aircraft.name}</span>
                                </>
                            )}
                        </div>

                        {index < slice.segments.length - 1 && (
                            <div className="my-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
                                <MapPin size={13} className="text-amber-600" />
                                <span className="text-[10px] font-semibold text-amber-800">
                                    Connecting flight at {segment.destination.iata_code}
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
