
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Plane,
    ArrowRight,
} from "lucide-react";

const destinations = [
    {
        name: "Dubai",
        country: "UAE",
        code: "DXB",
        image: "/images/image1.png",
    },
    {
        name: "Singapore",
        country: "Singapore",
        code: "SIN",
        image: "/images/image2.png",
    },
    {
        name: "London",
        country: "UK",
        code: "LHR",
        image: "/images/image3.png",
    },
    {
        name: "Bali",
        country: "Indonesia",
        code: "DPS",
        image: "/images/image5.png",
    },
    {
        name: "Toronto",
        country: "Canada",
        code: "YYZ",
        image: "/images/image6.png",
    },
];

export default function TopDestinations() {
    const carouselRef = useRef<HTMLDivElement>(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [destinationUrls, setDestinationUrls] = useState<
        Record<string, string>
    >({});

    // Generate flight search URLs after client mount
    useEffect(() => {
        const departureDate = new Date();
        departureDate.setDate(departureDate.getDate() + 7);

        const formattedDate = [
            departureDate.getFullYear(),
            String(departureDate.getMonth() + 1).padStart(2, "0"),
            String(departureDate.getDate()).padStart(2, "0"),
        ].join("-");

        const urls: Record<string, string> = {};

        destinations.forEach((destination) => {
            const params = new URLSearchParams({
                tripType: "oneway",
                segments: JSON.stringify([
                    {
                        from: "DEL",
                        to: destination.code,
                        departure: formattedDate,
                    },
                ]),
                adults: "1",
                children: "0",
                infants: "0",
                travelClass: "economy",
                market: "IN",
            });

            urls[destination.code] =
                `/ignav-results?${params.toString()}`;
        });

        setDestinationUrls(urls);
    }, []);

    const scrollToDestination = (index: number) => {
        const container = carouselRef.current;
        if (!container) return;

        const cards = container.children;
        const target = cards[index] as HTMLElement | undefined;

        if (!target) return;

        container.scrollTo({
            left: target.offsetLeft - container.offsetLeft,
            behavior: "smooth",
        });

        setActiveIndex(index);
    };

    const handleNext = () => {
        const nextIndex =
            activeIndex >= destinations.length - 1
                ? 0
                : activeIndex + 1;

        scrollToDestination(nextIndex);
    };

    const handleScroll = () => {
        const container = carouselRef.current;
        if (!container) return;

        const cards = Array.from(
            container.children
        ) as HTMLElement[];

        let closestIndex = 0;
        let closestDistance = Infinity;

        cards.forEach((card, index) => {
            const distance = Math.abs(
                card.offsetLeft -
                    container.offsetLeft -
                    container.scrollLeft
            );

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setActiveIndex(closestIndex);
    };

    return (
        <section className="w-full bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-[1440px] rounded-[24px] bg-primary/5 p-5 sm:p-7 lg:px-6 lg:py-6">

                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.95fr_2fr] lg:gap-8">

                    {/* Left Content */}
                    <div className="flex flex-col items-start">

                        <div className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                            <Plane
                                size={19}
                                className="-rotate-45"
                            />
                            Top Destinations
                        </div>

                        <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                            Places Worth the Flight
                        </h2>

                        <p className="mt-2 max-w-[390px] text-base leading-[24px] text-slate-600 sm:text-lg">
                            From iconic cities to tropical escapes --
                            explore the world with ease.
                        </p>

                        <Link
                            href="/destinations"
                            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
                        >
                            Explore Destinations

                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                    {/* Right Carousel */}
                    <div className="min-w-0">

                        <div
                            ref={carouselRef}
                            onScroll={handleScroll}
                            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
                        >
                            {destinations.map((destination) => (
                                <Link
                                    key={destination.code}
                                    href={
                                        destinationUrls[destination.code] || "#"
                                    }
                                    aria-label={`Search flights from Delhi to ${destination.name}`}
                                    className="group relative h-[260px] w-[78%] shrink-0 snap-start overflow-hidden rounded-[22px] bg-slate-300 sm:h-[290px] sm:w-[calc((100%-16px)/2)] lg:h-[292px] lg:w-[calc((100%-48px)/4)]"
                                >
                                    <Image
                                        src={destination.image}
                                        alt={`${destination.name}, ${destination.country}`}
                                        fill
                                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 20vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-4">
                                        <h3 className="text-xl font-bold text-white sm:text-[22px]">
                                            {destination.name}
                                        </h3>

                                        <p className="mt-0.5 text-sm font-medium text-white/90 sm:text-base">
                                            {destination.country}
                                        </p>
                                    </div>

                                    <div className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <ArrowRight size={16} />
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Carousel Controls */}
                        <div className="mt-4 flex items-center justify-center gap-4 sm:justify-end">

                            <div className="flex items-center gap-1.5">
                                {destinations.map((destination, index) => (
                                    <button
                                        key={destination.code}
                                        type="button"
                                        onClick={() => scrollToDestination(index)}
                                        aria-label={`Go to ${destination.name}`}
                                        aria-current={
                                            activeIndex === index
                                                ? "true"
                                                : undefined
                                        }
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            activeIndex === index
                                                ? "w-7 bg-primary"
                                                : "w-2 bg-primary/20 hover:bg-primary/60"
                                        }`}
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Next destination"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-md"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
