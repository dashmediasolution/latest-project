
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Plane,
    ArrowLeftRight,
    CalendarDays,
    Users,
    ChevronDown,
    Search,
    Plus,
    Minus,
    Check,
    X,
    Loader2,
    MapPin,
} from "lucide-react";

import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer";

type TripType = "oneway" | "roundtrip";

type Airport = {
    code: string;
    name: string;
    city: string;
    country: string;
};

const DEFAULT_FROM: Airport = {
    code: "DEL",
    name: "Indira Gandhi International Airport",
    city: "Delhi",
    country: "India",
};

const DEFAULT_TO: Airport = {
    code: "DXB",
    name: "Dubai International Airport",
    city: "Dubai",
    country: "United Arab Emirates",
};

export default function FlightSearchBar() {
    const router = useRouter();

    // Trip details
    const [tripType, setTripType] = useState<TripType>("oneway");

    // Selected airport codes
    const [from, setFrom] = useState(DEFAULT_FROM.code);
    const [to, setTo] = useState(DEFAULT_TO.code);

    // Airport input values
    const [fromQuery, setFromQuery] = useState(
        `${DEFAULT_FROM.city} (${DEFAULT_FROM.code})`
    );

    const [toQuery, setToQuery] = useState(
        `${DEFAULT_TO.city} (${DEFAULT_TO.code})`
    );

    // Airport autocomplete
    const [activeAirport, setActiveAirport] =
        useState<"from" | "to" | null>(null);

    const [airportSuggestions, setAirportSuggestions] =
        useState<Airport[]>([]);

    const [airportLoading, setAirportLoading] = useState(false);

    // Dates
    const [departure, setDeparture] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [today, setToday] = useState("");

    // Other search options
    const [directFlights, setDirectFlights] = useState(false);

    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);

    const [travelClass, setTravelClass] = useState("Economy");

    const [travelersOpen, setTravelersOpen] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    // Current date
    useEffect(() => {
        const currentDate = new Date();

        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, "0");
        const day = String(currentDate.getDate()).padStart(2, "0");

        setToday(`${year}-${month}-${day}`);
    }, []);

    // Airport search query
    const activeQuery =
        activeAirport === "from"
            ? fromQuery
            : activeAirport === "to"
                ? toQuery
                : "";

    // Airport autocomplete API
    useEffect(() => {
        if (!activeAirport || activeQuery.trim().length < 3) {
            setAirportSuggestions([]);
            setAirportLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                setAirportLoading(true);

                const response = await fetch(
                    `/api/ignav/airports?query=${encodeURIComponent(
                        activeQuery.trim()
                    )}`,
                    {
                        method: "GET",
                        signal: controller.signal,
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    throw new Error("Airport search failed");
                }

                const data = await response.json();

                setAirportSuggestions(
                    data.success && Array.isArray(data.airports)
                        ? data.airports
                        : []
                );
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Airport search error:", error);
                    setAirportSuggestions([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setAirportLoading(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [activeQuery, activeAirport]);

    // Passenger count
    const totalTravelers = adults + children + infants;

    const normalizedFrom = from.trim().toUpperCase();
    const normalizedTo = to.trim().toUpperCase();

    const validAirportCode = (code: string) =>
        /^[A-Z]{3}$/.test(code);

    // Change trip type
    const handleTripChange = (type: TripType) => {
        setTripType(type);

        if (type === "oneway") {
            setReturnDate("");
        }
    };

    // Update airport input
    const updateAirport = (
        type: "from" | "to",
        value: string
    ) => {
        if (type === "from") {
            setFromQuery(value);
            setFrom("");
        } else {
            setToQuery(value);
            setTo("");
        }

        setAirportSuggestions([]);
        setActiveAirport(type);
    };

    // Select airport suggestion
    const selectAirport = (
        type: "from" | "to",
        airport: Airport
    ) => {
        if (type === "from") {
            setFrom(airport.code.toUpperCase());
            setFromQuery(`${airport.city} (${airport.code})`);
        } else {
            setTo(airport.code.toUpperCase());
            setToQuery(`${airport.city} (${airport.code})`);
        }

        setAirportSuggestions([]);
        setActiveAirport(null);
    };

    // Swap airports
    const swapLocations = () => {
        const previousFrom = from;
        const previousTo = to;

        const previousFromQuery = fromQuery;
        const previousToQuery = toQuery;

        setFrom(previousTo);
        setTo(previousFrom);

        setFromQuery(previousToQuery);
        setToQuery(previousFromQuery);

        setAirportSuggestions([]);
        setActiveAirport(null);
    };

    // Departure date
    const handleDepartureChange = (value: string) => {
        setDeparture(value);

        if (returnDate && value > returnDate) {
            setReturnDate("");
        }
    };

    // Search validation
    const isSearchDisabled =
        !today ||
        !validAirportCode(normalizedFrom) ||
        !validAirportCode(normalizedTo) ||
        normalizedFrom === normalizedTo ||
        !departure ||
        departure < today ||
        infants > adults ||
        totalTravelers > 9 ||
        (tripType === "roundtrip" &&
            (!returnDate || returnDate < departure));

    // Flight search
    const handleSearch = () => {
        if (isSearchDisabled) return;

        const cabinClassMap: Record<string, string> = {
            Economy: "economy",
            "Premium Economy": "premium_economy",
            Business: "business",
            First: "first",
        };

        const params = new URLSearchParams({
            tripType,
            segments: JSON.stringify([
                {
                    from: normalizedFrom,
                    to: normalizedTo,
                    departure,
                    ...(tripType === "roundtrip"
                        ? { return: returnDate }
                        : {}),
                },
            ]),
            adults: String(adults),
            children: String(children),
            infants: String(infants),
            travelClass: cabinClassMap[travelClass] || "economy",
            market: "IN",
            ...(directFlights ? { direct: "true" } : {}),
        });

        setMobileDrawerOpen(false);
        setTravelersOpen(false);
        setActiveAirport(null);

        router.push(`/ignav-results?${params.toString()}`);
    };

    // Common styles
    const inputClass =
        "h-[54px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition-all duration-200 hover:border-primary focus:border-primary focus:ring-4 focus:ring-primary/10";

    const fieldLabel =
        "mb-2 block truncate text-[10px] font-bold uppercase tracking-[0.09em] text-slate-500 sm:text-[11px]";

    // Passenger types
    const passengerTypes = [
        {
            label: "Adults",
            sub: "12+ years",
            value: adults,
            set: setAdults,
            min: 1,
        },
        {
            label: "Children",
            sub: "2–11 years",
            value: children,
            set: setChildren,
            min: 0,
        },
        {
            label: "Infants",
            sub: "Under 2 years",
            value: infants,
            set: setInfants,
            min: 0,
        },
    ];

    // Travelers and class panel
    const travelerPanel = (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
            {passengerTypes.map((item) => (
                <div
                    key={item.label}
                    className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0"
                >
                    <div>
                        <p className="text-sm font-semibold text-slate-800">
                            {item.label}
                        </p>

                        <p className="text-xs text-slate-500">
                            {item.sub}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            disabled={item.value <= item.min}
                            onClick={() =>
                                item.set(Math.max(item.min, item.value - 1))
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <Minus size={14} />
                        </button>

                        <span className="w-4 text-center text-sm font-bold text-slate-800">
                            {item.value}
                        </span>

                        <button
                            type="button"
                            disabled={totalTravelers >= 9}
                            onClick={() =>
                                item.set(item.value + 1)
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                </div>
            ))}

            <div className="mt-3">
                <label className={fieldLabel}>
                    Travel Class
                </label>

                <select
                    value={travelClass}
                    onChange={(e) => setTravelClass(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                >
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                    <option>First</option>
                </select>
            </div>

            <button
                type="button"
                onClick={() => setTravelersOpen(false)}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
                <Check size={16} />
                Done
            </button>
        </div>
    );

    // Airport autocomplete input
    const airportInput = (
        type: "from" | "to",
        label: string
    ) => {
        const value =
            type === "from" ? fromQuery : toQuery;

        const isActive = activeAirport === type;

        return (
            <div className="relative min-w-0">
                <label className={fieldLabel}>
                    {label}
                </label>

                <div className="relative">
                    <Plane className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-primary" />

                    <input
                        type="text"
                        value={value}
                        onChange={(e) =>
                            updateAirport(type, e.target.value)
                        }
                        onFocus={() => setActiveAirport(type)}
                        placeholder="Enter city or airport"
                        autoComplete="off"
                        spellCheck={false}
                        aria-label={label}
                        aria-expanded={isActive && value.length >= 3}
                        className={`${inputClass} pl-10`}
                    />

                    {isActive && value.trim().length >= 3 && (
                        <div className="absolute left-0 right-0 top-full z-[200] mt-2 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">

                            {airportLoading && (
                                <div className="flex items-center gap-2 p-3 text-sm text-slate-500">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Searching airports...
                                </div>
                            )}

                            {!airportLoading &&
                                airportSuggestions.length === 0 && (
                                    <p className="p-3 text-sm text-slate-500">
                                        No airports found.
                                    </p>
                                )}

                            {!airportLoading &&
                                airportSuggestions.map((airport) => (
                                    <button
                                        key={`${airport.code}-${airport.name}`}
                                        type="button"
                                        onMouseDown={(e) =>
                                            e.preventDefault()
                                        }
                                        onClick={() =>
                                            selectAirport(type, airport)
                                        }
                                        className="flex w-full items-center justify-between gap-3 rounded-lg p-3 text-left transition hover:bg-slate-50"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <MapPin size={17} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-slate-800">
                                                    {airport.city}
                                                </p>

                                                <p className="truncate text-xs text-slate-500">
                                                    {airport.name}, {airport.country}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="shrink-0 rounded-md bg-primary/10 px-2.5 py-1.5 text-sm font-bold text-primary">
                                            {airport.code}
                                        </span>
                                    </button>
                                ))}
                        </div>
                    )}
                </div>

                <p className="mt-1 text-[10px] text-slate-400">
                    Type at least 3 characters to search airports
                </p>
            </div>
        );
    };

    // Date input
    const dateInput = (
        type: "departure" | "return"
    ) => {
        const isDeparture = type === "departure";

        return (
            <div className="min-w-0">
                <label className={fieldLabel}>
                    {isDeparture ? "Departure" : "Return"}
                </label>

                <div className="relative">
                    <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />

                    <input
                        type="date"
                        value={isDeparture ? departure : returnDate}
                        min={isDeparture ? today : departure || today}
                        onChange={(e) =>
                            isDeparture
                                ? handleDepartureChange(e.target.value)
                                : setReturnDate(e.target.value)
                        }
                        className={`${inputClass} pl-9 pr-2`}
                    />
                </div>
            </div>
        );
    };

    // Trip type selector
    const tripTypeSelector = (
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
            <button
                type="button"
                onClick={() => handleTripChange("oneway")}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                    tripType === "oneway"
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "text-slate-600 hover:text-slate-900"
                }`}
            >
                <Plane size={16} />
                One Way
            </button>

            <button
                type="button"
                onClick={() => handleTripChange("roundtrip")}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                    tripType === "roundtrip"
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "text-slate-600 hover:text-slate-900"
                }`}
            >
                <ArrowLeftRight size={16} />
                Round Trip
            </button>
        </div>
    );

    // Direct flight checkbox
    const directFlightCheckbox = (
        <label className="flex cursor-pointer items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-primary sm:px-4">
            <span className="text-xs font-medium text-slate-700">
                Direct Flights Only
            </span>

            <input
                type="checkbox"
                checked={directFlights}
                onChange={(e) => setDirectFlights(e.target.checked)}
                className="h-4 w-4 accent-primary"
            />
        </label>
    );

    // Travelers selector
    const travelerSelector = (
        <div className="relative z-50 min-w-0">
            <label className={fieldLabel}>
                Travelers & Class
            </label>

            <button
                type="button"
                onClick={() => setTravelersOpen(!travelersOpen)}
                aria-expanded={travelersOpen}
                className={`${inputClass} flex items-center gap-2 text-left`}
            >
                <Users size={17} className="shrink-0 text-primary" />

                <span className="min-w-0 flex-1 truncate">
                    {totalTravelers} Travelers, {travelClass}
                </span>

                <ChevronDown
                    size={16}
                    className={`shrink-0 text-slate-500 transition-transform ${
                        travelersOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {travelersOpen && (
                <>
                    <button
                        type="button"
                        aria-label="Close travelers dropdown"
                        onClick={() => setTravelersOpen(false)}
                        className="fixed inset-0 z-40 cursor-default"
                    />

                    <div className="absolute right-0 top-full z-[100] mt-3 w-full min-w-[280px] rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_15px_40px_rgba(15,23,42,0.16)] sm:min-w-[310px]">
                        {travelerPanel}
                    </div>
                </>
            )}
        </div>
    );

    // Search button
    const searchButton = (
        <button
            type="button"
            onClick={handleSearch}
            disabled={isSearchDisabled}
            className="group flex h-[54px] w-full min-w-[145px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
            <Search size={19} strokeWidth={2.5} />
            <span>Search Flights</span>
        </button>
    );

    return (
        <section
            id="flight-search"
            className="relative bottom-20 w-full px-0 py-4 sm:py-5"
        >
            <div className="mx-auto w-full">

                {/* Mobile Search Button */}
                <div className="w-full rounded-full lg:hidden">
                    <button
                        type="button"
                        onClick={() => setMobileDrawerOpen(true)}
                        className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white p-2 text-left shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition hover:border-primary"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Search size={19} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-700">
                                Search Flights
                            </p>

                            <p className="truncate text-xs text-slate-500">
                                {normalizedFrom || "From"} → {normalizedTo || "To"}
                            </p>
                        </div>
                    </button>
                </div>

                {/* Mobile Drawer */}
                <Drawer
                    swipeDirection="left"
                    open={mobileDrawerOpen}
                    onOpenChange={(open) => {
                        setMobileDrawerOpen(open);

                        if (!open) {
                            setTravelersOpen(false);
                            setActiveAirport(null);
                            setAirportSuggestions([]);
                        }
                    }}
                >
                    <DrawerContent>
                        <DrawerHeader className="flex shrink-0 flex-row items-center justify-between border-b border-slate-200 px-4 py-4 text-left sm:px-5">
                            <div>
                                <DrawerTitle className="text-lg font-bold text-slate-900">
                                    Search Flights
                                </DrawerTitle>

                                <DrawerDescription className="mt-1 text-xs text-slate-500">
                                    Find your next destination
                                </DrawerDescription>
                            </div>

                            <button
                                type="button"
                                onClick={() => setMobileDrawerOpen(false)}
                                aria-label="Close flight search"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                            >
                                <X size={20} />
                            </button>
                        </DrawerHeader>

                        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5">
                            <div>
                                <label className={fieldLabel}>
                                    Trip Type
                                </label>
                                {tripTypeSelector}
                            </div>

                            {airportInput("from", "From")}

                            <div className="-my-2 flex justify-center">
                                <button
                                    type="button"
                                    onClick={swapLocations}
                                    aria-label="Swap locations"
                                    className="flex h-9 w-9 rotate-90 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-sm transition hover:bg-primary hover:text-primary-foreground"
                                >
                                    <ArrowLeftRight size={17} />
                                </button>
                            </div>

                            {airportInput("to", "To")}

                            {dateInput("departure")}

                            {tripType === "roundtrip" &&
                                dateInput("return")}

                            {travelerSelector}

                            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                                <span className="text-sm font-medium text-slate-700">
                                    Direct Flights Only
                                </span>

                                <input
                                    type="checkbox"
                                    checked={directFlights}
                                    onChange={(e) =>
                                        setDirectFlights(e.target.checked)
                                    }
                                    className="h-4 w-4 accent-primary"
                                />
                            </label>
                        </div>

                        <DrawerFooter className="shrink-0 border-t border-slate-200 bg-white p-4 sm:p-5">
                            {searchButton}
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>

                {/* Desktop Search Form */}
                <div className="relative z-30 hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_12px_45px_rgba(15,23,42,0.10)] sm:p-5 lg:block">

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        {tripTypeSelector}
                        {directFlightCheckbox}
                    </div>

                    <div
                        className={`relative z-30 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:gap-3 ${
                            tripType === "roundtrip"
                                ? "lg:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_150px]"
                                : "lg:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_150px]"
                        }`}
                    >
                        {airportInput("from", "From")}

                        {/* Swap Button */}
                        <div className="flex justify-center pt-[30px]">
                            <button
                                type="button"
                                onClick={swapLocations}
                                aria-label="Swap departure and destination"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-sm transition-all duration-300 hover:rotate-180 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                            >
                                <ArrowLeftRight size={17} />
                            </button>
                        </div>

                        {airportInput("to", "To")}

                        {dateInput("departure")}

                        {tripType === "roundtrip" &&
                            dateInput("return")}

                        {travelerSelector}

                        {/* Search Button */}
                        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                            <label className={`${fieldLabel} invisible`}>
                                Search
                            </label>
                            {searchButton}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
