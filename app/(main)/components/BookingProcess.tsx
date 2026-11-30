
import Link from "next/link";
import {
    Plane,
    Search,
    Scale,
    UserRoundPlus,
    Ticket,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        title: "Search",
        description: "Enter your route, dates and travelers.",
        icon: Search,
    },
    {
        title: "Compare",
        description: "Review fares and options.",
        icon: Scale,
    },
    {
        title: "Add Travelers",
        description: "Enter passenger details.",
        icon: UserRoundPlus,
    },
    {
        title: "Get Your E-Ticket",
        description: "Review your confirmation.",
        icon: Ticket,
    },
];

export default function BookingProcess() {
    return (
        <section className="w-full bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_2fr] lg:gap-8">

                {/* Left Content */}
                <div className="max-w-lg">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600">
                        <Plane size={17} className="-rotate-12" />
                        Booking Process
                    </div>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                        From Search to
                        <br />
                        E-Ticket in Four Steps
                    </h2>

                    <p className="mt-3 text-base text-slate-600 sm:text-lg">
                        Booking your flight is quick and easy.
                    </p>

                    <Link
                        href="/search-results"
                        className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#1677FF] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
                    >
                        Start Now
                        <ArrowRight size={17} />
                    </Link>
                </div>

                {/* Right Steps */}
                <div className="grid grid-cols-2 gap-6   lg:grid-cols-4 lg:gap-3">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.title}
                                className="relative flex flex-col items-center text-center"
                             >
                                {/* Icon */}
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#1677FF]">
                                    <Icon size={23} strokeWidth={2} />
                                </div>

                                {/* Title */}
                                <h3 className="mt-2 text-lg font-semibold text-slate-950">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-1 max-w-[170px] text-sm leading-5 text-slate-600">
                                    {step.description}
                                </p>

                                {/* Desktop Arrow */}
                                {index !== steps.length - 1 && (
                                    <ArrowRight
                                        size={21}
                                        strokeWidth={1.8}
                                        className="absolute -right-3 top-12 hidden -translate-y-1/2 text-[#1677FF] lg:block"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
