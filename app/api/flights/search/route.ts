
import { NextRequest, NextResponse } from "next/server";
import type { FlightSearchInput } from "@/lib/flights/types";

    
const DUFFEL_API = "https://api.duffel.com";
const PAGE_SIZE = 20;

type PaginationDirection = "after" | "before";

function getDuffelHeaders() {
    const token = process.env.DUFFEL_ACCESS_TOKEN;

    if (!token) {
        throw new Error("DUFFEL_ACCESS_TOKEN is not configured.");
    }

    return {
        Authorization: `Bearer ${token}`,
        "Duffel-Version": "v2",
        "Content-Type": "application/json",
        Accept: "application/json",
    };
}

function passengerList(input: FlightSearchInput) {
    if (
        !Number.isInteger(input.adults) ||
        !Number.isInteger(input.children) ||
        !Number.isInteger(input.infants) ||
        input.adults < 1 ||
        input.children < 0 ||
        input.infants < 0 ||
        input.adults + input.children + input.infants > 9
    ) {
        throw new Error("Invalid passenger count. Maximum is 9.");
    }

    return [
        ...Array.from({ length: input.adults }, () => ({
            type: "adult",
        })),
        ...Array.from({ length: input.children }, () => ({
            type: "child",
        })),
        ...Array.from({ length: input.infants }, () => ({
            type: "infant_without_seat",
        })),
    ];
}

function getCabinClass(value: string) {
    const cabins: Record<string, string> = {
        Economy: "economy",
        "Premium Economy": "premium_economy",
        Business: "business",
        First: "first",
    };

    return cabins[value] || "economy";
}

function validateInput(input: FlightSearchInput) {
    if (!input.segments?.length) {
        throw new Error("Flight segments are required.");
    }

    const outbound = input.segments[0];

    if (
        !/^[A-Z]{3}$/.test(outbound.from) ||
        !/^[A-Z]{3}$/.test(outbound.to) ||
        outbound.from === outbound.to
    ) {
        throw new Error("Invalid departure or destination airport.");
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(outbound.departure)) {
        throw new Error("Invalid departure date.");
    }

    if (input.tripType === "roundtrip") {
        const returnDate =
            outbound.return || input.segments[1]?.departure;

        if (!returnDate || returnDate < outbound.departure) {
            throw new Error("Invalid return date.");
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(returnDate)) {
            throw new Error("Invalid return date.");
        }
    }

    passengerList(input);
}

async function getOffers(
    offerRequestId: string,
    cursor?: string,
    direction: PaginationDirection = "after",
    direct = false
) {
    const url = new URL(`${DUFFEL_API}/air/offers`);

    url.searchParams.set("offer_request_id", offerRequestId);
    url.searchParams.set("limit", String(PAGE_SIZE));
    url.searchParams.set("sort", "total_amount");

    if (direct) {
        url.searchParams.set("max_connections", "0");
    }

    if (cursor) {
        url.searchParams.set(direction, cursor);
    }

    const response = await fetch(url.toString(), {
        method: "GET",
        headers: getDuffelHeaders(),
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message ||
            "Unable to retrieve flight offers."
        );
    }

    return {
        offers: result.data || [],
        meta: {
            after: result.meta?.after || null,
            before: result.meta?.before || null,
            limit: result.meta?.limit || PAGE_SIZE,
        },
    };
}

// POST: Initial flight search
export async function POST(request: NextRequest) {
    try {
        const input =
            (await request.json()) as FlightSearchInput;

        validateInput(input);

        const outbound = input.segments[0];

        const slices = [
            {
                origin: outbound.from,
                destination: outbound.to,
                departure_date: outbound.departure,
            },
        ];

        if (input.tripType === "roundtrip") {
            const returnDate =
                outbound.return ||
                input.segments[1]?.departure;

            if (!returnDate) {
                throw new Error("Return date is required.");
            }

            slices.push({
                origin: outbound.to,
                destination: outbound.from,
                departure_date: returnDate,
            });
        }

        const payload = {
            data: {
                slices,
                passengers: passengerList(input),
                cabin_class: getCabinClass(input.travelClass),
            },
        };

        const response = await fetch(
            `${DUFFEL_API}/air/offer_requests?return_offers=false`,
            {
                method: "POST",
                headers: getDuffelHeaders(),
                body: JSON.stringify(payload),
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.errors?.[0]?.message ||
                "Duffel flight search failed."
            );
        }

        const offerRequestId = result.data?.id;

        if (!offerRequestId) {
            throw new Error(
                "Duffel did not return an offer request ID."
            );
        }

        const page = await getOffers(
            offerRequestId,
            undefined,
            "after",
            Boolean(input.direct)
        );

        return NextResponse.json({
            success: true,
            offerRequestId,
            offers: page.offers,
            meta: page.meta,
        });

    } catch (error) {
        console.error("Duffel Search Error:", error);

        return NextResponse.json(
            {
                success: false,
                offers: [],
                offerRequestId: null,
                error:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong.",
            },
            { status: 400 }
        );
    }
}

// GET: Duffel cursor-based pagination
export async function GET(request: NextRequest) {
    try {
        const params = request.nextUrl.searchParams;

        const offerRequestId = params.get("offerRequestId");
        const after = params.get("after");
        const before = params.get("before");
        const direct = params.get("direct") === "true";

        if (!offerRequestId) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Offer request ID required.",
                },
                { status: 400 }
            );
        }

        if (after && before) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Use only one pagination cursor.",
                },
                { status: 400 }
            );
        }

        if (!after && !before) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Pagination cursor required.",
                },
                { status: 400 }
            );
        }

        const direction: PaginationDirection =
            before ? "before" : "after";

        const cursor = before || after || undefined;

        const page = await getOffers(
            offerRequestId,
            cursor,
            direction,
            direct
        );

        return NextResponse.json({
            success: true,
            offerRequestId,
            offers: page.offers,
            meta: page.meta,
        });

    } catch (error) {
        console.error("Duffel Pagination Error:", error);

        return NextResponse.json(
            {
                success: false,
                offers: [],
                error:
                    error instanceof Error
                        ? error.message
                        : "Unable to load more flights.",
            },
            { status: 500 }
        );
    }
}
