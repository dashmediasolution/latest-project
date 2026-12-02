"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    Plane,
    ArrowLeft,
    ArrowRight,
    ArrowLeftRight,
    Clock3,
    Luggage,
    Users,
    ShieldCheck,
    CalendarDays,
    MapPin,
    BriefcaseBusiness,
    ChevronDown,
    ChevronUp,
    Info,
    CheckCircle2,
    AlertCircle,
    Armchair,
    Utensils,
    LockKeyhole,
    Ticket,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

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

type SearchData = {
    tripType: "oneway" | "roundtrip";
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

type PageData = {
    offer: IgnavItinerary;
    search: SearchData;
};

/* -------------------------------------------------------------------------- */
/* HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

function formatPrice(amount: number, currency = "USD") {
    try {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    } catch {
        return `${currency} ${amount.toFixed(2)}`;
    }
}

function formatTime(value?: string) {
    if (!value) return "--:--";

    const match = value.match(/(?:T|\s)(\d{2}):(\d{2})/);

    if (!match) return value;

    const hours = Number(match[1]);
    const minutes = match[2];
    const period = hours >= 12 ? "PM" : "AM";

    return `${hours % 12 || 12}:${minutes} ${period}`;
}

function formatDate(value?: string) {
    if (!value) return "Date unavailable";

    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (!match) return value;

    const [, year, month, day] = match;

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function formatDuration(minutes = 0) {
    const value = Math.max(0, Number(minutes) || 0);

    const hours = Math.floor(value / 60);
    const remaining = value % 60;

    if (!hours) return `${remaining}m`;
    if (!remaining) return `${hours}h`;

    return `${hours}h ${remaining}m`;
}

function getStops(direction?: FlightDirection) {
    return Math.max(0, (direction?.segments?.length || 1) - 1);
}

function getStopLabel(stops: number) {
    if (stops === 0) return "Non-stop";
    if (stops === 1) return "1 stop";
    return `${stops} stops`;
}

function getAirlineName(segment?: FlightSegment) {
    return (
        segment?.operating_carrier_name ||
        segment?.marketing_carrier_code ||
        "Airline"
    );
}

function getDirectionEndpoints(direction?: FlightDirection) {
    const segments = direction?.segments || [];

    return {
        first: segments[0],
        last: segments[segments.length - 1],
    };
}

function getAirlineInitials(name: string) {
    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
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

function formatCabinClass(value?: string) {
    if (!value) return "Economy";

    return value
        .replaceAll("_", " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/* -------------------------------------------------------------------------- */
/* AIRLINE LOGO                                                               */
/* -------------------------------------------------------------------------- */

function AirlineLogo({
    code,
    name,
    size = 48,
}: {
    code?: string;
    name?: string;
    size?: number;
}) {
    const [imageError, setImageError] = useState(false);

    const airlineCode = code?.trim().toUpperCase();

    return (
        <div
            className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white"
            style={{
                width: size,
                height: size,
            }}
        >
            {airlineCode && !imageError ? (
                <img
                    src={`https://images.kiwi.com/airlines/64/${airlineCode}.png`}
                    alt={`${name || airlineCode} logo`}
                    className="h-full w-full object-contain p-1.5"
                    loading="lazy"
                    onError={() => setImageError(true)}
                />
            ) : (
                <span className="text-sm font-extrabold text-primary">
                    {getAirlineInitials(name || airlineCode || "Airline")}
                </span>
            )}
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* SECTION HEADER                                                             */
/* -------------------------------------------------------------------------- */

function SectionHeader({
    icon: Icon,
    title,
    description,
}: {
    icon: React.ElementType;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon size={19} />
            </div>

            <div>
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                    {title}
                </h2>

                {description && (
                    <p className="mt-0.5 text-xs text-slate-500">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* FLIGHT SEGMENT                                                             */
/* -------------------------------------------------------------------------- */

function FlightSegmentCard({
    segment,
    index,
    totalSegments,
}: {
    segment: FlightSegment;
    index: number;
    totalSegments: number;
}) {
    const airline = getAirlineName(segment);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            {/* Airline */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <AirlineLogo
                        code={segment.marketing_carrier_code}
                        name={airline}
                    />

                    <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900">
                            {airline}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            {segment.marketing_carrier_code || ""}
                            {segment.flight_number
                                ? ` · Flight ${segment.flight_number}`
                                : ""}
                        </p>
                    </div>
                </div>

                <span className="rounded-full bg-primary/5 px-3 py-1.5 text-[10px] font-semibold text-primary">
                    Flight {index + 1} of {totalSegments}
                </span>
            </div>

            {/* Route */}
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(80px,1fr)_minmax(0,1fr)] items-center gap-2 sm:gap-4">
                {/* Departure */}
                <div className="min-w-0">
                    <p className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        {formatTime(segment.departure_time_local)}
                    </p>

                    <p className="mt-2 text-base font-bold text-slate-800">
                        {segment.departure_airport || "--"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {formatDate(segment.departure_time_local)}
                    </p>

                    {segment.departure_timezone && (
                        <p className="mt-1 text-[10px] text-slate-400">
                            {segment.departure_timezone}
                        </p>
                    )}
                </div>

                {/* Duration */}
                <div className="min-w-0 text-center">
                    <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                        {formatDuration(segment.duration_minutes)}
                    </p>

                    <div className="my-3 flex items-center">
                        <div className="h-px flex-1 bg-slate-300" />

                        <Plane
                            size={19}
                            className="mx-2 shrink-0 text-primary"
                        />

                        <div className="h-px flex-1 bg-slate-300" />
                    </div>

                    <p className="text-[10px] font-medium text-slate-500">
                        Flight duration
                    </p>
                </div>

                {/* Arrival */}
                <div className="min-w-0 text-right">
                    <p className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        {formatTime(segment.arrival_time_local)}
                    </p>

                    <p className="mt-2 text-base font-bold text-slate-800">
                        {segment.arrival_airport || "--"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {formatDate(segment.arrival_time_local)}
                    </p>

                    {segment.arrival_timezone && (
                        <p className="mt-1 text-[10px] text-slate-400">
                            {segment.arrival_timezone}
                        </p>
                    )}
                </div>
            </div>

            {/* Flight metadata */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
                <div>
                    <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Flight number
                    </p>

                    <p className="mt-1 text-xs font-semibold text-slate-800">
                        {segment.marketing_carrier_code || ""}
                        {segment.flight_number
                            ? ` ${segment.flight_number}`
                            : "Not available"}
                    </p>
                </div>

                <div>
                    <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Aircraft
                    </p>

                    <p className="mt-1 text-xs font-semibold text-slate-800">
                        {segment.aircraft || "Not specified"}
                    </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Operating airline
                    </p>

                    <p className="mt-1 text-xs font-semibold text-slate-800">
                        {airline}
                    </p>
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* FLIGHT DIRECTION                                                            */
/* -------------------------------------------------------------------------- */

function FlightDirectionCard({
    direction,
    title,
    date,
}: {
    direction: FlightDirection;
    title: string;
    date?: string;
}) {
    const segments = direction.segments || [];
    const endpoints = getDirectionEndpoints(direction);

    const stops = getStops(direction);

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Plane size={17} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-slate-900">
                            {title}
                        </h3>

                        <p className="mt-0.5 text-[10px] text-slate-500">
                            {date ? formatDate(date) : "Flight itinerary"}
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-xs font-bold text-slate-800">
                        {formatDuration(direction.duration_minutes)}
                    </p>

                    <p
                        className={`mt-1 text-[10px] font-semibold ${
                            stops === 0
                                ? "text-green-600"
                                : "text-amber-600"
                        }`}
                    >
                        {getStopLabel(stops)}
                    </p>
                </div>
            </div>

            {/* Overall route */}
            <div className="mb-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div>
                    <p className="text-xl font-extrabold text-slate-900">
                        {formatTime(endpoints.first?.departure_time_local)}
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                        {endpoints.first?.departure_airport || "--"}
                    </p>
                </div>

                <div className="text-center">
                    <Plane size={17} className="mx-auto text-primary" />

                    <p className="mt-1 text-[10px] font-medium text-slate-500">
                        {formatDuration(direction.duration_minutes)}
                    </p>

                    <p className="text-[10px] text-slate-400">
                        {getStopLabel(stops)}
                    </p>
                </div>

                <div className="text-right">
                    <p className="text-xl font-extrabold text-slate-900">
                        {formatTime(endpoints.last?.arrival_time_local)}
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                        {endpoints.last?.arrival_airport || "--"}
                    </p>
                </div>
            </div>

            {/* Segments */}
            <div className="space-y-3">
                {segments.map((segment, index) => (
                    <div key={`${segment.flight_number || "segment"}-${index}`}>
                        <FlightSegmentCard
                            segment={segment}
                            index={index}
                            totalSegments={segments.length}
                        />

                        {index < segments.length - 1 && (
                            <div className="relative ml-5 border-l-2 border-dashed border-primary/30 py-4 pl-5">
                                <div className="absolute -left-[5px] top-5 h-2 w-2 rounded-full bg-primary" />

                                <div className="rounded-xl border border-amber-100 bg-amber-50 p-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-xs font-bold text-amber-900">
                                            Layover at{" "}
                                            {segment.arrival_airport || "--"}
                                        </p>

                                        <span className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-bold text-amber-800">
                                            {(() => {
                                                const duration = getLayoverDuration(
                                                    segment.arrival_time_utc,
                                                    segments[index + 1]?.departure_time_utc
                                                );

                                                return duration !== null
                                                    ? formatDuration(duration)
                                                    : "Duration unavailable";
                                            })()}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-[10px] text-amber-800">
                                        Your next flight departs from{" "}
                                        {segments[index + 1]?.departure_airport || "--"}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/* BAGGAGE DETAILS                                                            */
/* -------------------------------------------------------------------------- */

function BaggageDetails({
    bags,
}: {
    bags?: IgnavItinerary["bags"];
}) {
    const items = [
        {
            title: "Checked baggage",
            value: bags?.checked,
            icon: BriefcaseBusiness,
            description: "Checked baggage allowance",
        },
        {
            title: "Cabin baggage",
            value: bags?.cabin,
            icon: Luggage,
            description: "Carry-on baggage allowance",
        },
    ];

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <SectionHeader
                icon={Luggage}
                title="Baggage Information"
                description="Baggage allowance supplied with this itinerary"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {items.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Icon size={19} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-slate-800">
                                        {item.title}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 text-lg font-extrabold text-slate-900">
                                {item.value !== undefined &&
                                item.value !== null
                                    ? item.value
                                    : "Not specified"}
                            </p>
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-amber-800">
                <Info size={15} className="mt-0.5 shrink-0" />

                <p className="text-[10px] leading-relaxed">
                    The displayed baggage values are provided by the flight
                    source. Confirm the exact baggage weight, dimensions,
                    and piece allowance in the airline's fare conditions
                    before travel.
                </p>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/* FARE INFORMATION                                                           */
/* -------------------------------------------------------------------------- */

function FareDetails({
    offer,
    passengerCount,
}: {
    offer: IgnavItinerary;
    passengerCount: number;
}) {
    const currency = offer.price?.currency || "USD";
    const total = Number(offer.price?.amount || 0);

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <SectionHeader
                icon={Ticket}
                title="Fare Information"
                description="Price information returned for your selected itinerary"
            />

            <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">
                        Total itinerary fare
                    </span>

                    <span className="font-semibold text-slate-800">
                        {formatPrice(total, currency)}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">
                        Travelers
                    </span>

                    <span className="font-semibold text-slate-800">
                        {passengerCount}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">
                        Cabin class
                    </span>

                    <span className="font-semibold text-slate-800">
                        {formatCabinClass(offer.cabin_class)}
                    </span>
                </div>

                {offer.price?.status && (
                    <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-500">
                            Fare status
                        </span>

                        <span className="font-semibold capitalize text-slate-800">
                            {offer.price.status}
                        </span>
                    </div>
                )}
            </div>

            <div className="mt-4 rounded-xl bg-primary/5 p-3">
                <div className="flex items-start gap-2 text-primary">
                    <Info size={15} className="mt-0.5 shrink-0" />

                    <p className="text-[10px] leading-relaxed">
                        The flight provider supplied a total fare of{" "}
                        {formatPrice(total, currency)}. A separate base
                        fare, tax, or service-fee breakdown was not
                        provided in the available itinerary data.
                    </p>
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/* TRAVELER DETAILS                                                           */
/* -------------------------------------------------------------------------- */

function TravelerDetails({
    search,
}: {
    search: SearchData;
}) {
    const passengers = [
        {
            label: "Adults",
            age: "12 years and above",
            count: search.adults,
        },
        {
            label: "Children",
            age: "2–11 years",
            count: search.children,
        },
        {
            label: "Infants",
            age: "Under 2 years",
            count: search.infants,
        },
    ];

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <SectionHeader
                icon={Users}
                title="Traveler Information"
                description="Passenger count selected during flight search"
            />

            <div className="space-y-3">
                {passengers.map((passenger) => (
                    <div
                        key={passenger.label}
                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
                    >
                        <div>
                            <p className="text-sm font-bold text-slate-800">
                                {passenger.label}
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                {passenger.age}
                            </p>
                        </div>

                        <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-primary shadow-sm">
                            {passenger.count}
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-semibold text-slate-700">
                    Total travelers
                </span>

                <span className="text-base font-extrabold text-slate-900">
                    {search.adults + search.children + search.infants}
                </span>
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------------- */
/* BOOKING SUMMARY                                                            */
/* -------------------------------------------------------------------------- */

function BookingSummary({
    offer,
    search,
    onContinue,
    onBack,
}: {
    offer: IgnavItinerary;
    search: SearchData;
    onContinue: () => void;
    onBack: () => void;
}) {
    const currency = offer.price?.currency || "USD";
    const total = Number(offer.price?.amount || 0);

    const outbound = getDirectionEndpoints(offer.outbound);
    const inbound = getDirectionEndpoints(offer.inbound);

    const passengerCount =
        search.adults + search.children + search.infants;

    return (
        <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] lg:sticky lg:top-5">
            {/* Header */}
            <div className="relative overflow-hidden bg-primary px-5 py-6 text-primary-foreground">
                <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[20px] border-white/10" />

                <div className="relative">
                    <p className="text-xs font-medium text-primary-foreground/80">
                        Your selected itinerary
                    </p>

                    <h2 className="mt-2 text-xl font-extrabold">
                        Booking Summary
                    </h2>

                    <div className="mt-5 flex items-center gap-3">
                        <div>
                            <p className="text-2xl font-extrabold">
                                {search.origin}
                            </p>
                        </div>

                        <div className="flex flex-1 items-center">
                            <div className="h-px flex-1 bg-white/40" />
                            <Plane size={19} className="mx-2 rotate-45" />
                            <div className="h-px flex-1 bg-white/40" />
                        </div>

                        <div>
                            <p className="text-2xl font-extrabold">
                                {search.destination}
                            </p>
                        </div>
                    </div>

                    <p className="mt-2 text-xs text-primary-foreground/80">
                        {formatDate(search.departureDate)}
                        {search.returnDate
                            ? ` · ${formatDate(search.returnDate)}`
                            : ""}
                    </p>
                </div>
            </div>

            {/* Route summary */}
            <div className="space-y-4 p-5">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <Plane size={15} className="text-primary" />

                        <p className="text-xs font-bold text-slate-800">
                            Outbound
                        </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                        <div className="flex items-center justify-between gap-2">
                            <div>
                                <p className="text-sm font-bold text-slate-900">
                                    {formatTime(
                                        outbound.first?.departure_time_local
                                    )}
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    {outbound.first?.departure_airport}
                                </p>
                            </div>

                            <ArrowRight
                                size={15}
                                className="text-primary"
                            />

                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900">
                                    {formatTime(
                                        outbound.last?.arrival_time_local
                                    )}
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    {outbound.last?.arrival_airport}
                                </p>
                            </div>
                        </div>

                        <p className="mt-2 text-[10px] text-slate-500">
                            {formatDuration(offer.outbound.duration_minutes)}
                            {" · "}
                            {getStopLabel(getStops(offer.outbound))}
                        </p>
                    </div>
                </div>

                {offer.inbound && (
                    <div>
                        <div className="mb-2 flex items-center gap-2">
                            <ArrowLeftRight
                                size={15}
                                className="text-primary"
                            />

                            <p className="text-xs font-bold text-slate-800">
                                Return
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-3">
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="text-sm font-bold text-slate-900">
                                        {formatTime(
                                            inbound.first?.departure_time_local
                                        )}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {inbound.first?.departure_airport}
                                    </p>
                                </div>

                                <ArrowRight
                                    size={15}
                                    className="text-primary"
                                />

                                <div className="text-right">
                                    <p className="text-sm font-bold text-slate-900">
                                        {formatTime(
                                            inbound.last?.arrival_time_local
                                        )}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {inbound.last?.arrival_airport}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-2 text-[10px] text-slate-500">
                                {formatDuration(offer.inbound.duration_minutes)}
                                {" · "}
                                {getStopLabel(getStops(offer.inbound))}
                            </p>
                        </div>
                    </div>
                )}

                {/* Travelers */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-2">
                        <Users size={16} className="text-primary" />

                        <div>
                            <p className="text-xs font-bold text-slate-800">
                                Travelers
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                {search.adults} Adult
                                {search.adults !== 1 ? "s" : ""}
                                {search.children > 0
                                    ? `, ${search.children} Child`
                                    : ""}
                                {search.infants > 0
                                    ? `, ${search.infants} Infant`
                                    : ""}
                            </p>
                        </div>
                    </div>

                    <span className="text-sm font-bold text-slate-900">
                        {passengerCount}
                    </span>
                </div>

                {/* Cabin */}
                <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                        Cabin class
                    </span>

                    <span className="text-xs font-semibold text-slate-800">
                        {formatCabinClass(offer.cabin_class)}
                    </span>
                </div>

                {/* Fare */}
                <div className="border-t border-slate-200 pt-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                            Total itinerary fare
                        </span>

                        <span className="text-lg font-extrabold text-slate-900">
                            {formatPrice(total, currency)}
                        </span>
                    </div>

                    <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                        This is the total price returned by the flight
                        provider. Final price and availability should be
                        confirmed before booking.
                    </p>
                </div>

                {/* Continue */}
                <button
                    type="button"
                    onClick={onContinue}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                    <LockKeyhole size={16} />
                    Continue to Book
                    <ArrowRight size={16} />
                </button>

                <button
                    type="button"
                    onClick={onBack}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                >
                    <ArrowLeft size={14} />
                    Back to Flight Results
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                    <ShieldCheck size={14} className="text-green-600" />
                    Your booking details are securely handled
                </div>
            </div>
        </aside>
    );
}

/* -------------------------------------------------------------------------- */
/* MAIN PAGE                                                                  */
/* -------------------------------------------------------------------------- */

export default function FlightDetailsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const offerId = searchParams.get("offerId");

    const [pageData, setPageData] = useState<PageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        try {
            const selectedOffer = sessionStorage.getItem(
                "selectedFlightOffer"
            );

            const savedSearch = sessionStorage.getItem(
                "flightSearchData"
            );

            if (!selectedOffer || !savedSearch) {
                setError(
                    "Your selected flight details could not be found. Please search and select a flight again."
                );
                return;
            }

            const offer: IgnavItinerary = JSON.parse(selectedOffer);
            const search: SearchData = JSON.parse(savedSearch);

            if (
                !offer ||
                !offer.ignav_id ||
                !offer.outbound?.segments?.length ||
                !offer.price
            ) {
                setError("The selected flight information is incomplete.");
                return;
            }

            if (offerId && offer.ignav_id !== offerId) {
                setError(
                    "The selected flight does not match this booking. Please select your flight again."
                );
                return;
            }

            if (
                !search ||
                !search.origin ||
                !search.destination ||
                !search.departureDate
            ) {
                setError("Your flight search information is incomplete.");
                return;
            }

            setPageData({
                offer,
                search,
            });
        } catch {
            setError("Unable to load your selected flight information.");
        } finally {
            setLoading(false);
        }
    }, [offerId]);

    const handleContinue = () => {
        if (!pageData) return;

        router.push(
            `/passenger-details?offerId=${encodeURIComponent(
                pageData.offer.ignav_id
            )}`
        );
    };

    const handleBack = () => {
        router.back();
    };

    /* ---------------------------------------------------------------------- */
    /* LOADING                                                                 */
    /* ---------------------------------------------------------------------- */

    if (loading) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
                <div className="mx-auto max-w-[1200px] animate-pulse">
                    <div className="h-4 w-28 rounded bg-slate-200" />

                    <div className="mt-5 h-9 w-72 rounded bg-slate-200" />

                    <div className="mt-2 h-4 w-56 rounded bg-slate-200" />

                    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
                        <div className="space-y-5">
                            <div className="h-64 rounded-2xl bg-white" />
                            <div className="h-64 rounded-2xl bg-white" />
                            <div className="h-40 rounded-2xl bg-white" />
                        </div>

                        <div className="h-[480px] rounded-2xl bg-white" />
                    </div>
                </div>
            </main>
        );
    }

    /* ---------------------------------------------------------------------- */
    /* ERROR                                                                   */
    /* ---------------------------------------------------------------------- */

    if (error || !pageData) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                        <AlertCircle size={27} />
                    </div>

                    <h1 className="mt-5 text-xl font-extrabold text-slate-900">
                        Flight Details Unavailable
                    </h1>

                    <p className="mt-3 text-sm leading-relaxed text-slate-500">
                        {error || "Unable to load flight details."}
                    </p>

                    <button
                        type="button"
                        onClick={() => router.push("/ignav-results")}
                        className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
                    >
                        <ArrowLeft size={16} />
                        Search Flights Again
                    </button>
                </div>
            </main>
        );
    }

    const { offer, search } = pageData;

    const passengerCount =
        search.adults + search.children + search.infants;

    const outboundFirst = getDirectionEndpoints(offer.outbound).first;
    const outboundLast = getDirectionEndpoints(offer.outbound).last;

    return (
        <main className="min-h-screen bg-slate-50 pb-12">
            {/* Page Header */}
            <div className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
                    <button
                        type="button"
                        onClick={handleBack}
                        className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-primary"
                    >
                        <ArrowLeft size={15} />
                        Back to Results
                    </button>

                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 text-[10px] font-bold text-primary">
                                <CheckCircle2 size={13} />
                                Flight Selected
                            </div>

                            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                                Review Your Booking
                            </h1>

                            <p className="mt-2 text-sm text-slate-500">
                                Review your flight details before continuing
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 sm:flex">
                            <CalendarDays
                                size={17}
                                className="text-primary"
                            />

                            <div>
                                <p className="text-[10px] text-slate-500">
                                    Departure date
                                </p>

                                <p className="mt-0.5 text-xs font-bold text-slate-800">
                                    {formatDate(search.departureDate)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Layout */}
            <div className="mx-auto mt-6 max-w-[1440px] px-3 sm:px-6 lg:px-8">
                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-7">

                    {/* Left Content */}
                    <div className="min-w-0 space-y-5">

                        {/* Route overview */}
                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
                                <div className="flex items-center gap-2">
                                    <Plane
                                        size={17}
                                        className="text-primary"
                                    />

                                    <h2 className="text-sm font-bold text-slate-900">
                                        Flight Details
                                    </h2>
                                </div>

                                <span className="rounded-full bg-primary/5 px-3 py-1.5 text-[10px] font-bold text-primary">
                                    {search.tripType === "roundtrip"
                                        ? "Round Trip"
                                        : "One Way"}
                                </span>
                            </div>

                            <div className="p-4 sm:p-5">
                                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                                    <div>
                                        <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                                            {search.origin}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Departure
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="h-px w-5 bg-slate-300 sm:w-10" />

                                        <Plane
                                            size={20}
                                            className="text-primary"
                                        />

                                        <div className="h-px w-5 bg-slate-300 sm:w-10" />
                                    </div>

                                    <div className="text-right">
                                        <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                                            {search.destination}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Arrival
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-4">
                                    <div>
                                        <p className="text-[10px] text-slate-400">
                                            Departure
                                        </p>

                                        <p className="mt-1 text-xs font-bold text-slate-800">
                                            {formatDate(search.departureDate)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] text-slate-400">
                                            Return
                                        </p>

                                        <p className="mt-1 text-xs font-bold text-slate-800">
                                            {search.returnDate
                                                ? formatDate(search.returnDate)
                                                : "One-way"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] text-slate-400">
                                            Travelers
                                        </p>

                                        <p className="mt-1 text-xs font-bold text-slate-800">
                                            {passengerCount}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] text-slate-400">
                                            Cabin class
                                        </p>

                                        <p className="mt-1 text-xs font-bold text-slate-800">
                                            {formatCabinClass(offer.cabin_class)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Outbound */}
                        <div>
                            <SectionHeader
                                icon={Plane}
                                title="Your Flight Itinerary"
                                description="Complete details of your selected flight"
                            />

                            <FlightDirectionCard
                                direction={offer.outbound}
                                title="Outbound Flight"
                                date={search.departureDate}
                            />
                        </div>

                        {/* Return */}
                        {offer.inbound && (
                            <FlightDirectionCard
                                direction={offer.inbound}
                                title="Return Flight"
                                date={search.returnDate}
                            />
                        )}

                        {/* Airline information */}
                        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                            <SectionHeader
                                icon={Ticket}
                                title="Airline Information"
                                description="Airline details for your selected itinerary"
                            />

                            <div className="space-y-3">
                                {[
                                    ...offer.outbound.segments,
                                    ...(offer.inbound?.segments || []),
                                ].map((segment, index) => (
                                    <div
                                        key={`${segment.flight_number || "airline"}-${index}`}
                                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <AirlineLogo
                                                code={segment.marketing_carrier_code}
                                                name={getAirlineName(segment)}
                                                size={40}
                                            />

                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-bold text-slate-800">
                                                    {getAirlineName(segment)}
                                                </p>

                                                <p className="mt-1 text-[10px] text-slate-500">
                                                    {segment.marketing_carrier_code || ""}
                                                    {segment.flight_number
                                                        ? ` · ${segment.flight_number}`
                                                        : ""}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="shrink-0 text-[10px] font-semibold text-slate-500">
                                            {segment.departure_airport || "--"}
                                            {" → "}
                                            {segment.arrival_airport || "--"}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {offer.has_mixed_carriers && (
                                <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                                    <Info
                                        size={14}
                                        className="mr-2 inline"
                                    />
                                    This itinerary includes multiple
                                    operating or marketing carriers.
                                </div>
                            )}
                        </section>

                        {/* Baggage */}
                        <BaggageDetails bags={offer.bags} />

                        {/* Travelers */}
                        <TravelerDetails search={search} />

                        {/* Fare */}
                        <FareDetails
                            offer={offer}
                            passengerCount={passengerCount}
                        />

                        {/* Important information */}
                        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                            <SectionHeader
                                icon={Info}
                                title="Before You Continue"
                                description="Important information about your flight"
                            />

                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={16}
                                        className="mt-0.5 shrink-0 text-green-600"
                                    />

                                    <p className="text-xs leading-relaxed text-slate-600">
                                        Check that your departure and
                                        arrival airports match your travel
                                        plans.
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={16}
                                        className="mt-0.5 shrink-0 text-green-600"
                                    />

                                    <p className="text-xs leading-relaxed text-slate-600">
                                        Passenger names and travel document
                                        details should match the documents
                                        used for travel.
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={16}
                                        className="mt-0.5 shrink-0 text-green-600"
                                    />

                                    <p className="text-xs leading-relaxed text-slate-600">
                                        Review airline baggage allowances,
                                        cancellation rules, and change
                                        conditions before payment.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Booking Summary */}
                    <div className="min-w-0">
                        <BookingSummary
                            offer={offer}
                            search={search}
                            onContinue={handleContinue}
                            onBack={handleBack}
                        />
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Booking Bar */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-3 shadow-[0_-5px_25px_rgba(15,23,42,0.08)] lg:hidden">
                <div className="mx-auto flex max-w-[700px] items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="text-[10px] text-slate-500">
                            Total itinerary fare
                        </p>

                        <p className="truncate text-lg font-extrabold text-slate-900">
                            {formatPrice(
                                Number(offer.price.amount),
                                offer.price.currency
                            )}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleContinue}
                        className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-bold text-primary-foreground transition hover:bg-primary/90"
                    >
                        Continue
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </main>
    );
}
