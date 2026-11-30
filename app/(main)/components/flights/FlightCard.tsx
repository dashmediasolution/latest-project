
"use client";

import { useState } from "react";
import {
    Plane,
    Clock,
    ArrowRight,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
} from "lucide-react";

import type { FlightOffer } from "@/lib/flights/types";
import {
    formatPrice,
    formatTime,
    getDuration,
    getStops,
    getOperatingAirline,
    getAirlineCode,
} from "@/lib/flights/utils";

import FlightDetails from "./FlightDetails";

interface Props {
    offer: FlightOffer;
    onSelect: (offer: FlightOffer) => void;
    bestDeal?: boolean;
    passengerCount: number;
}

export default function FlightCard({
    offer,
    onSelect,
    bestDeal,
    passengerCount,
}: Props) {
    const [expanded, setExpanded] = useState(false);

    const airline = getOperatingAirline(offer);
    const airlineCode = getAirlineCode(offer);
    const outbound = offer.slices[0];
    const firstSegment = outbound?.segments[0];
    const lastSegment =
        outbound?.segments[outbound.segments.length - 1];

    const totalPrice = formatPrice(
        offer.total_amount,
        offer.total_currency
    );

    return (
        <article className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-blue-200 hover:shadow-[0_8px_25px_rgba(15,23,42,0.07)] sm:p-4">

            {bestDeal && (
                <div className="absolute -top-2.5 left-3 flex items-center gap-1 rounded-full bg-[#0878ff] px-2.5 py-1 text-[9px] font-bold text-white shadow-sm">
                    <CheckCircle2 size={11} />
                    Best Deal
                </div>
            )}

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

                {/* Airline */}
                <div className="flex items-center gap-3 lg:w-[120px] lg:shrink-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                        {airlineCode}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-blue-800">
                            {airline}
                        </p>
                        <p className="text-[10px] text-slate-400">
                            {airlineCode}
                        </p>
                    </div>
                </div>

                {/* Flight route */}
                <div className="grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:border-l lg:border-r lg:border-slate-200 lg:px-5">

                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-slate-400">
                            {firstSegment?.origin.iata_code}
                        </p>

                        <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                            {firstSegment
                                ? formatTime(firstSegment.departing_at)
                                : "--"}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-slate-500">
                            {firstSegment?.origin.city_name ||
                                firstSegment?.origin.name}
                        </p>
                    </div>

                    <div className="flex min-w-[75px] flex-col items-center gap-1">
                        <span className="whitespace-nowrap text-[10px] font-medium text-slate-500">
                            {getDuration(outbound?.duration)}
                        </span>

                        <div className="flex w-full items-center">
                            <div className="h-px flex-1 bg-slate-300" />
                            <Plane size={14} className="mx-1 rotate-90 text-[#0878ff]" />
                            <div className="h-px flex-1 bg-slate-300" />
                        </div>

                        <span className="whitespace-nowrap text-[10px] text-slate-500">
                            {outbound ? getStops(outbound) : "--"}
                        </span>
                    </div>

                    <div className="min-w-0 text-right">
                        <p className="text-[10px] font-semibold text-slate-400">
                            {lastSegment?.destination.iata_code}
                        </p>

                        <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                            {lastSegment
                                ? formatTime(lastSegment.arriving_at)
                                : "--"}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-slate-500">
                            {lastSegment?.destination.city_name ||
                                lastSegment?.destination.name}
                        </p>
                    </div>
                </div>

                {/* Price and selection */}
                <div className="flex items-center justify-between gap-3 lg:w-[220px] lg:shrink-0 lg:justify-between">
                    <div className="min-w-0">
                        <p className="text-lg font-extrabold text-[#0878ff] sm:text-xl">
                            {totalPrice}
                        </p>
                        <p className="text-[9px] text-slate-500">
                            Total for {passengerCount}{" "}
                            {passengerCount === 1 ? "traveler" : "travelers"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelect(offer)}
                        className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#0878ff] px-3 text-xs font-bold text-white transition hover:bg-blue-700 sm:px-4"
                    >
                        Select Flight
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>

            {/* Return slice summary */}
            {offer.slices.length > 1 && (
                <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500">
                    <Plane size={12} className="rotate-180 text-blue-600" />
                    <span className="font-semibold text-slate-700">
                        Return:
                    </span>
                    {offer.slices[1].origin.iata_code}
                    <ArrowRight size={11} />
                    {offer.slices[1].destination.iata_code}
                    <span>·</span>
                    {getDuration(offer.slices[1].duration)}
                    <span>·</span>
                    {getStops(offer.slices[1])}
                </div>
            )}

            {/* Details */}
            <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[10px] font-semibold text-blue-600 transition hover:text-blue-800"
            >
                {expanded ? "Hide Flight Details" : "View Flight Details"}

                {expanded ? (
                    <ChevronUp size={13} />
                ) : (
                    <ChevronDown size={13} />
                )}
            </button>

            {expanded && (
                <div className="space-y-3">
                    {offer.slices.map((slice, index) => (
                        <div key={slice.id || index}>
                            {offer.slices.length > 1 && (
                                <p className="mt-3 text-xs font-bold text-slate-800">
                                    {index === 0 ? "Outbound Flight" : "Return Flight"}
                                </p>
                            )}

                            <FlightDetails slice={slice} />
                        </div>
                    ))}
                </div>
            )}
        </article>
    );
}
