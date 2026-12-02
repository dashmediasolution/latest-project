
import {
    NextRequest,
    NextResponse,
    connection,
} from "next/server";

const DUFFEL_API = "https://api.duffel.com";

export async function GET(request: NextRequest) {
    await connection();

    try {
        const query = request.nextUrl.searchParams
            .get("query")
            ?.trim();

        if (!query || query.length < 2) {
            return NextResponse.json({
                success: true,
                airports: [],
            });
        }

        const token = process.env.DUFFEL_ACCESS_TOKEN;

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Duffel API token is missing.",
                },
                { status: 500 }
            );
        }

        const response = await fetch(
            `${DUFFEL_API}/places/suggestions?query=${encodeURIComponent(query)}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Duffel-Version": "v2",
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            return NextResponse.json(
                {
                    success: false,
                    airports: [],
                    error:
                        result.errors?.[0]?.message ||
                        "Duffel API request failed.",
                },
                { status: response.status }
            );
        }

        const airports = (result.data || []).map((place: any) => ({
            id: place.id,
            name: place.name,
            iata_code: place.iata_code,
            type: place.type,
            city_name: place.city_name,
            country_name: place.country_name,
        }));

        return NextResponse.json({
            success: true,
            airports,
        });

    } catch (error) {
        console.error("Airport suggestions error:", error);

        return NextResponse.json(
            {
                success: false,
                airports: [],
                error: "Unable to fetch airport suggestions.",
            },
            { status: 500 }
        );
    }
}
