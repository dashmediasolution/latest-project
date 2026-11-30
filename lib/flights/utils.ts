
import type {
    FlightOffer,
    FlightSlice,
} from "./types";

// Convert ISO 8601 duration into minutes
export function getDurationMinutes(
    duration?: string
): number {
    if (!duration) return 0;

    const match = duration.match(
        /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/
    );

    if (!match) return 0;

    const days = Number(match[1] || 0);
    const hours = Number(match[2] || 0);
    const minutes = Number(match[3] || 0);
    const seconds = Number(match[4] || 0);

    return (
        days * 1440 +
        hours * 60 +
        minutes +
        Math.round(seconds / 60)
    );
}

// Format duration: PT7H55M -> 7h 55m
export function getDuration(
    duration?: string
): string {
    const totalMinutes = getDurationMinutes(duration);

    if (!duration) return "--";

    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;

    if (days > 0) {
        return `${days}d ${hours}h ${minutes}m`;
    }

    return `${hours}h ${minutes}m`;
}

// Format airport-local time
export function formatTime(date?: string): string {
    if (!date) return "--";

    const match = date.match(/T(\d{2}):(\d{2})/);

    if (!match) return "--";

    const hour = Number(match[1]);
    const minute = match[2];

    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute} ${period}`;
}

// Format date without changing its calendar day
export function formatDate(date?: string): string {
    if (!date) return "--";

    const match = date.match(
        /^(\d{4})-(\d{2})-(\d{2})/
    );

    if (!match) return "--";

    const [, year, month, day] = match;

    const parsedDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

// Format price using currency from Duffel
export function formatPrice(
    amount?: string | number,
    currency = "INR"
): string {
    if (amount === undefined || amount === null) {
        return "--";
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount)) {
        return "--";
    }

    try {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency,
            maximumFractionDigits: 0,
        }).format(numericAmount);
    } catch {
        return `${currency} ${numericAmount.toLocaleString("en-IN")}`;
    }
}

// Get numeric offer price
export function getOfferPrice(
    offer: FlightOffer
): number {
    const price = Number(offer.total_amount);

    return Number.isFinite(price) ? price : 0;
}

// Get total flight duration across all slices
export function getOfferDuration(
    offer: FlightOffer
): number {
    return offer.slices.reduce(
        (total, slice) =>
            total + getDurationMinutes(slice.duration),
        0
    );
}

// Get number of stops for a slice
export function getStopCount(
    slice: FlightSlice
): number {
    return Math.max(0, slice.segments.length - 1);
}

// Display stop information
export function getStops(
    slice: FlightSlice
): string {
    const stops = getStopCount(slice);

    if (stops === 0) return "Non-Stop";

    if (stops === 1) return "1 Stop";

    return `${stops} Stops`;
}

// Get operating airline
export function getOperatingAirline(
    offer: FlightOffer
): string {
    const firstSegment = offer.slices[0]?.segments[0];

    return (
        firstSegment?.operating_carrier?.name ||
        offer.owner?.name ||
        "Airline"
    );
}

// Get airline IATA code
export function getAirlineCode(
    offer: FlightOffer
): string {
    const firstSegment = offer.slices[0]?.segments[0];

    return (
        firstSegment?.operating_carrier?.iata_code ||
        offer.owner?.iata_code ||
        "--"
    );
}

// Get airline logo
export function getAirlineLogo(
    offer: FlightOffer
): string | undefined {
    return offer.slices[0]?.segments[0]
        ?.operating_carrier?.logo_symbol_url;
}

// Get departure or arrival time category
export function getTimeBucket(
    date?: string
): "morning" | "afternoon" | "evening" | "night" {
    const match = date?.match(/T(\d{2}):/);

    if (!match) return "night";

    const hour = Number(match[1]);

    if (hour >= 5 && hour < 12) return "morning";

    if (hour >= 12 && hour < 17) return "afternoon";

    if (hour >= 17 && hour < 21) return "evening";

    return "night";
}
