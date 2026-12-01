
import Link from "next/link";
import {
    ArrowRight,
    Plane,
    Globe2,
    Headphones,
    Star,
    ShieldCheck,
    HeartHandshake,
    Compass,
    CheckCircle2,
    Clock3,
    Wallet,
    Users,
    Sparkles,
    Ticket,
} from "lucide-react";

const stats = [
    {
        icon: Plane,
        value: "5M+",
        label: "Happy Travelers",
    },
    {
        icon: Globe2,
        value: "150+",
        label: "Destinations",
    },
    {
        icon: Headphones,
        value: "24/7",
        label: "Customer Support",
    },
    {
        icon: Star,
        value: "99%",
        label: "Customer Satisfaction",
    },
];

const benefits = [
    {
        icon: CheckCircle2,
        title: "Best Price Guarantee",
        description: "Explore competitive flight options that suit your budget.",
    },
    {
        icon: Headphones,
        title: "24/7 Travel Support",
        description: "Get assistance whenever you need help with your journey.",
    },
    {
        icon: Clock3,
        title: "Easy & Secure Booking",
        description: "A simple booking experience with support at every step.",
    },
    {
        icon: Wallet,
        title: "Flexible Travel Options",
        description: "Find flight options that match your plans and preferences.",
    },
];

const values = [
    {
        icon: HeartHandshake,
        title: "Customer First",
        description:
            "Your travel needs come first. We focus on understanding your plans and making your experience easier.",
    },
    {
        icon: ShieldCheck,
        title: "Travel with Confidence",
        description:
            "We believe in clear communication, reliable assistance, and helping you make informed travel decisions.",
    },
    {
        icon: Compass,
        title: "Explore More",
        description:
            "Discover new destinations, experience different cultures, and make every journey memorable.",
    },
];

export default function AboutUsPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-white">

            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-primary/5">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-primary/10" />
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-primary/10" />
                <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

                <div className="relative mx-auto flex min-h-[260px] max-w-[1200px] items-center px-4 py-14 sm:px-6 lg:min-h-[310px] lg:px-8">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1.5 text-xs font-bold text-primary">
                            <Plane size={14} />
                            ABOUT US
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-5xl">
                            Your Trusted Travel Partner
                            <span className="mt-2 block text-primary">
                                for a Better Journey.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                            Making travel planning simpler, more accessible,
                            and more enjoyable. We help bring your travel
                            plans closer to reality.
                        </p>
                    </div>

                    <div className="absolute bottom-5 right-8 hidden h-36 w-36 items-center justify-center rounded-full border border-primary/15 bg-white/60 text-primary/20 lg:flex">
                        <Plane size={76} strokeWidth={1} className="-rotate-12" />
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                            <Sparkles size={14} />
                            OUR STORY
                        </div>

                        <h2 className="max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                            Turning Travel Dreams
                            <span className="text-primary"> Into Reality</span>
                        </h2>

                        <p className="mt-5 text-base leading-8 text-slate-600">
                            We believe travel is about more than reaching
                            a destination. It is about discovering new
                            places, experiencing different cultures, and
                            creating memories that last a lifetime.
                        </p>

                        <p className="mt-4 text-base leading-8 text-slate-600">
                            Our goal is to make flight searching and travel
                            planning straightforward. From exploring flight
                            options to getting assistance with your booking,
                            we aim to make every step easier.
                        </p>

                        <p className="mt-4 text-base leading-8 text-slate-600">
                            Whether you are travelling for business, visiting
                            loved ones, or planning your next adventure, we
                            are here to help you move forward with confidence.
                        </p>

                        <Link
                            href="/"
                            className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90"
                        >
                            Explore Flights
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    {/* CSS-based visual instead of an image */}
                    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/10 via-slate-50 to-primary/20 p-6 sm:min-h-[390px]">
                        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-primary/15" />
                        <div className="absolute -bottom-16 -left-12 h-56 w-56 rounded-full border border-primary/15" />

                        <div className="relative w-full max-w-sm rounded-2xl border border-white bg-white/90 p-6 shadow-xl shadow-primary/10 backdrop-blur-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Plane size={23} />
                                </div>

                                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                                    Your next adventure
                                </span>
                            </div>

                            <p className="mt-7 text-sm font-semibold text-slate-500">
                                THE WORLD IS WAITING
                            </p>

                            <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                                Travel beyond
                                <span className="block text-primary">the ordinary.</span>
                            </h3>

                            <div className="my-6 flex items-center gap-3">
                                <div className="h-px flex-1 bg-primary/20" />
                                <Globe2 size={22} className="text-primary" />
                                <div className="h-px flex-1 bg-primary/20" />
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                {["Discover", "Experience", "Explore"].map((item) => (
                                    <div
                                        key={item}
                                        className="rounded-lg bg-primary/5 px-2 py-3 text-center text-xs font-bold text-primary"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-600">
                                <CheckCircle2 size={17} className="text-primary" />
                                Your journey starts here
                            </div>
                        </div>

                        <div className="absolute left-4 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-lg sm:left-8">
                            <Globe2 size={23} />
                        </div>

                        <div className="absolute bottom-5 right-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-lg sm:right-8">
                            <Ticket size={22} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="mx-auto max-w-[1200px] px-4 pb-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-3 rounded-2xl bg-primary/5 p-4 sm:grid-cols-4 sm:gap-0 sm:p-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className={`flex items-center gap-3 p-3 sm:justify-center sm:px-4 ${
                                    index < 2 ? "border-b border-primary/10 sm:border-b-0" : ""
                                } ${
                                    index % 2 === 0
                                        ? "sm:border-r sm:border-primary/15"
                                        : ""
                                }`}
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Icon size={22} />
                                </div>

                                <div>
                                    <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                                        {stat.value}
                                    </p>

                                    <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-gradient-to-b from-white to-primary/5 py-14 lg:py-20">
                <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                                <Star size={14} />
                                WHY CHOOSE US
                            </div>

                            <h2 className="max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                                More Than Just
                                <span className="text-primary"> a Booking</span>
                            </h2>

                            <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
                                We want to make your travel experience smooth,
                                simple, and stress-free. From finding flight
                                options to getting assistance, we are focused
                                on helping you travel with confidence.
                            </p>

                            <div className="mt-7 space-y-5">
                                {benefits.map((benefit) => {
                                    const Icon = benefit.icon;

                                    return (
                                        <div
                                            key={benefit.title}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                                                <Icon size={17} />
                                            </div>

                                            <div>
                                                <h3 className="text-base font-bold text-slate-900">
                                                    {benefit.title}
                                                </h3>

                                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                                    {benefit.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <Link
                                href="/"
                                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
                            >
                                Start Exploring
                                <ArrowRight size={17} />
                            </Link>
                        </div>

                        {/* Destination-inspired CSS composition */}
                        <div className="relative grid min-h-[350px] grid-cols-2 gap-3 sm:min-h-[400px]">
                            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-primary to-primary/70 p-5 text-white shadow-lg">
                                <Globe2 size={32} />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                                        Discover
                                    </p>
                                    <h3 className="mt-2 text-2xl font-extrabold">
                                        New Places
                                    </h3>
                                </div>
                            </div>

                            <div className="flex flex-col justify-between rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                                <Plane size={32} className="text-primary" />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                                        Experience
                                    </p>
                                    <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
                                        New Journeys
                                    </h3>
                                </div>
                            </div>

                            <div className="col-span-2 flex items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-6">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                                        Your next destination
                                    </p>
                                    <h3 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
                                        The world is yours to explore.
                                    </h3>
                                </div>

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                                    <Compass size={27} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="mb-9">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                        <HeartHandshake size={14} />
                        OUR VALUES
                    </div>

                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Our Commitment
                        <span className="text-primary"> to You</span>
                    </h2>

                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                        We are driven by a simple mission: to make travel
                        accessible, affordable, and enjoyable for everyone.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {values.map((value) => {
                        const Icon = value.icon;

                        return (
                            <div
                                key={value.title}
                                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                                    {value.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {value.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-[1200px] px-4 pb-12 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-8 text-white sm:px-8 lg:px-10">
                    <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="absolute -right-5 -top-12 h-48 w-48 rounded-full border border-white/10" />

                    <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-white/80">
                                <Plane size={19} />
                                <span className="text-xs font-bold uppercase tracking-widest">
                                    Your journey starts here
                                </span>
                            </div>

                            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                                Let’s Plan Your Next Adventure Together
                            </h2>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">
                                Book your flight today and experience travel
                                planning with confidence.
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-primary transition hover:bg-white/90"
                        >
                            Book a Flight
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
