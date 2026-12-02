
"use client";

import {
    Suspense,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    SlidersHorizontal,
    Plane,
    Clock3,
    ArrowRight,
    ArrowLeftRight,
    Luggage,
    ChevronDown,
    RotateCcw,
    AlertCircle,
    Search,
} from "lucide-react";

import FlightResultsHeader from "../flights/FlightResultsHeader";

type TripType = "oneway" | "roundtrip";

type FlightSegment = {
    marketing_carrier_code?: string;
    flight_number?: string;
    operating_carrier_name?: string;
    departure_airport?: string;
    departure_time_local?: string;
    departure_timezone?: string;
    departure_time_utc?: string;
    arrival_airport?: string;
    arrival_time_local?: string;
    arrival_timezone?: string;
    arrival_time_utc?: string;
    duration_minutes?: number;
    aircraft?: string;
    [key: string]: unknown;
};

type FlightDirection = {
    carrier?: string;
    duration_minutes?: number;
    segments: FlightSegment[];
};

type IgnavItinerary = {
    ignav_id: string;
    price: {
        amount: number | string;
        currency: string;
        status?: string;
    };
    outbound: FlightDirection;
    inbound?: FlightDirection;
    cabin_class?: string;
    has_mixed_carriers?: boolean;
    bags?: {
        checked?: number;
        cabin?: number;
        [key: string]: unknown;
    };
};

type IgnavSearchResponse = {
    success?: boolean;
    origin?: string;
    destination?: string;
    departure_date?: string;
    itineraries?: IgnavItinerary[];
    observedAt?: string | null;
    observed_at?: string | null;
    currency?: string | null;
    error?: string;
};

type SearchInput = {
    tripType: TripType;
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults: number;
    children: number;
    infants: number;
    cabinClass: string;
    direct: boolean;
    market: string;
};

type Filters = {
    stops: "all" | "0" | "1" | "2+";
    minPrice: number;
    maxPrice: number;
    airlines: string[];
    departureTime: string;
    arrivalTime: string;
};

type SortType =
    | "price-low"
    | "price-high"
    | "duration-short"
    | "duration-long";

const initialFilters: Filters = {
    stops: "all",
    minPrice: 0,
    maxPrice: 0,
    airlines: [],
    departureTime: "all",
    arrivalTime: "all",
};

const PAGE_SIZE = 10;
const DISPLAY_CURRENCY = "USD";

/* -------------------------------------------------------------------------- */
/* SEARCH INPUT                                                               */
/* -------------------------------------------------------------------------- */

function getSearchInput(query: string): SearchInput | null {
    try {
        const params = new URLSearchParams(query);
        const segments = JSON.parse(params.get("segments") || "[]");

        if (!Array.isArray(segments) || !segments[0]) {
            return null;
        }

        const segment = segments[0];

        if (!segment.from || !segment.to || !segment.departure) {
            return null;
        }

        const tripType: TripType =
            params.get("tripType") === "roundtrip"
                ? "roundtrip"
                : "oneway";

        const returnDate = segment.return || undefined;

        if (tripType === "roundtrip" && !returnDate) {
            return null;
        }

        const adults = Number(params.get("adults") || 1);
        const children = Number(params.get("children") || 0);
        const infants = Number(params.get("infants") || 0);

        if (
            !Number.isInteger(adults) ||
            !Number.isInteger(children) ||
            !Number.isInteger(infants) ||
            adults < 1 ||
            children < 0 ||
            infants < 0 ||
            adults + children + infants > 9 ||
            infants > adults
        ) {
            return null;
        }

        return {
            tripType,
            origin: String(segment.from).toUpperCase(),
            destination: String(segment.to).toUpperCase(),
            departureDate: segment.departure,
            returnDate,
            adults,
            children,
            infants,
            cabinClass: (
                params.get("travelClass") || "economy"
            ).toLowerCase().replaceAll(" ", "_"),
            direct: params.get("direct") === "true",
            market: params.get("market") || "IN",
        };
    } catch {
        return null;
    }
}

/* -------------------------------------------------------------------------- */
/* PRICE AND DATE HELPERS                                                     */
/* -------------------------------------------------------------------------- */

function getPrice(offer: IgnavItinerary) {
    return Number(offer.price?.amount || 0);
}

function getCurrency(_offer?: IgnavItinerary): string {
    return DISPLAY_CURRENCY;
}

function formatPrice(amount: number, currency: string): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}

function formatTime(value?: string) {
    if (!value) return "--:--";

    const match = value.match(/(?:T|\s)(\d{2}):(\d{2})/);

    if (!match) return value;

    const hours = Number(match[1]);
    const minutes = match[2];

    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;

    return `${formattedHours}:${minutes} ${period}`;
}

function formatDate(value?: string) {
    if (!value) return "";

    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (!match) return value;

    const [, year, month, day] = match;

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function formatDuration(minutes = 0) {
    const safeMinutes = Math.max(0, Number(minutes) || 0);

    const hours = Math.floor(safeMinutes / 60);
    const remaining = safeMinutes % 60;

    if (hours === 0) return `${remaining}m`;
    if (remaining === 0) return `${hours}h`;

    return `${hours}h ${remaining}m`;
}

/* -------------------------------------------------------------------------- */
/* SEGMENT AND CONNECTION HELPERS                                             */
/* -------------------------------------------------------------------------- */

function getStops(direction?: FlightDirection) {
    return Math.max(0, (direction?.segments?.length || 1) - 1);
}

function getStopLabel(stops: number) {
    if (stops === 0) return "Non-stop";
    if (stops === 1) return "1 stop";
    return `${stops} stops`;
}

function getLayoverDuration(
    arrivalUtc?: string,
    departureUtc?: string
) {
    if (!arrivalUtc || !departureUtc) return null;

    const arrival = new Date(arrivalUtc).getTime();
    const departure = new Date(departureUtc).getTime();

    if (
        Number.isNaN(arrival) ||
        Number.isNaN(departure) ||
        departure < arrival
    ) {
        return null;
    }

    return Math.round((departure - arrival) / 60000);
}

function getTimeBucket(value?: string) {
    if (!value) return "night";

    const match = value.match(/T(\d{2}):/);

    const hour = match
        ? Number(match[1])
        : Number(value.slice(0, 2));

    if (Number.isNaN(hour)) return "night";
    if (hour >= 5 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 21) return "evening";

    return "night";
}

/* -------------------------------------------------------------------------- */
/* AIRLINE HELPERS                                                            */
/* -------------------------------------------------------------------------- */

function getAirline(offer: IgnavItinerary) {
    const segment = offer.outbound?.segments?.[0];

    return (
        segment?.operating_carrier_name ||
        segment?.marketing_carrier_code ||
        offer.outbound?.carrier ||
        "Airline"
    );
}

function getAirlineCode(offer: IgnavItinerary) {
    return (
        offer.outbound?.segments?.[0]?.marketing_carrier_code ||
        offer.outbound?.carrier ||
        "FL"
    );
}

function getAirlineInitials(name: string) {
    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function AirlineLogo({
    code,
    name,
    size = 40,
}: {
    code?: string;
    name?: string;
    size?: number;
}) {
    const [imageError, setImageError] = useState(false);

    const airlineCode = code?.trim().toUpperCase();

    const initials = getAirlineInitials(
        name || airlineCode || "Airline"
    );

    return (
        <div
            className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white"
            style={{ width: size, height: size }}
        >
            {airlineCode && !imageError ? (
                <img
                    src={`https://images.kiwi.com/airlines/64/${airlineCode}.png`}
                    alt={`${name || airlineCode} logo`}
                    loading="lazy"
                    className="h-full w-full object-contain p-1"
                    onError={() => setImageError(true)}
                />
            ) : (
                <span className="text-xs font-extrabold text-primary">
                    {initials}
                </span>
            )}
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* DIRECTION HELPERS                                                          */
/* -------------------------------------------------------------------------- */

function getDirectionEndpoints(direction?: FlightDirection) {
    const segments = direction?.segments || [];

    return {
        first: segments[0],
        last: segments[segments.length - 1],
    };
}

function getDirectionDeparture(direction?: FlightDirection) {
    return getDirectionEndpoints(direction).first?.departure_time_local;
}

function getDirectionArrival(direction?: FlightDirection) {
    return getDirectionEndpoints(direction).last?.arrival_time_local;
}

function getAirports(direction?: FlightDirection) {
    const endpoints = getDirectionEndpoints(direction);

    return {
        from: endpoints.first?.departure_airport || "--",
        to: endpoints.last?.arrival_airport || "--",
    };
}

/* -------------------------------------------------------------------------- */
/* FILTER SECTION                                                             */
/* -------------------------------------------------------------------------- */

function FilterSection({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="border-b border-slate-100 py-4 last:border-0">
            <h3 className="mb-3 text-xs font-bold text-slate-800">
                {title}
            </h3>

            {children}
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* FLIGHT FILTERS                                                             */
/* -------------------------------------------------------------------------- */

function FlightFilters({
    offers,
    filters,
    onChange,
    onReset,
}: {
    offers: IgnavItinerary[];
    filters: Filters;
    onChange: (filters: Filters) => void;
    onReset: () => void;
}) {
    const airlines = Array.from(
        new Set(offers.map(getAirline))
    );

    const highestPrice = Math.ceil(
        Math.max(0, ...offers.map(getPrice))
    );

    const currency = DISPLAY_CURRENCY;

    const toggleAirline = (airline: string) => {
        onChange({
            ...filters,
            airlines: filters.airlines.includes(airline)
                ? filters.airlines.filter((item) => item !== airline)
                : [...filters.airlines, airline],
        });
    };

    return (
        <aside className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                    Filters
                </h2>

                <button
                    type="button"
                    onClick={onReset}
                    className="flex items-center gap-1 text-[10px] font-semibold text-primary transition hover:opacity-75"
                >
                    <RotateCcw size={12} />
                    Reset
                </button>
            </div>

            <FilterSection title="Stops">
                {[
                    ["all", "All flights"],
                    ["0", "Non-stop"],
                    ["1", "1 stop"],
                    ["2+", "2+ stops"],
                ].map(([value, label]) => (
                    <label
                        key={value}
                        className="mb-3 flex cursor-pointer items-center gap-2 text-xs text-slate-600 last:mb-0"
                    >
                        <input
                            type="radio"
                            name="stops"
                            checked={filters.stops === value}
                            onChange={() =>
                                onChange({
                                    ...filters,
                                    stops: value as Filters["stops"],
                                })
                            }
                            className="h-3.5 w-3.5 accent-primary"
                        />

                        {label}
                    </label>
                ))}
            </FilterSection>

            <FilterSection title="Price Range">
                <div className="mb-2 flex justify-between text-xs font-semibold text-slate-700">
                    <span>
                        {formatPrice(filters.minPrice, currency)}
                    </span>

                    <span>
                        {formatPrice(
                            filters.maxPrice || highestPrice,
                            currency
                        )}
                    </span>
                </div>

                <input
                    type="range"
                    min={0}
                    max={Math.max(1, highestPrice)}
                    value={Math.min(
                        filters.maxPrice || highestPrice,
                        Math.max(1, highestPrice)
                    )}
                    onChange={(e) =>
                        onChange({
                            ...filters,
                            maxPrice: Number(e.target.value),
                        })
                    }
                    className="w-full accent-primary"
                />

                <div className="mt-3 grid grid-cols-2 gap-2">
                    <input
                        type="number"
                        min={0}
                        placeholder="Min"
                        value={filters.minPrice || ""}
                        onChange={(e) =>
                            onChange({
                                ...filters,
                                minPrice: Math.max(
                                    0,
                                    Number(e.target.value)
                                ),
                            })
                        }
                        className="h-9 min-w-0 rounded-lg border border-slate-200 px-2 text-xs outline-none focus:border-primary"
                    />

                    <input
                        type="number"
                        min={0}
                        placeholder="Max"
                        value={filters.maxPrice || ""}
                        onChange={(e) =>
                            onChange({
                                ...filters,
                                maxPrice: Math.max(
                                    0,
                                    Number(e.target.value)
                                ),
                            })
                        }
                        className="h-9 min-w-0 rounded-lg border border-slate-200 px-2 text-xs outline-none focus:border-primary"
                    />
                </div>
            </FilterSection>

            <FilterSection title="Airlines">
                {airlines.length ? (
                    airlines.map((airline) => (
                        <label
                            key={airline}
                            className="mb-3 flex cursor-pointer items-center gap-2 text-xs text-slate-600 last:mb-0"
                        >
                            <input
                                type="checkbox"
                                checked={filters.airlines.includes(airline)}
                                onChange={() => toggleAirline(airline)}
                                className="h-3.5 w-3.5 rounded accent-primary"
                            />

                            <span className="truncate">
                                {airline}
                            </span>
                        </label>
                    ))
                ) : (
                    <p className="text-xs text-slate-400">
                        No airline information
                    </p>
                )}
            </FilterSection>

            {[
                {
                    title: "Departure Time",
                    key: "departureTime" as const,
                },
                {
                    title: "Arrival Time",
                    key: "arrivalTime" as const,
                },
            ].map((item) => (
                <FilterSection key={item.key} title={item.title}>
                    <select
                        value={filters[item.key]}
                        onChange={(e) =>
                            onChange({
                                ...filters,
                                [item.key]: e.target.value,
                            })
                        }
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-700 outline-none focus:border-primary"
                    >
                        <option value="all">Any time</option>
                        <option value="morning">
                            Morning (5 AM–12 PM)
                        </option>
                        <option value="afternoon">
                            Afternoon (12–5 PM)
                        </option>
                        <option value="evening">
                            Evening (5–9 PM)
                        </option>
                        <option value="night">
                            Night (9 PM–5 AM)
                        </option>
                    </select>
                </FilterSection>
            ))}
        </aside>
    );
}

/* -------------------------------------------------------------------------- */
/* FLIGHT SEGMENT DETAILS                                                     */
/* -------------------------------------------------------------------------- */

function FlightSegmentDetails({
    segments,
    directionLabel,
}: {
    segments: FlightSegment[];
    directionLabel: string;
}) {
    if (!segments.length) {
        return null;
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Plane size={15} className="text-primary" />

                <h4 className="text-sm font-bold text-slate-900">
                    {directionLabel}
                </h4>
            </div>

            {segments.map((segment, index) => {
                const nextSegment = segments[index + 1];

                const layover = nextSegment
                    ? getLayoverDuration(
                        segment.arrival_time_utc,
                        nextSegment.departure_time_utc
                    )
                    : null;

                return (
                    <div key={`${segment.flight_number || "flight"}-${index}`}>
                        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                            {/* Airline and flight number */}
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-3">
                                    <AirlineLogo
                                        code={segment.marketing_carrier_code}
                                        name={segment.operating_carrier_name}
                                        size={44}
                                    />

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-slate-900">
                                            {segment.operating_carrier_name ||
                                                segment.marketing_carrier_code ||
                                                "Airline"}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            {segment.marketing_carrier_code || ""}
                                            {segment.flight_number
                                                ? ` · Flight ${segment.flight_number}`
                                                : ""}
                                        </p>
                                    </div>
                                </div>

                                <span className="rounded-lg bg-primary/5 px-3 py-1.5 text-[10px] font-bold text-primary">
                                    Flight {index + 1} of {segments.length}
                                </span>
                            </div>

                            {/* Flight route */}
                            <div className="grid grid-cols-[minmax(0,1fr)_minmax(130px,1.5fr)_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(200px,1.5fr)_minmax(0,1fr)] sm:gap-5">
                                {/* Departure */}
                                <div className="min-w-0">
                                    <p className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                                        {formatTime(
                                            segment.departure_time_local
                                        )}
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-slate-700">
                                        {segment.departure_airport || "--"}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {formatDate(
                                            segment.departure_time_local
                                        )}
                                    </p>
                                </div>

                                {/* Duration */}
                                <div className="w-full min-w-0 text-center">
                                    <p className="text-xs font-semibold text-slate-500 sm:text-sm">
                                        {formatDuration(segment.duration_minutes)}
                                    </p>

                                    <div className="my-2 flex w-full items-center">
                                        <div className="h-px flex-1 bg-slate-300" />

                                        <Plane
                                            size={18}
                                            className="mx-3 shrink-0 text-primary"
                                        />

                                        <div className="h-px flex-1 bg-slate-300" />
                                    </div>

                                    <p className="text-xs font-medium text-slate-500">
                                        Direct flight
                                    </p>
                                </div>

                                {/* Arrival */}
                                <div className="min-w-0 text-right">
                                    <p className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                                        {formatTime(
                                            segment.arrival_time_local
                                        )}
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-slate-700">
                                        {segment.arrival_airport || "--"}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {formatDate(
                                            segment.arrival_time_local
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Additional segment information */}
                            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3">
                                <div>
                                    <p className="text-[10px] text-slate-400">
                                        Aircraft
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-slate-700">
                                        {segment.aircraft || "Not specified"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[10px] text-slate-400">
                                        Airline code
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-slate-700">
                                        {segment.marketing_carrier_code || "--"}
                                    </p>
                                </div>

                                <div className="col-span-2 sm:col-span-1">
                                    <p className="text-[10px] text-slate-400">
                                        Flight duration
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-slate-700">
                                        {formatDuration(
                                            segment.duration_minutes
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Timezones */}
                            {(segment.departure_timezone ||
                                segment.arrival_timezone) && (
                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400">
                                    {segment.departure_timezone && (
                                        <span>
                                            Departure timezone:{" "}
                                            {segment.departure_timezone}
                                        </span>
                                    )}

                                    {segment.arrival_timezone && (
                                        <span>
                                            Arrival timezone:{" "}
                                            {segment.arrival_timezone}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Connection information */}
                        {nextSegment && (
                            <div className="relative ml-5 border-l-2 border-dashed border-primary/20 py-3 pl-5">
                                <div className="absolute -left-[5px] top-5 h-2 w-2 rounded-full bg-primary" />

                                <div className="rounded-lg bg-amber-50 p-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-xs font-bold text-amber-800">
                                            Connection at{" "}
                                            {segment.arrival_airport || "--"}
                                        </p>

                                        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-amber-700">
                                            {layover !== null
                                                ? `${formatDuration(layover)} layover`
                                                : "Layover time unavailable"}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-[10px] text-amber-700">
                                        Next flight:{" "}
                                        {nextSegment.marketing_carrier_code || ""}
                                        {nextSegment.flight_number
                                            ? ` ${nextSegment.flight_number}`
                                            : ""}
                                    </p>

                                    <p className="mt-1 text-[10px] text-amber-700">
                                        Departure:{" "}
                                        {formatTime(
                                            nextSegment.departure_time_local
                                        )}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* FLIGHT CARD                                                                */
/* -------------------------------------------------------------------------- */

function FlightCard({
    offer,
    bestDeal,
    passengerCount,
    onSelect,
}: {
    offer: IgnavItinerary;
    bestDeal: boolean;
    passengerCount: number;
    onSelect: (offer: IgnavItinerary) => void;
}) {
    const [showDetails, setShowDetails] = useState(false);

    const airline = getAirline(offer);

    const outboundAirports = getAirports(offer.outbound);
    const inboundAirports = getAirports(offer.inbound);

    const outboundSegments = offer.outbound?.segments || [];
    const inboundSegments = offer.inbound?.segments || [];

    const firstSegment = outboundSegments[0];
    const firstInboundSegment = inboundSegments[0];

    const stops = getStops(offer.outbound);
    const currency = getCurrency(offer);

    const totalDuration =
        (offer.outbound?.duration_minutes || 0) +
        (offer.inbound?.duration_minutes || 0);

    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-primary/20 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
            {bestDeal && (
                <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Lowest priced flight
                </div>
            )}

            <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_190px] lg:items-center">
                <div className="min-w-0 space-y-5">
                    {/* Outbound summary */}
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(80px,1fr)_minmax(0,1fr)] items-center gap-2 sm:gap-4">
                        <div className="min-w-0">
                            <div className="mb-2 flex items-center gap-2">
                                <AirlineLogo
                                    code={firstSegment?.marketing_carrier_code}
                                    name={airline}
                                    size={40}
                                />

                                <div className="min-w-0">
                                    <p className="truncate text-xs font-bold text-slate-800">
                                        {airline}
                                    </p>

                                    <p className="text-[10px] text-slate-500">
                                        {firstSegment?.marketing_carrier_code || ""}
                                        {firstSegment?.flight_number
                                            ? ` · ${firstSegment.flight_number}`
                                            : ""}
                                    </p>
                                </div>
                            </div>

                            <p className="text-lg font-bold text-slate-900 sm:text-xl">
                                {formatTime(
                                    getDirectionDeparture(offer.outbound)
                                )}
                            </p>

                            <p className="truncate text-xs font-semibold text-slate-500">
                                {outboundAirports.from}
                            </p>
                        </div>

                        <div className="min-w-0 text-center">
                            <p className="mb-1 text-[10px] font-medium text-slate-500">
                                {formatDuration(
                                    offer.outbound?.duration_minutes
                                )}
                            </p>

                            <div className="relative flex items-center">
                                <div className="h-px flex-1 bg-slate-300" />

                                <Plane
                                    size={16}
                                    className="mx-2 shrink-0 text-primary"
                                />

                                <div className="h-px flex-1 bg-slate-300" />
                            </div>

                            <p
                                className={`mt-1 text-[10px] font-semibold ${
                                    stops === 0
                                        ? "text-green-600"
                                        : "text-orange-600"
                                }`}
                            >
                                {getStopLabel(stops)}
                            </p>
                        </div>

                        <div className="min-w-0 text-right">
                            <p className="mb-2 text-xs font-semibold text-slate-500">
                                {getAirlineCode(offer)}
                            </p>

                            <p className="text-lg font-bold text-slate-900 sm:text-xl">
                                {formatTime(
                                    getDirectionArrival(offer.outbound)
                                )}
                            </p>

                            <p className="truncate text-xs font-semibold text-slate-500">
                                {outboundAirports.to}
                            </p>
                        </div>
                    </div>

                    {/* Return summary */}
                    {offer.inbound && (
                        <div className="border-t border-dashed border-slate-200 pt-4">
                            <div className="mb-3 flex items-center gap-2">
                                <AirlineLogo
                                    code={firstInboundSegment?.marketing_carrier_code}
                                    name={
                                        firstInboundSegment?.operating_carrier_name
                                    }
                                    size={30}
                                />

                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Return journey
                                </span>

                                <ArrowLeftRight
                                    size={13}
                                    className="text-primary"
                                />
                            </div>

                            <div className="grid grid-cols-[minmax(0,1fr)_minmax(80px,1fr)_minmax(0,1fr)] items-center gap-2 sm:gap-4">
                                <div className="min-w-0">
                                    <p className="text-lg font-bold text-slate-900">
                                        {formatTime(
                                            getDirectionDeparture(offer.inbound)
                                        )}
                                    </p>

                                    <p className="truncate text-xs font-semibold text-slate-500">
                                        {inboundAirports.from}
                                    </p>
                                </div>

                                <div className="min-w-0 text-center">
                                    <p className="mb-1 text-[10px] text-slate-500">
                                        {formatDuration(
                                            offer.inbound.duration_minutes
                                        )}
                                    </p>

                                    <div className="flex items-center">
                                        <div className="h-px flex-1 bg-slate-300" />

                                        <Plane
                                            size={16}
                                            className="mx-2 text-primary"
                                        />

                                        <div className="h-px flex-1 bg-slate-300" />
                                    </div>

                                    <p className="mt-1 text-[10px] font-semibold text-slate-500">
                                        {getStopLabel(
                                            getStops(offer.inbound)
                                        )}
                                    </p>
                                </div>

                                <div className="min-w-0 text-right">
                                    <p className="text-lg font-bold text-slate-900">
                                        {formatTime(
                                            getDirectionArrival(offer.inbound)
                                        )}
                                    </p>

                                    <p className="truncate text-xs font-semibold text-slate-500">
                                        {inboundAirports.to}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Summary information */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <Clock3 size={13} />
                            {formatDuration(totalDuration)} total
                        </span>

                        <span className="flex items-center gap-1.5">
                            <Luggage size={13} />
                            {offer.bags
                                ? "Baggage information available"
                                : "Baggage subject to fare rules"}
                        </span>

                        <span className="capitalize">
                            {offer.cabin_class?.replaceAll("_", " ") ||
                                "Economy"}
                        </span>

                        {offer.price?.status && (
                            <span className="capitalize">
                                Fare: {offer.price.status}
                            </span>
                        )}
                    </div>

                    {/* Flight details toggle */}
                    <button
                        type="button"
                        onClick={() => setShowDetails(!showDetails)}
                        aria-expanded={showDetails}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-primary/10 bg-primary/5 px-4 py-3 text-xs font-bold text-primary transition hover:bg-primary/10"
                    >
                        {showDetails
                            ? "Hide Flight Details"
                            : "View Complete Flight Details"}

                        <ChevronDown
                            size={15}
                            className={`transition-transform ${
                                showDetails ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>

                {/* Price and selection */}
                <div className="flex flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4 lg:flex-col lg:items-end lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div className="lg:text-right">
                        <p className="text-[10px] font-medium text-slate-500">
                            Total price for {passengerCount}{" "}
                            {passengerCount === 1 ? "traveler" : "travelers"}
                        </p>

                        <p className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                            {formatPrice(getPrice(offer), currency)}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                            Price per itinerary
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelect(offer)}
                        className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90"
                    >
                        Select Flight
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>

            {/* Expanded flight details */}
            {showDetails && (
                <div className="space-y-6 border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
                    <FlightSegmentDetails
                        segments={outboundSegments}
                        directionLabel="Outbound flight details"
                    />

                    {inboundSegments.length > 0 && (
                        <div className="border-t border-slate-200 pt-5">
                            <FlightSegmentDetails
                                segments={inboundSegments}
                                directionLabel="Return flight details"
                            />
                        </div>
                    )}

                    {/* Baggage */}
                    {offer.bags && (
                        <div className="border-t border-slate-200 pt-4">
                            <h4 className="mb-3 text-sm font-bold text-slate-900">
                                Baggage allowance
                            </h4>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-[10px] text-slate-500">
                                        Checked baggage
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-slate-800">
                                        {offer.bags.checked ?? "Not specified"}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-[10px] text-slate-500">
                                        Cabin baggage
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-slate-800">
                                        {offer.bags.cabin ?? "Not specified"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <p className="text-[10px] leading-relaxed text-slate-400">
                        Flight information and baggage details are displayed
                        according to the data supplied by the flight provider.
                        Baggage allowances and connection requirements are
                        subject to fare conditions.
                    </p>
                </div>
            )}
        </article>
    );
}

/* -------------------------------------------------------------------------- */
/* LOADING SKELETON                                                           */
/* -------------------------------------------------------------------------- */

function FlightSkeleton() {
    return (
        <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                >
                    <div className="flex items-center justify-between gap-5">
                        <div className="w-2/3 space-y-4">
                            <div className="h-4 w-32 rounded bg-slate-200" />

                            <div className="grid grid-cols-3 gap-5">
                                <div className="h-9 rounded bg-slate-200" />
                                <div className="h-5 rounded bg-slate-100" />
                                <div className="h-9 rounded bg-slate-200" />
                            </div>
                        </div>

                        <div className="w-1/4 space-y-3">
                            <div className="ml-auto h-7 w-24 rounded bg-slate-200" />
                            <div className="ml-auto h-10 w-28 rounded bg-slate-200" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* MAIN FLIGHT RESULTS PAGE                                                   */
/* -------------------------------------------------------------------------- */

function FlightResultsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = searchParams.toString();

    const [search, setSearch] = useState<SearchInput | null>(null);
    const [offers, setOffers] = useState<IgnavItinerary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [sort, setSort] = useState<SortType>("price-low");
    const [filters, setFilters] = useState<Filters>(initialFilters);

    /* ---------------------------------------------------------------------- */
    /* IGNAV SEARCH                                                           */
    /* ---------------------------------------------------------------------- */

    const performSearch = useCallback(async () => {
        const input = getSearchInput(query);

        if (!input) {
            setSearch(null);
            setOffers([]);
            setLoading(false);
            setError("Invalid flight search details.");
            return;
        }

        setSearch(input);
        setLoading(true);
        setError("");
        setOffers([]);
        setPage(1);
        setFilters(initialFilters);

        try {
            const requestBody = {
                tripType: input.tripType,
                origin: input.origin,
                destination: input.destination,
                departureDate: input.departureDate,

                ...(input.tripType === "roundtrip"
                    ? { returnDate: input.returnDate }
                    : {}),

                adults: input.adults,
                children: input.children,
                infantsInSeat: 0,
                infantsOnLap: input.infants,
                cabinClass: input.cabinClass,
                market: input.market,

                ...(input.direct ? { maxStops: 0 } : {}),
            };

            const response = await fetch("/api/ignav/search", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            const result: IgnavSearchResponse = await response.json();

            if (
                !response.ok ||
                !Array.isArray(result.itineraries) ||
                result.success === false
            ) {
                throw new Error(
                    result.error || "Ignav flight search failed."
                );
            }

            setOffers(result.itineraries);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to search flights."
            );
        } finally {
            setLoading(false);
        }
    }, [query]);

    useEffect(() => {
        performSearch();
    }, [performSearch]);

    /* ---------------------------------------------------------------------- */
    /* FILTER AND SORT                                                        */
    /* ---------------------------------------------------------------------- */

    const currency = offers[0]?.price?.currency || "INR";

    const filteredOffers = useMemo(() => {
        let result = offers.filter((offer) => {
            const price = getPrice(offer);
            const stops = getStops(offer.outbound);
            const segments = offer.outbound?.segments || [];

            const first = segments[0];
            const last = segments[segments.length - 1];

            if (
                price < filters.minPrice ||
                (filters.maxPrice > 0 &&
                    price > filters.maxPrice)
            ) {
                return false;
            }

            if (filters.stops === "0" && stops !== 0) return false;
            if (filters.stops === "1" && stops !== 1) return false;
            if (filters.stops === "2+" && stops < 2) return false;

            if (
                filters.airlines.length > 0 &&
                !filters.airlines.includes(getAirline(offer))
            ) {
                return false;
            }

            if (
                filters.departureTime !== "all" &&
                first &&
                getTimeBucket(first.departure_time_local) !==
                    filters.departureTime
            ) {
                return false;
            }

            if (
                filters.arrivalTime !== "all" &&
                last &&
                getTimeBucket(last.arrival_time_local) !==
                    filters.arrivalTime
            ) {
                return false;
            }

            return true;
        });

        result = [...result].sort((a, b) => {
            switch (sort) {
                case "price-high":
                    return getPrice(b) - getPrice(a);

                case "duration-short":
                    return (
                        (a.outbound?.duration_minutes || 0) -
                        (b.outbound?.duration_minutes || 0)
                    );

                case "duration-long":
                    return (
                        (b.outbound?.duration_minutes || 0) -
                        (a.outbound?.duration_minutes || 0)
                    );

                default:
                    return getPrice(a) - getPrice(b);
            }
        });

        return result;
    }, [offers, filters, sort]);

    /* ---------------------------------------------------------------------- */
    /* PAGINATION                                                             */
    /* ---------------------------------------------------------------------- */

    const highestPrice = offers.length
        ? Math.ceil(Math.max(...offers.map(getPrice)))
        : 0;

    const resetFilters = () => {
        setFilters({
            ...initialFilters,
            maxPrice: highestPrice,
        });

        setPage(1);
    };

    const paginatedOffers = filteredOffers.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredOffers.length / PAGE_SIZE)
    );

    const hasActiveFilters =
        filters.stops !== "all" ||
        filters.airlines.length > 0 ||
        filters.minPrice > 0 ||
        (filters.maxPrice > 0 &&
            filters.maxPrice < highestPrice) ||
        filters.departureTime !== "all" ||
        filters.arrivalTime !== "all";

    const passengerCount = search
        ? search.adults + search.children + search.infants
        : 1;

    /* ---------------------------------------------------------------------- */
    /* FLIGHT SELECTION                                                       */
    /* ---------------------------------------------------------------------- */

    const handleSelectFlight = (offer: IgnavItinerary) => {
        sessionStorage.setItem(
            "selectedFlightOffer",
            JSON.stringify(offer)
        );

        sessionStorage.setItem(
            "flightSearchData",
            JSON.stringify(search)
        );

        router.push(
            `/flight-details?offerId=${encodeURIComponent(
                offer.ignav_id
            )}`
        );
    };

    const handleFilterChange = (nextFilters: Filters) => {
        setFilters(nextFilters);
        setPage(1);
    };

    /* ---------------------------------------------------------------------- */
    /* PAGE UI                                                                */
    /* ---------------------------------------------------------------------- */

    return (
        <main className="min-h-screen bg-[#f8fafc] pb-12">
            <FlightResultsHeader />

            {/* Search summary */}
            {search && (
                <div className="mx-auto mt-4 max-w-[1440px] px-3 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                                <Plane size={19} />
                            </div>

                            <div className="min-w-0">
                                <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
                                    {search.origin}

                                    <ArrowRight
                                        size={14}
                                        className="text-primary"
                                    />

                                    {search.destination}
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    {formatDate(search.departureDate)}

                                    {search.returnDate
                                        ? ` – ${formatDate(search.returnDate)}`
                                        : ""}

                                    {" · "}

                                    {passengerCount}{" "}
                                    {passengerCount === 1
                                        ? "traveler"
                                        : "travelers"}

                                    {" · "}

                                    <span className="capitalize">
                                        {search.cabinClass.replaceAll(
                                            "_",
                                            " "
                                        )}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-primary/40 hover:text-primary"
                        >
                            Modify Search
                        </button>
                    </div>
                </div>
            )}

            {/* Main content */}
            <div className="mx-auto mt-5 max-w-[1440px] px-3 sm:px-6 lg:px-8">
                {loading ? (
                    <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
                        <div className="hidden lg:block">
                            <div className="h-[420px] animate-pulse rounded-xl bg-white" />
                        </div>

                        <FlightSkeleton />
                    </div>
                ) : error ? (
                    /* Error state */
                    <div className="rounded-2xl border border-red-100 bg-white px-5 py-14 text-center shadow-sm">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                            <AlertCircle size={25} />
                        </div>

                        <h2 className="text-xl font-bold text-slate-900">
                            Unable to find flights
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-base text-slate-500">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={performSearch}
                            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
                        >
                            <RotateCcw size={16} />
                            Try Again
                        </button>
                    </div>
                ) : (
                    <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
                        {/* Mobile filters */}
                        <div className="lg:hidden">
                            <details className="group rounded-xl border border-slate-200 bg-white shadow-sm">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                                    <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                                        <SlidersHorizontal
                                            size={18}
                                            className="text-primary"
                                        />
                                        Filters
                                    </span>

                                    <ChevronDown
                                        size={19}
                                        className="text-slate-500 transition group-open:rotate-180"
                                    />
                                </summary>

                                <div className="border-t border-slate-100 p-3">
                                    <FlightFilters
                                        offers={offers}
                                        filters={filters}
                                        onChange={handleFilterChange}
                                        onReset={resetFilters}
                                    />
                                </div>
                            </details>
                        </div>

                        {/* Desktop filters */}
                        <aside className="hidden min-w-0 lg:sticky lg:top-5 lg:block">
                            <FlightFilters
                                offers={offers}
                                filters={filters}
                                onChange={handleFilterChange}
                                onReset={resetFilters}
                            />
                        </aside>

                        {/* Results */}
                        <section className="min-w-0">
                            {/* Results header */}
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                                <div>
                                    <p className="text-base font-bold text-slate-900 sm:text-lg">
                                        {filteredOffers.length} Flights Found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                        Prices shown in {currency}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="hidden text-sm font-medium text-slate-600 sm:inline">
                                        Sort by
                                    </span>

                                    <select
                                        value={sort}
                                        onChange={(e) => {
                                            setSort(
                                                e.target.value as SortType
                                            );

                                            setPage(1);
                                        }}
                                        className="h-10 max-w-[190px] rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                                    >
                                        <option value="price-low">
                                            Price: Low to High
                                        </option>

                                        <option value="price-high">
                                            Price: High to Low
                                        </option>

                                        <option value="duration-short">
                                            Shortest Duration
                                        </option>

                                        <option value="duration-long">
                                            Longest Duration
                                        </option>
                                    </select>
                                </div>
                            </div>

                            {/* Empty results */}
                            {filteredOffers.length === 0 ? (
                                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
                                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-primary">
                                        <Search size={25} />
                                    </div>

                                    <h2 className="text-lg font-bold text-slate-900">
                                        No flights found
                                    </h2>

                                    <p className="mx-auto mt-3 max-w-md text-sm text-slate-500">
                                        {hasActiveFilters
                                            ? "Try adjusting or clearing your filters."
                                            : "There are no available flights for this search."}
                                    </p>

                                    {hasActiveFilters && (
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="mt-5 text-sm font-bold text-primary transition hover:opacity-75"
                                        >
                                            Clear all filters
                                        </button>
                                    )}
                                </div>
                            ) : (
                                /* Flight cards */
                                <div className="space-y-4">
                                    {paginatedOffers.map(
                                        (offer, index) => (
                                            <FlightCard
                                                key={
                                                    offer.ignav_id ||
                                                    `${offer.outbound?.segments?.[0]?.flight_number}-${index}`
                                                }
                                                offer={offer}
                                                bestDeal={
                                                    index === 0 &&
                                                    page === 1 &&
                                                    sort === "price-low"
                                                }
                                                passengerCount={passengerCount}
                                                onSelect={handleSelectFlight}
                                            />
                                        )
                                    )}
                                </div>
                            )}

                            {/* Pagination */}
                            {filteredOffers.length > 0 && (
                                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                                    <p className="text-sm font-medium text-slate-600">
                                        Page {page} of {totalPages}
                                        {" · "}
                                        {filteredOffers.length} results
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            disabled={page <= 1}
                                            onClick={() =>
                                                setPage((current) =>
                                                    Math.max(1, current - 1)
                                                )
                                            }
                                            className="h-10 rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Previous
                                        </button>

                                        <button
                                            type="button"
                                            disabled={page >= totalPages}
                                            onClick={() =>
                                                setPage((current) =>
                                                    Math.min(
                                                        totalPages,
                                                        current + 1
                                                    )
                                                )
                                            }
                                            className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </section>
                    </div>
                )}
            </div>
        </main>
    );
}

// Suspense boundary is required because FlightResultsContent uses useSearchParams().
export default function FlightResultsPage() {
    return (
        <Suspense fallback={<FlightSkeleton />}>
            <FlightResultsContent />
        </Suspense>
    );
}