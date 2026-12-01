
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plane, ArrowRight } from "lucide-react";

const routes = [
    { from: "DXB", fromCity: "Dubai", to: "LHR", toCity: "London" },
    { from: "LHR", fromCity: "London", to: "JFK", toCity: "New York" },
    { from: "SIN", fromCity: "Singapore", to: "DXB", toCity: "Dubai" },
    { from: "AUH", fromCity: "Abu Dhabi", to: "CDG", toCity: "Paris" },
    { from: "DOH", fromCity: "Doha", to: "JFK", toCity: "New York" },
    { from: "FRA", fromCity: "Frankfurt", to: "SIN", toCity: "Singapore" },
];

export default function PopularRoutes() {
    const router = useRouter();

   
const handleRouteSearch = (route: (typeof routes)[number]) => {
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + 7);

    const formattedDate = [
        departureDate.getFullYear(),
        String(departureDate.getMonth() + 1).padStart(2, "0"),
        String(departureDate.getDate()).padStart(2, "0"),
    ].join("-");

    const params = new URLSearchParams({
        tripType: "oneway",
        segments: JSON.stringify([
            {
                from: route.from,
                to: route.to,
                departure: formattedDate,
            },
        ]),
        adults: "1",
        children: "0",
        infants: "0",
        travelClass: "economy",
        market: "IN",
    });

    router.push(`/ignav-results?${params.toString()}`);
};


    return (
        <section className="w-full bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-7 lg:grid-cols-[0.85fr_2fr] lg:gap-12">

                {/* Left Content */}
                <div className="flex flex-col items-start">
                    <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#005049]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#005049] sm:text-sm">
                        <Plane size={15} className="-rotate-45" />
                        Popular Routes
                    </span>

                    <h2 className="max-w-md text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
                        Explore Popular Routes
                    </h2>

                    <p className="mt-2 max-w-[400px] text-sm leading-6 text-slate-600 sm:text-base">
                        Discover the most searched flight routes for your next adventure.
                    </p>

                 
                </div>

                {/* Routes Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {routes.map((route) => (
                        <button
                            key={`${route.from}-${route.to}`}
                            type="button"
                            onClick={() => handleRouteSearch(route)}
                            aria-label={`Search flights from ${route.fromCity} to ${route.toCity}`}
                            className="group flex w-full min-w-0 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3.5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#005049]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005049] sm:gap-3 sm:px-4 sm:py-4"
                        >
                            {/* Departure */}
                            <div className="min-w-0 flex-1">
                                <h3 className="text-base font-bold leading-5 text-slate-950 sm:text-lg">
                                    {route.from}
                                </h3>
                                <p className="truncate text-xs text-slate-500 sm:text-sm">
                                    {route.fromCity}
                                </p>
                            </div>

                            {/* Flight Icon */}
                            <div className="flex shrink-0 items-center justify-center">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005049]/[0.07] transition-all duration-300 group-hover:bg-[#005049]">
                                    <Plane
                                        size={17}
                                        strokeWidth={1.8}
                                        className="rotate-45 text-[#005049] transition-colors duration-300 group-hover:text-white"
                                    />
                                </div>
                            </div>

                            {/* Destination */}
                            <div className="min-w-0 flex-1">
                                <h3 className="text-base font-bold leading-5 text-slate-950 sm:text-lg">
                                    {route.to}
                                </h3>
                                <p className="truncate text-xs text-slate-500 sm:text-sm">
                                    {route.toCity}
                                </p>
                            </div>

                            {/* Arrow */}
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-all duration-300 group-hover:bg-[#005049] group-hover:text-white">
                                <ArrowRight size={14} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
