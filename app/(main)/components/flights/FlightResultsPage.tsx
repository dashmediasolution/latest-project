
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";

import type {
    FlightOffer,
    FlightSearchInput,
    FlightSearchResponse,
    DuffelMeta,
    FlightSort,
    FlightFiltersState,
} from "@/lib/flights/types";
import {
    getOfferDuration,
    getOfferPrice,
    getOperatingAirline,
 } from "@/lib/flights/utils";

import FlightResultsHeader from "./FlightResultsHeader";
import FlightSearchSummary from "./FlightSearchSummary";
import FlightFilters from "./FlightFilters";
import FlightSortBar from "./FlightSortBar";
import FlightCard from "./FlightCard";
import FlightSkeleton from "./FlightSkeleton";
import FlightPagination from "./FlightPagination";
import {
    FlightEmptyState,
    FlightErrorState,
} from "./FlightEmptyState";

const initialFilters: FlightFiltersState = {
    stops: "all",
    minPrice: 0,
    maxPrice: 0,
    airlines: [],
    departureTime: "all",
    arrivalTime: "all",
};

function getTimeBucket(date: string) {
    const match = date.match(/T(\d{2}):/);

    if (!match) return "night";

    const hour = Number(match[1]);

    if (hour >= 5 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 21) return "evening";

    return "night";
}

function getSearchInput(
    query: string
): FlightSearchInput | null {
    try {
        const params = new URLSearchParams(query);

        const segments = JSON.parse(
            params.get("segments") || "[]"
        );

        if (!Array.isArray(segments) || !segments.length) {
            return null;
        }

        const tripType =
            params.get("tripType") === "roundtrip"
                ? "roundtrip"
                : "oneway";

        return {
            tripType,
            segments,
            adults: Number(params.get("adults") || 1),
            children: Number(params.get("children") || 0),
            infants: Number(params.get("infants") || 0),
            travelClass: params.get("travelClass") || "Economy",
            direct: params.get("direct") === "true",
        };
    } catch {
        return null;
    }
}

export default function FlightResultsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const query = searchParams.toString();

    const [search, setSearch] =
        useState<FlightSearchInput | null>(null);

    const [offers, setOffers] = useState<FlightOffer[]>([]);
    const [offerRequestId, setOfferRequestId] = useState("");

    const [meta, setMeta] = useState<DuffelMeta>({
        after: null,
        before: null,
        limit: 20,
    });

    const [loading, setLoading] = useState(true);
    const [paginationLoading, setPaginationLoading] =
        useState(false);

    const [error, setError] = useState("");
    const [page, setPage] = useState(1);

    const [sort, setSort] =
        useState<FlightSort>("price-low");

    const [filters, setFilters] =
        useState<FlightFiltersState>(initialFilters);

    // Initial Duffel search
    const performSearch = useCallback(async () => {
        const input = getSearchInput(query);

        if (!input) {
            setSearch(null);
            setLoading(false);
            setError("Invalid flight search details.");
            return;
        }

        setLoading(true);
        setError("");
        setOffers([]);
        setOfferRequestId("");
        setMeta({
            after: null,
            before: null,
            limit: 20,
        });
        setPage(1);
        setFilters(initialFilters);
        setSearch(input);

        try {
            const response = await fetch("/api/flights/search", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(input),
            });

            const result: FlightSearchResponse =
                await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Flight search failed."
                );
            }

            setOffers(result.offers || []);
            setOfferRequestId(result.offerRequestId || "");

            if (result.meta) {
                setMeta(result.meta);
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to search flights."
            );
        } finally {
            setLoading(false);
        }
    }, [query]);

    useEffect(() => {
        performSearch();
    }, [performSearch]);

    // Cursor-based Duffel pagination
    const fetchPage = async (
        direction: "after" | "before"
    ) => {
        const cursor =
            direction === "after" ? meta.after : meta.before;

        if (!cursor || !offerRequestId || paginationLoading) {
            return;
        }

        setPaginationLoading(true);
        setError("");

        try {
           const params = new URLSearchParams({
    offerRequestId,
    [direction]: cursor,
    direct: String(search?.direct ?? false),
});

            const response = await fetch(
                `/api/flights/search?${params.toString()}`
            );

            const result: FlightSearchResponse =
                await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Unable to load more flights."
                );
            }

            setOffers(result.offers || []);

            if (result.meta) {
                setMeta(result.meta);
            }

            setPage((current) =>
                direction === "after"
                    ? current + 1
                    : Math.max(1, current - 1)
            );

            setFilters(initialFilters);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Pagination failed."
            );
        } finally {
            setPaginationLoading(false);
        }
    };

    // Set the initial price filter when results arrive
    useEffect(() => {
        if (!offers.length) return;

        const highestPrice = Math.ceil(
            Math.max(...offers.map(getOfferPrice))
        );

        setFilters((current) => ({
            ...current,
            maxPrice: current.maxPrice || highestPrice,
        }));
    }, [offers]);

    // Apply filters
    const filteredOffers = useMemo(() => {
        let result = [...offers];

        result = result.filter((offer) => {
            const price = getOfferPrice(offer);
            const outbound = offer.slices?.[0];
            const segments = outbound?.segments || [];

            const stops = Math.max(0, segments.length - 1);

            const firstSegment = segments[0];
            const lastSegment = segments[segments.length - 1];

            if (
                price < filters.minPrice ||
                (filters.maxPrice > 0 &&
                    price > filters.maxPrice)
            ) {
                return false;
            }

            if (filters.stops === "0" && stops !== 0) {
                return false;
            }

            if (filters.stops === "1" && stops !== 1) {
                return false;
            }

            if (filters.stops === "2+" && stops < 2) {
                return false;
            }

            if (
                filters.airlines.length > 0 &&
                !filters.airlines.includes(
                    getOperatingAirline(offer)
                )
            ) {
                return false;
            }

            if (
                filters.departureTime !== "all" &&
                firstSegment &&
                getTimeBucket(firstSegment.departing_at) !==
                    filters.departureTime
            ) {
                return false;
            }

            if (
                filters.arrivalTime !== "all" &&
                lastSegment &&
                getTimeBucket(lastSegment.arriving_at) !==
                    filters.arrivalTime
            ) {
                return false;
            }

            return true;
        });

        // Sorting
        result.sort((a, b) => {
            switch (sort) {
                case "price-high":
                    return getOfferPrice(b) - getOfferPrice(a);

                case "duration-short":
                    return getOfferDuration(a) -
                        getOfferDuration(b);

                case "duration-long":
                    return getOfferDuration(b) -
                        getOfferDuration(a);

                default:
                    return getOfferPrice(a) - getOfferPrice(b);
            }
        });

        return result;
    }, [offers, filters, sort]);

    const resetFilters = () => {
        const highestPrice = offers.length
            ? Math.ceil(Math.max(...offers.map(getOfferPrice)))
            : 0;

        setFilters({
            ...initialFilters,
            maxPrice: highestPrice,
        });
    };

    // Select Duffel offer
    const handleSelectFlight = (offer: FlightOffer) => {
        if (typeof window !== "undefined") {
            sessionStorage.setItem(
                "selectedFlightOffer",
                JSON.stringify(offer)
            );

            sessionStorage.setItem(
                "flightSearchData",
                JSON.stringify(search)
            );
        }

        router.push(
            `/flight-details?offerId=${encodeURIComponent(offer.id)}`
        );
    };

    const passengerCount = search
        ? search.adults + search.children + search.infants
        : 1;

    const hasActiveFilters =
        filters.stops !== "all" ||
        filters.airlines.length > 0 ||
        filters.minPrice > 0 ||
        filters.departureTime !== "all" ||
        filters.arrivalTime !== "all";

    return (
        <main className="min-h-screen bg-[#f8fafc] pb-12">

            <FlightResultsHeader />

            {search && (
                <FlightSearchSummary search={search} />
            )}

            <div className="mx-auto mt-5 max-w-[1440px] px-3 sm:px-6 lg:px-8">

                {loading ? (
                    <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
                        <div className="hidden lg:block">
                            <div className="h-[380px] animate-pulse rounded-xl bg-white" />
                        </div>

                        <FlightSkeleton />
                    </div>
                ) : error && !offers.length ? (
                    <FlightErrorState
                        message={error}
                        onRetry={performSearch}
                    />
                ) : (
                    <div className="grid items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">

                        {/* Mobile Filters */}
                        <div className="lg:hidden">
                            <details className="group rounded-xl border border-slate-200 bg-white">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-3">
                                    <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                                        <SlidersHorizontal size={15} />
                                        Filters
                                    </span>
                                    <span className="text-[10px] font-semibold text-blue-600 group-open:hidden">
                                        Show Filters
                                    </span>
                                    <span className="hidden text-[10px] font-semibold text-blue-600 group-open:block">
                                        Hide Filters
                                    </span>
                                </summary>

                                <div className="border-t border-slate-100 p-2">
                                    <FlightFilters
                                        offers={offers}
                                        filters={filters}
                                        onChange={setFilters}
                                        onReset={resetFilters}
                                    />
                                </div>
                            </details>
                        </div>

                        {/* Desktop Filters */}
                        <div className="hidden w-full lg:block">
                            <FlightFilters
                                offers={offers}
                                filters={filters}
                                onChange={setFilters}
                                onReset={resetFilters}
                            />
                        </div>

                        {/* Results */}
                        <section className="min-w-0">

                            <FlightSortBar
                                sort={sort}
                                onChange={setSort}
                                resultCount={filteredOffers.length}
                            />

                            {paginationLoading && (
                                <div className="mb-3 rounded-lg bg-blue-50 px-3 py-2 text-[11px] font-medium text-blue-700">
                                    Loading more flight offers...
                                </div>
                            )}

                            {error && offers.length > 0 && (
                                <p className="mb-3 rounded-lg bg-red-50 p-3 text-xs text-red-600">
                                    {error}
                                </p>
                            )}

                            {filteredOffers.length === 0 ? (
                                <FlightEmptyState
                                    filtered={
                                        hasActiveFilters ||
                                        offers.length > 0
                                    }
                                />
                            ) : (
                                <div className="space-y-3">
                                    {filteredOffers.map(
                                        (offer, index) => (
                                            <FlightCard
                                                key={offer.id}
                                                offer={offer}
                                                bestDeal={
                                                    index === 0 &&
                                                    page === 1 &&
                                                    sort === "price-low"
                                                }
                                                passengerCount={
                                                    passengerCount
                                                }
                                                onSelect={
                                                    handleSelectFlight
                                                }
                                            />
                                        )
                                    )}
                                </div>
                            )}

                            {/* Pagination */}
                            {offers.length > 0 && (
                                <FlightPagination
                                    page={page}
                                    hasNext={Boolean(meta.after)}
                                    hasPrevious={Boolean(meta.before)}
                                    loading={paginationLoading}
                                    onNext={() => fetchPage("after")}
                                    onPrevious={() => fetchPage("before")}
                                />
                            )}

                        </section>
                    </div>
                )}
            </div>
        </main>
    );
}
