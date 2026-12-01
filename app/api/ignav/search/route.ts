
import { NextRequest, NextResponse } from "next/server";

const IGNAV_BASE_URL = "https://ignav.com/api";
const PRICING_MARKET = "US";

export async function POST(request: NextRequest) {
    try {
        const apiKey = process.env.IGNAV_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Ignav API key is missing",
                },
                { status: 500 }
            );
        }

        const body = await request.json();

        const {
            tripType,
            origin,
            destination,
            departureDate,
            returnDate,
            legs,
            adults = 1,
            children = 0,
            infantsInSeat = 0,
            infantsOnLap = 0,
            cabinClass = "economy",
            maxStops,
        } = body;

        const totalPassengers =
            adults + children + infantsInSeat + infantsOnLap;

        // Validate trip type and passengers
        if (
            !["oneway", "roundtrip", "multicity"].includes(tripType) ||
            !Number.isInteger(totalPassengers) ||
            totalPassengers < 1 ||
            totalPassengers > 9
        ) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid search parameters",
                },
                { status: 400 }
            );
        }

        // Validate cabin class
        if (
            !["economy", "premium_economy", "business", "first"].includes(
                cabinClass
            )
        ) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid cabin class",
                },
                { status: 400 }
            );
        }

        let endpoint = "";
        let payload: Record<string, unknown> = {};

        // One-way and round-trip search
        if (tripType === "oneway" || tripType === "roundtrip") {
            if (
                !/^[A-Z]{3}$/.test(origin) ||
                !/^[A-Z]{3}$/.test(destination) ||
                !/^\d{4}-\d{2}-\d{2}$/.test(departureDate)
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Invalid route or departure date",
                    },
                    { status: 400 }
                );
            }

            payload = {
                origin,
                destination,
                departure_date: departureDate,
                adults,
                children,
                infants_in_seat: infantsInSeat,
                infants_on_lap: infantsOnLap,
                cabin_class: cabinClass,
                market: PRICING_MARKET,
                ...(maxStops !== undefined
                    ? { max_stops: maxStops }
                    : {}),
            };

            if (tripType === "roundtrip") {
                if (
                    !returnDate ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(returnDate) ||
                    returnDate < departureDate
                ) {
                    return NextResponse.json(
                        {
                            success: false,
                            error: "Invalid return date",
                        },
                        { status: 400 }
                    );
                }

                endpoint = "/fares/round-trip";
                payload.return_date = returnDate;
            } else {
                endpoint = "/fares/one-way";
            }
        }

        // Multi-city search
        if (tripType === "multicity") {
            if (!Array.isArray(legs) || legs.length < 1 || legs.length > 2) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Provide one or two flight legs",
                    },
                    { status: 400 }
                );
            }

            for (const leg of legs) {
                if (
                    !/^[A-Z]{3}$/.test(leg.origin) ||
                    !/^[A-Z]{3}$/.test(leg.destination) ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(leg.departure_date)
                ) {
                    return NextResponse.json(
                        {
                            success: false,
                            error: "Invalid multi-city leg",
                        },
                        { status: 400 }
                    );
                }
            }

            if (
                legs.some(
                    (
                        leg: { departure_date: string },
                        index: number
                    ) =>
                        index > 0 &&
                        leg.departure_date <
                            legs[index - 1].departure_date
                )
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Flight dates must be chronological",
                    },
                    { status: 400 }
                );
            }

            endpoint = "/fares/search";

            payload = {
                legs: legs.map(
                    (leg: {
                        origin: string;
                        destination: string;
                        departure_date: string;
                    }) => ({
                        origin: leg.origin,
                        destination: leg.destination,
                        departure_date: leg.departure_date,
                        ...(maxStops !== undefined
                            ? { max_stops: maxStops }
                            : {}),
                    })
                ),
                adults,
                children,
                infants_in_seat: infantsInSeat,
                infants_on_lap: infantsOnLap,
                cabin_class: cabinClass,
                market: PRICING_MARKET,
            };
        }

        // Call Ignav API
        const response = await fetch(
            `${IGNAV_BASE_URL}${endpoint}`,
            {
                method: "POST",
                headers: {
                    "X-Api-Key": apiKey,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
                cache: "no-store",
                signal: AbortSignal.timeout(45000),
            }
        );

        const data = await response.json();

        // Log returned currency for debugging
        console.log(
            "Ignav requested market:",
            PRICING_MARKET
        );

        console.log(
            "Ignav returned currency:",
            data.itineraries?.[0]?.price?.currency || data.currency || null
        );

        if (!response.ok) {
            return NextResponse.json(
                {
                    success: false,
                    error:
                        data.message ||
                        data.error ||
                        "Flight search failed",
                    details: data,
                },
                { status: response.status }
            );
        }

        // Return search results
        return NextResponse.json({
            success: true,
            itineraries: data.itineraries || [],
            observedAt: data.observed_at || null,
            currency:
                data.itineraries?.[0]?.price?.currency ||
                data.currency ||
                null,
        });
    } catch (error) {
        console.error("Ignav search error:", error);

        return NextResponse.json(
            {
                success: false,
                error:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong",
            },
            { status: 500 }
        );
    }
}
