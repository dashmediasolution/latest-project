
export interface FlightSegment {
    id: string;
    departing_at: string;
    arriving_at: string;
    duration?: string;

    origin: {
        iata_code: string;
        name?: string;
        city_name?: string;
    };

    destination: {
        iata_code: string;
        name?: string;
        city_name?: string;
    };

    operating_carrier: {
        name: string;
        iata_code: string;
        logo_symbol_url?: string;
    };

    marketing_carrier?: {
        name: string;
        iata_code: string;
    };

    aircraft?: {
        name?: string;
        iata_code?: string;
    };

    operating_carrier_flight_number?: string;
}

export interface FlightSlice {
    id: string;
    duration: string;

    origin: {
        iata_code: string;
        city_name?: string;
    };

    destination: {
        iata_code: string;
        city_name?: string;
    };

    segments: FlightSegment[];
}

export interface FlightOffer {
    id: string;
    total_amount: string;
    total_currency: string;
    base_amount?: string;
    tax_amount?: string;
    expires_at?: string;

    owner: {
        name: string;
        iata_code: string;
    };

    slices: FlightSlice[];

    conditions?: {
        refund_before_departure?: {
            allowed: boolean;
        };

        change_before_departure?: {
            allowed: boolean;
        };
    };
}

export interface DuffelMeta {
    after: string | null;
    before: string | null;
    limit: number;
}

export interface FlightSearchResponse {
    success: boolean;
    offerRequestId?: string | null;
    offers: FlightOffer[];
    meta?: DuffelMeta;
    error?: string;
}

export interface FlightSearchInput {
    tripType: "oneway" | "roundtrip";

    segments: {
        from: string;
        to: string;
        departure: string;
        return?: string;
    }[];

    adults: number;
    children: number;
    infants: number;
    travelClass: string;
    direct?: boolean;
}

export type FlightSort =
    | "price-low"
    | "price-high"
    | "duration-short"
    | "duration-long";

export type FlightStopFilter =
    | "all"
    | "0"
    | "1"
    | "2+";

export type FlightTimeFilter =
    | "all"
    | "morning"
    | "afternoon"
    | "evening"
    | "night";

export interface FlightFiltersState {
    stops: FlightStopFilter;
    minPrice: number;
    maxPrice: number;
    airlines: string[];
    departureTime: FlightTimeFilter;
    arrivalTime: FlightTimeFilter;
}
