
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
};

const DEFAULT_FROM: Airport = {
    code: "DEL",
};

const DEFAULT_TO: Airport = {
    code: "DXB",
};

export default function FlightSearchBar() {
    const router = useRouter();

    const [tripType, setTripType] = useState<TripType>("oneway");

    const [from, setFrom] = useState(DEFAULT_FROM.code);
    const [to, setTo] = useState(DEFAULT_TO.code);

    const [departure, setDeparture] = useState("");
    const [returnDate, setReturnDate] = useState("");

    const [directFlights, setDirectFlights] = useState(false);

    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);

    const [travelClass, setTravelClass] = useState("Economy");

    const [travelersOpen, setTravelersOpen] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

const [today, setToday] = useState("");

useEffect(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    setToday(`${year}-${month}-${day}`);
}, []);
    const totalTravelers = adults + children + infants;

    const normalizedFrom = from.trim().toUpperCase();
    const normalizedTo = to.trim().toUpperCase();

    const validAirportCode = (code: string) =>
        /^[A-Z]{3}$/.test(code);

    const handleTripChange = (type: TripType) => {
        setTripType(type);

        if (type === "oneway") {
            setReturnDate("");
        }
    };

    const swapLocations = () => {
        setFrom(to);
        setTo(from);
    };

    const updateAirport = (
        type: "from" | "to",
        value: string
    ) => {
        const formatted = value
            .toUpperCase()
            .replace(/[^A-Z]/g, "")
            .slice(0, 3);

        if (type === "from") {
            setFrom(formatted);
        } else {
            setTo(formatted);
        }
    };

    const handleDepartureChange = (value: string) => {
        setDeparture(value);

        if (returnDate && value > returnDate) {
            setReturnDate("");
        }
    };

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

        router.push(`/ignav-results?${params.toString()}`);
    };

    const inputClass =
        "h-[54px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition-all duration-200 hover:border-primary focus:border-primary focus:ring-4 focus:ring-primary/10";

    const fieldLabel =
        "mb-2 block truncate text-[10px] font-bold uppercase tracking-[0.09em] text-slate-500 sm:text-[11px]";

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
                    onChange={(e) =>
                        setTravelClass(e.target.value)
                    }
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

    const airportInput = (
        type: "from" | "to",
        label: string,
        value: string
    ) => (
        <div className="min-w-0">
            <label className={fieldLabel}>
                {label}
            </label>

            <div className="relative">
                <Plane className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />

                <input
                    type="text"
                    value={value}
                    onChange={(e) =>
                        updateAirport(type, e.target.value)
                    }
                    placeholder="e.g. DEL"
                    maxLength={3}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={label}
                    className={`${inputClass} pl-10 uppercase tracking-wider`}
                />
            </div>

           <p className="mt-1 text-[10px] text-slate-400">
    Enter 3-letter airport code
</p>
        </div>
    );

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

    const directFlightCheckbox = (
        <label className="flex cursor-pointer items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-primary sm:px-4">
            <span className="text-xs font-medium text-slate-700">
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
    );

    const travelerSelector = (
        <div className="relative z-50 min-w-0">
            <label className={fieldLabel}>
                Travelers & Class
            </label>

            <button
                type="button"
                onClick={() =>
                    setTravelersOpen(!travelersOpen)
                }
                aria-expanded={travelersOpen}
                className={`${inputClass} flex items-center gap-2 text-left`}
            >
                <Users
                    size={17}
                    className="shrink-0 text-primary"
                />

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
            className="relative  bottom-20 w-full px-0 py-4 sm:py-5"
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

                            {airportInput("from", "From", from)}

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

                            {airportInput("to", "To", to)}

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
<div className="relative z-30 hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_12px_45px_rgba(15,23,42,0.10)] sm:p-5 lg:block  ">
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
        {airportInput("from", "From", from)}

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

        {airportInput("to", "To", to)}

        {dateInput("departure")}

        {tripType === "roundtrip" && dateInput("return")}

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
