
import {
    NextRequest,
    NextResponse,
    connection,
} from "next/server";

export async function GET(request: NextRequest) {
    await connection();

    try {
        const apiKey = process.env.IGNAV_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { success: false, error: "API key missing" },
                { status: 500 }
            );
        }

        const query = request.nextUrl.searchParams
            .get("query")
            ?.trim();

        if (!query || query.length < 2) {
            return NextResponse.json({
                success: true,
                airports: [],
            });
        }

        const url = new URL("https://ignav.com/api/airports");

        url.searchParams.set("q", query);
        url.searchParams.set("limit", "10");

        const response = await fetch(url.toString(), {
            method: "GET",
            headers: {
                "X-Api-Key": apiKey,
            },
            cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json(
                {
                    success: false,
                    error:
                        data.message ||
                        data.error ||
                        "Airport search failed",
                },
                { status: response.status }
            );
        }

        return NextResponse.json({
            success: true,
            airports: data,
        });

    } catch (error) {
        console.error("Ignav airport error:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Airport search failed",
            },
            { status: 500 }
        );
    }
}
