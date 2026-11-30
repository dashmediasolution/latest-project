
import Link from "next/link";
import {
    Plane,
    ArrowRight,
} from "lucide-react";

const routes = [
    { from: "DXB", fromCity: "Dubai", to: "LHR", toCity: "London" },
    { from: "LHR", fromCity: "London", to: "JFK", toCity: "New York" },
    { from: "SIN", fromCity: "Singapore", to: "DXB", toCity: "Dubai" },
    { from: "AUH", fromCity: "Abu Dhabi", to: "CDG", toCity: "Paris" },
    { from: "DOH", fromCity: "Doha", to: "JFK", toCity: "New York" },
    { from: "FRA", fromCity: "Frankfurt", to: "SIN", toCity: "Singapore" },
];

export default function PopularRoutes() {
    return (
        <section className="w-full bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_2fr] lg:gap-10">

                {/* Left Content */}
                <div className="flex flex-col items-start">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e5efff] px-3 py-1.5 text-sm font-medium text-[#0878ff]">
                        <Plane size={17} className="-rotate-45" />
                        Popular Routes
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                        Explore Popular Routes
                    </h2>

                    <p className="mt-2 max-w-[400px] text-base leading-[24px] text-[#526078] sm:text-lg">
                        Discover the most searched flight routes
                        for your next adventure.
                    </p>

                    <Link
                        href="/popular-routes"
                        className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#0878ff] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0065df] hover:shadow-lg"
                    >
                        View All Routes
                        <ArrowRight size={17} />
                    </Link>
                </div>

                {/* Routes Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    {routes.map((route) => (
                        <Link
                            key={`${route.from}-${route.to}`}
                            href={`/search-results?origin=${route.from}&destination=${route.to}`}
                            className="group flex min-w-0 items-center justify-between gap-3 rounded-[15px] border border-gray-200 bg-white px-4 py-3 shadow-[0_1px_5px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0878ff]/40 hover:shadow-md sm:px-4"
                        >
                            {/* Departure */}
                            <div className="min-w-0 flex-1">
                                <h3 className="text-lg font-bold leading-5 text-[#111111]">
                                    {route.from}
                                </h3>
                                <p className="truncate text-sm leading-5 text-[#333333]">
                                    {route.fromCity}
                                </p>
                            </div>

                            {/* Flight Icon */}
                            <div className="flex shrink-0 items-center justify-center px-1 relative right-6">
                                <Plane
                                    size={23}
                                    strokeWidth={1.8}
                                    className="rotate-48 fill-[#0878ff] text-[#0878ff] transition-transform duration-300  "
                                />
                            </div>

                            {/* Destination */}
                            <div className="min-w-0 flex-1 pl-2">
                                <h3 className="text-lg font-bold leading-5 text-[#111111]">
                                    {route.to}
                                </h3>
                                <p className="truncate text-sm leading-5 text-[#333333]">
                                    {route.toCity}
                                </p>
                            </div>

                            {/* Arrow */}
                            <div className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#e5efff] text-[#0878ff] transition-all duration-300 group-hover:bg-[#0878ff] group-hover:text-white">
                                <ArrowRight size={15} />
                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}
