
"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Check,
    Plane,
    Sparkles,
} from "lucide-react";

const pricingItems = [
    "Airfare",
    "Taxes & Fees",
    "Service Fee",
];

export default function PricingSection() {
    return (
        <section className="w-full px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-gradient-to-br from-white via-blue-50/60 to-white p-4 sm:p-6 lg:p-7">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-100/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-blue-100/30 blur-3xl" />

                <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1.2fr_0.5fr] lg:gap-7">

                    {/* Image */}
                    <div className="group relative h-[210px] w-full overflow-hidden rounded-xl sm:h-[280px] lg:h-[280px]">
                        <Image
                            src="/images/plane.png"
                            alt="Airplane flying above the clouds"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 35vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                        {/* Image Badge */}
                        <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-lg">
                            <Plane className="h-4 w-4 fill-blue-600 text-blue-600" />

                            <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                                Travel Smarter
                            </span>
                        </div>
                    </div>

                    {/* Pricing Content */}
                    <div className="flex flex-col items-start px-0.5 lg:px-1">

                        {/* Badge */}
                        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                            <Plane className="h-3.5 w-3.5" />
                            Transparent Pricing
                        </div>

                        {/* Heading */}
                        <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[32px]">
                            How Our Pricing Works
                        </h2>

                        {/* Description */}
                        <p className="mt-3 max-w-[540px] text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                            At Vuelofare, the total price includes airfare,
                            taxes, and our service fee — so you know exactly
                            what you're paying for. You'll always receive a
                            full quote before payment.
                        </p>

                        {/* CTA */}
                        <Link
                            href="/about"
                            className="group mt-5 inline-flex items-center gap-2 rounded-full border border-blue-300 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-md"
                        >
                            Learn More

                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    {/* Pricing Breakdown Card */}
                    <div className="relative mt-8 flex min-h-[190px] flex-col justify-center rounded-2xl border border-blue-100 bg-blue-50/90 p-5 sm:mt-10 sm:p-6 lg:mt-12 lg:min-h-[190px]">

                        {/* Flight Path SVG */}
                        <div className="pointer-events-none absolute -top-[78px] right-33 w-[190px] sm:-top-[68px] sm:right-2 sm:w-[200px] md:-top-18 md:right-10 md:w-45 lg:-top-[78px] lg:right-10 lg:w-[195px]">
                            <Image
                                src="/images/planSVG.svg"
                                alt=""
                                width={200}
                                height={100}
                                className="h-auto w-full object-contain"
                            />
                        </div>

                        {/* Card Heading */}
                        <h3 className="relative z-10 border-b border-slate-300 pb-2 text-base font-bold text-slate-900">
                            Total Price Includes:
                        </h3>

                        {/* Pricing Items */}
                        <ul className="relative z-10 mt-4 space-y-3">
                            {pricingItems.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-2.5 text-sm font-medium text-slate-600"
                                >
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Check className="h-3.5 w-3.5 text-blue-600" strokeWidth={2.8} />
                                    </span>

                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
