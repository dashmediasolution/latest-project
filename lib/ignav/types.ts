
export interface IgnavAirport {
    code: string;
    name: string;
    city: string;
    country: string;
}

export interface IgnavSegment {
    marketing_carrier_code: string | null;
    flight_number: string | null;
    operating_carrier_name: string | null;
    departure_airport: string;
    departure_time_local: string;
    departure_timezone: string | null;
    arrival_airport: string;
    arrival_time_local: string;
    arrival_timezone: string | null;
    duration_minutes: number;
    aircraft: string | null;
}

export interface IgnavLeg {
    carrier?: string;
    duration_minutes?: number;
    segments: IgnavSegment[];
}

export interface IgnavItinerary {
    ignav_id: string;
    price: {
        amount: number;
        currency: string;
        status: "verified" | "unverified";
    };
    outbound?: IgnavLeg;
    inbound?: IgnavLeg;
    legs?: IgnavLeg[];
    cabin_class: string;
    has_mixed_carriers?: boolean;
    bags?: {
        carry_on?: number;
        checked?: number;
    };
}

export interface IgnavSearchResponse {
    success: boolean;
    itineraries: IgnavItinerary[];
    observedAt: string | null;
    currency: string | null;
    error?: string;
}
