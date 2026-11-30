
"use client";

import { useState } from "react";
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
    MapPin,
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

import AirportAutocomplete from "./flights/AirportAutocomplete";

type TripType = "oneway" | "roundtrip";

interface Airport {
    id: string;
    name: string;
    iata_code: string;
    type: string;
    city_name?: string;
    country_name?: string;
}

const DEFAULT_FROM: Airport = {
    id: "dubai-airport",
    name: "Dubai International Airport",
    iata_code: "DXB",
    type: "airport",
    city_name: "Dubai",
    country_name: "United Arab Emirates",
};

const DEFAULT_TO: Airport = {
    id: "london-heathrow",
    name: "Heathrow Airport",
    iata_code: "LHR",
    type: "airport",
    city_name: "London",
    country_name: "United Kingdom",
};

export default function FlightSearchBar() {
    const router = useRouter();

    const [tripType, setTripType] = useState<TripType>("oneway");

    const [from, setFrom] = useState<Airport | null>(DEFAULT_FROM);
    const [to, setTo] = useState<Airport | null>(DEFAULT_TO);

    const [departure, setDeparture] = useState("");
    const [returnDate, setReturnDate] = useState("");

    const [directFlights, setDirectFlights] = useState(false);

    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);

    const [travelClass, setTravelClass] = useState("Economy");
    const [travelersOpen, setTravelersOpen] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    const today = new Date().toLocaleDateString("en-CA");

    const totalTravelers = adults + children + infants;

    const swapLocations = () => {
        setFrom(to);
        setTo(from);
    };

    const handleTripChange = (type: TripType) => {
        setTripType(type);

        if (type === "oneway") {
            setReturnDate("");
        }
    };

    const handleSearch = () => {
        if (!from?.iata_code || !to?.iata_code) return;

        if (from.iata_code === to.iata_code || !departure || departure < today) {
            return;
        }

        if (
            tripType === "roundtrip" &&
            (!returnDate || returnDate < departure)
        ) {
            return;
        }

        const params = new URLSearchParams({
            tripType,
            segments: JSON.stringify([
                {
                    from: from.iata_code,
                    to: to.iata_code,
                    departure,
                    ...(tripType === "roundtrip"
                        ? { return: returnDate }
                        : {}),
                },
            ]),
            adults: String(adults),
            children: String(children),
            infants: String(infants),
            travelClass,
            ...(directFlights ? { direct: "true" } : {}),
        });

        setMobileDrawerOpen(false);
        setTravelersOpen(false);

        router.push(`/search-results?${params.toString()}`);
    };

    const isSearchDisabled =
        !from?.iata_code ||
        !to?.iata_code ||
        from.iata_code === to.iata_code ||
        !departure ||
        departure < today ||
        (tripType === "roundtrip" &&
            (!returnDate || returnDate < departure));

    const inputClass =
        "h-[54px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition-all duration-200 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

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
                        <p className="text-xs text-slate-500">{item.sub}</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            disabled={item.value <= item.min}
                            onClick={() => item.set(item.value - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <Minus size={14} />
                        </button>

                        <span className="w-4 text-center text-sm font-bold text-slate-800">
                            {item.value}
                        </span>

                        <button
                            type="button"
                            disabled={totalTravelers >= 9}
                            onClick={() => item.set(item.value + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                </div>
            ))}

            <div className="mt-3">
                <label className={fieldLabel}>Travel Class</label>

                <select
                    value={travelClass}
                    onChange={(e) => setTravelClass(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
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
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0878ff] text-sm font-semibold text-white transition hover:bg-blue-700"
            >
                <Check size={16} />
                Done
            </button>
        </div>
    );

    return (
        <section
            id="flight-search"
            className="relative bottom-8 w-full px-0 py-4 sm:py-5 w-full"
        >
            <div className="mx-auto w-full">

                {/* MOBILE SEARCH BAR */}
                <div className="rounded-full lg:hidden w-full">
                    <button
                        type="button"
                        onClick={() => setMobileDrawerOpen(true)}
                        className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white p-2 text-left shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition hover:border-blue-300"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0878ff] text-white">
                            <Search size={19} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-700">
                                Search Flights
                            </p>
                            <p className="truncate text-xs text-slate-500">
                                {from?.iata_code || "From"} → {to?.iata_code || "To"}
                            </p>
                        </div>
                    </button>
                </div>

                {/* MOBILE DRAWER */}
                <Drawer
                    swipeDirection="left"
                    open={mobileDrawerOpen}
                    onOpenChange={(open) => {
                        setMobileDrawerOpen(open);
                        if (!open) setTravelersOpen(false);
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
                            {/* TRIP TYPE */}
                            <div>
                                <label className={fieldLabel}>Trip Type</label>
                                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
                                    <button
                                        type="button"
                                        onClick={() => handleTripChange("oneway")}
                                        className={`flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition ${tripType === "oneway"
                                            ? "bg-[#0878ff] text-white shadow-sm"
                                            : "text-slate-600"
                                            }`}
                                    >
                                        <Plane size={15} />
                                        One Way
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleTripChange("roundtrip")}
                                        className={`flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition ${tripType === "roundtrip"
                                            ? "bg-[#0878ff] text-white shadow-sm"
                                            : "text-slate-600"
                                            }`}
                                    >
                                        <ArrowLeftRight size={15} />
                                        Round Trip
                                    </button>
                                </div>
                            </div>

                            {/* FROM */}
                            <div>
                                <label className={fieldLabel}>From</label>

                                <AirportAutocomplete
                                    label="From"
                                    value={from}
                                    onChange={setFrom}
                                    placeholder="Departure city or airport"
                                />
                            </div>

                            {/* SWAP */}
                            <div className="-my-2 flex justify-center">
                                <button
                                    type="button"
                                    onClick={swapLocations}
                                    aria-label="Swap locations"
                                    className="flex h-9 w-9 rotate-90 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[#0878ff] shadow-sm transition hover:bg-blue-600 hover:text-white"
                                >
                                    <ArrowLeftRight size={17} />
                                </button>
                            </div>

                            {/* TO */}
                            <div>
                                <label className={fieldLabel}>To</label>
                                <AirportAutocomplete
                                    label="To"
                                    value={to}
                                    onChange={setTo}
                                    placeholder="Destination city or airport"
                                />
                            </div>

                            {/* DEPARTURE */}
                            <div>
                                <label className={fieldLabel}>Departure Date</label>
                                <div className="relative">
                                    <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0878ff]" />
                                    <input
                                        type="date"
                                        value={departure}
                                        min={today}
                                        onChange={(e) => {
                                            setDeparture(e.target.value);
                                            if (returnDate && e.target.value > returnDate) {
                                                setReturnDate("");
                                            }
                                        }}
                                        className={`${inputClass} pl-9 pr-2`}
                                    />
                                </div>
                            </div>

                            {/* RETURN */}
                            {tripType === "roundtrip" && (
                                <div>
                                    <label className={fieldLabel}>Return Date</label>
                                    <div className="relative">
                                        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0878ff]" />
                                        <input
                                            type="date"
                                            value={returnDate}
                                            min={departure || today}
                                            onChange={(e) => setReturnDate(e.target.value)}
                                            className={`${inputClass} pl-9 pr-2`}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* TRAVELERS */}
                            <div>
                                <label className={fieldLabel}>Travelers & Class</label>
                                <button
                                    type="button"
                                    onClick={() => setTravelersOpen(!travelersOpen)}
                                    aria-expanded={travelersOpen}
                                    className={`${inputClass} flex items-center gap-2 text-left`}
                                >
                                    <Users size={17} className="shrink-0 text-[#0878ff]" />
                                    <span className="min-w-0 flex-1 truncate">
                                        {totalTravelers} Travelers, {travelClass}
                                    </span>
                                    <ChevronDown
                                        size={16}
                                        className={`shrink-0 text-slate-500 transition-transform ${travelersOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {travelersOpen && (
                                    <div className="mt-3">{travelerPanel}</div>
                                )}
                            </div>

                            {/* DIRECT FLIGHTS */}
                            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                                <span className="text-sm font-medium text-slate-700">
                                    Direct Flights Only
                                </span>
                                <input
                                    type="checkbox"
                                    checked={directFlights}
                                    onChange={(e) => setDirectFlights(e.target.checked)}
                                    className="h-4 w-4 accent-[#0878ff]"
                                />
                            </label>
                        </div>

                        <DrawerFooter className="shrink-0 border-t border-slate-200 bg-white p-4 sm:p-5">
                            <button
                                type="button"
                                onClick={handleSearch}
                                disabled={isSearchDisabled}
                                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0878ff] text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Search size={19} />
                                Search Flights
                            </button>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>

                {/* DESKTOP SEARCH FORM */}
                <div className="relative z-30 hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_12px_45px_rgba(15,23,42,0.10)] sm:p-5 lg:block lg:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        {/* TRIP TYPE */}
                        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
                            <button
                                type="button"
                                onClick={() => handleTripChange("oneway")}
                                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${tripType === "oneway"
                                    ? "bg-[#0878ff] text-white shadow-md shadow-blue-500/20"
                                    : "text-slate-600 hover:text-slate-900"
                                    }`}
                            >
                                <Plane size={16} />
                                One Way
                            </button>

                            <button
                                type="button"
                                onClick={() => handleTripChange("roundtrip")}
                                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${tripType === "roundtrip"
                                    ? "bg-[#0878ff] text-white shadow-md shadow-blue-500/20"
                                    : "text-slate-600 hover:text-slate-900"
                                    }`}
                            >
                                <ArrowLeftRight size={16} />
                                Round Trip
                            </button>
                        </div>

                        {/* DIRECT FLIGHTS */}
                        <label className="flex cursor-pointer items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-blue-300 sm:px-4">
                            <span className="text-xs font-medium text-slate-700">
                                Direct Flights Only
                            </span>
                            <input
                                type="checkbox"
                                checked={directFlights}
                                onChange={(e) => setDirectFlights(e.target.checked)}
                                className="h-4 w-4 accent-[#0878ff]"
                            />
                        </label>
                    </div>

                    <div
                        className={`relative z-30 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:items-end lg:gap-2 xl:gap-3 ${tripType === "roundtrip"
                            ? "lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_145px]"
                            : "lg:grid-cols-[minmax(0,1.05fr)_36px_minmax(0,1.05fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_150px]"
                            }`}
                    >
                        {/* FROM */}
                        <div className="min-w-0">
                            <label className={fieldLabel}>From</label>
                            <AirportAutocomplete
                                label="From"
                                value={from}
                                onChange={setFrom}
                                placeholder="Departure city"
                            />
                        </div>

                        {/* SWAP */}
                        <div className="flex items-center justify-center lg:pb-1">
                            <button
                                type="button"
                                onClick={swapLocations}
                                aria-label="Swap departure and destination"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[#0878ff] shadow-sm transition-all duration-300 hover:rotate-180 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                            >
                                <ArrowLeftRight size={17} />
                            </button>
                        </div>

                        {/* TO */}
                        <div className="min-w-0">
                            <label className={fieldLabel}>To</label>
                            <AirportAutocomplete
                                label="To"
                                value={to}
                                onChange={setTo}
                                placeholder="Destination city"
                            />
                        </div>

                        {/* DEPARTURE */}
                        <div className="min-w-0">
                            <label className={fieldLabel}>Departure</label>
                            <div className="relative">
                                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0878ff]" />
                                <input
                                    type="date"
                                    value={departure}
                                    min={today}
                                    onChange={(e) => {
                                        setDeparture(e.target.value);
                                        if (returnDate && e.target.value > returnDate) {
                                            setReturnDate("");
                                        }
                                    }}
                                    className={`${inputClass} pl-9 pr-2`}
                                />
                            </div>
                        </div>

                        {/* RETURN */}
                        {tripType === "roundtrip" && (
                            <div className="min-w-0">
                                <label className={fieldLabel}>Return</label>
                                <div className="relative">
                                    <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0878ff]" />
                                    <input
                                        type="date"
                                        value={returnDate}
                                        min={departure || today}
                                        onChange={(e) => setReturnDate(e.target.value)}
                                        className={`${inputClass} pl-9 pr-2`}
                                    />
                                </div>
                            </div>
                        )}

                        {/* TRAVELERS */}
                        <div className="relative z-50 min-w-0">
                            <label className={fieldLabel}>Travelers & Class</label>
                            <button
                                type="button"
                                onClick={() => setTravelersOpen(!travelersOpen)}
                                aria-expanded={travelersOpen}
                                className={`${inputClass} flex items-center gap-2 text-left`}
                            >
                                <Users size={17} className="shrink-0 text-[#0878ff]" />
                                <span className="min-w-0 flex-1 truncate">
                                    {totalTravelers} Travelers, {travelClass}
                                </span>
                                <ChevronDown
                                    size={16}
                                    className={`shrink-0 text-slate-500 transition-transform ${travelersOpen ? "rotate-180" : ""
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

                        {/* SEARCH BUTTON */}
                        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                            <label className={`${fieldLabel} invisible`}>Search</label>
                            <button
                                type="button"
                                onClick={handleSearch}
                                disabled={isSearchDisabled}
                                className="group flex h-[54px] w-full min-w-[145px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0878ff] px-4 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Search size={19} strokeWidth={2.5} />
                                <span>Search Flights</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
