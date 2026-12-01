
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowUpRight,
    Check,
    CheckCircle2,
    Clock3,
    Download,
    FileText,
    Headphones,
    Home,
    Mail,
    MapPin,
    Plane,
    Search,
    Users,
    Phone,
    Luggage,
} from "lucide-react";

import type { ReactNode } from "react";

type Passenger = {
    type?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    gender?: string;
  };

type FlightSegment = {
    marketing_carrier_code?: string;
    flight_number?: string;
    operating_carrier_name?: string;
    departure_airport?: string;
    departure_time_local?: string;
    arrival_airport?: string;
    arrival_time_local?: string;
    duration_minutes?: number;
};

type FlightDirection = {
    duration_minutes?: number;
    segments?: FlightSegment[];
};

type FlightOffer = {
    ignav_id?: string;
    price?: {
        amount?: number | string;
        currency?: string;
    };
    outbound?: FlightDirection;
    inbound?: FlightDirection;
    cabin_class?: string;
    bags?: {
        checked?: number;
        cabin?: number;
    };
};

type SearchData = {
    origin?: string;
    destination?: string;
    departureDate?: string;
    returnDate?: string;
    adults?: number;
    children?: number;
    infants?: number;
    cabinClass?: string;
    tripType?: string;
};

type PassengerData = {
    passengers?: Passenger[];
    contact?: {
        email?: string;
        countryCode?: string;
        phone?: string;
    };
    specialRequests?: string;
    termsAccepted?: boolean;
};

type ConfirmationData = {
    bookingReference?: string;
    booking_reference?: string;
    requestReference?: string;
    reference?: string;
    status?: string;
    paymentStatus?: string;
    createdAt?: string;
    message?: string;
    emailSent?: boolean;
};

const progressSteps = [
    "Review Booking",
    "Passenger Details",
    "Booking Request",
    "Confirmation",
];

function formatDate(value?: string) {
    if (!value) return "Not available";

    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (match) {
        const [, year, month, day] = match;

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        ).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function formatTime(value?: string) {
    if (!value) return "--:--";

    const match = value.match(/(?:T|\s)(\d{2}):(\d{2})/);

    if (!match) return value;

    const hours = Number(match[1]);
    const minutes = match[2];
    const period = hours >= 12 ? "PM" : "AM";

    return `${hours % 12 || 12}:${minutes} ${period}`;
}

function formatDuration(minutes = 0) {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (!hours) return `${remaining}m`;
    if (!remaining) return `${hours}h`;

    return `${hours}h ${remaining}m`;
}

function formatPrice(
    amount: number | string | undefined,
    currency = "USD"
) {
    const numericAmount = Number(amount || 0);

    try {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency || "USD",
            maximumFractionDigits: 2,
        }).format(numericAmount);
    } catch {
        return `${currency} ${numericAmount.toFixed(2)}`;
    }
}

function getPassengerName(passenger: Passenger) {
    return [passenger.firstName, passenger.lastName]
        .filter(Boolean)
        .join(" ") || "Passenger";
}

function getAirlineName(segment: FlightSegment) {
    return (
        segment.operating_carrier_name ||
        segment.marketing_carrier_code ||
        "Airline"
    );
}

function getBookingReference(data: ConfirmationData | null) {
    return (
        data?.bookingReference ||
        data?.booking_reference ||
        data?.reference ||
        data?.requestReference ||
        ""
    );
}

function DetailItem({
    label,
    value,
}: {
    label: string;
    value?: string | number;
}) {
    return (
        <div className="min-w-0">
            <p className="text-sm font-medium text-slate-500">
                {label}
            </p>

            <p className="mt-1 break-words text-base font-bold text-slate-900 sm:text-lg">
                {value || "Not provided"}
            </p>
        </div>
    );
}

function FlightDirectionCard({
    direction,
    title,
}: {
    direction: FlightDirection;
    title: string;
}) {
    const segments = direction.segments || [];
    const first = segments[0];
    const last = segments[segments.length - 1];

    if (!first || !last) return null;

    const stops = Math.max(segments.length - 1, 0);

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Plane size={18} />
                    </div>

                    <h3 className="text-sm font-bold text-slate-900">
                        {title}
                    </h3>
                </div>

                <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                    {stops === 0
                        ? "Non-stop"
                        : `${stops} stop${stops > 1 ? "s" : ""}`}
                </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
                <div className="min-w-0">
                    <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        {first.departure_airport || "--"}
                    </p>

                    <p className="mt-1 text-base font-bold text-slate-700 sm:text-lg">
                        {formatTime(first.departure_time_local)}
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-500">
                        {formatDate(first.departure_time_local)}
                    </p>
                </div>

                <div className="flex min-w-[90px] flex-col items-center">
                    <span className="text-sm font-bold text-slate-600">
                        {formatDuration(direction.duration_minutes)}
                    </span>

                    <div className="my-2 flex w-full items-center">
                        <div className="h-px flex-1 bg-primary/30" />
                        <Plane
                            size={17}
                            className="mx-2 shrink-0 text-primary"
                        />
                        <div className="h-px flex-1 bg-primary/30" />
                    </div>

                    <span className="text-sm font-medium text-slate-500">
                        {segments.length} flight{segments.length !== 1 ? "s" : ""}
                    </span>
                </div>

                <div className="min-w-0 text-right">
                    <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        {last.arrival_airport || "--"}
                    </p>

                    <p className="mt-1 text-base font-bold text-slate-700 sm:text-lg">
                        {formatTime(last.arrival_time_local)}
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-500">
                        {formatDate(last.arrival_time_local)}
                    </p>
                </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                {segments.map((segment, index) => (
                    <div
                        key={`${segment.flight_number || "flight"}-${index}`}
                        className="flex flex-wrap items-center justify-between gap-2"
                    >
                        <div className="flex min-w-0 items-center gap-2">
                            <Plane
                                size={15}
                                className="shrink-0 text-primary"
                            />

                            <span className="truncate text-sm font-bold text-slate-800 sm:text-base">
                                {getAirlineName(segment)}
                            </span>
                        </div>

                        <span className="text-sm font-semibold text-slate-600">
                            {segment.marketing_carrier_code || ""}
                            {segment.flight_number
                                ? ` · ${segment.flight_number}`
                                : ""}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Section({
    title,
    icon,
    children,
}: {
    title: string;
    icon: ReactNode;
    children: ReactNode;
}) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {icon}
                </div>

                <h2 className="text-sm font-bold text-slate-900">
                    {title}
                </h2>
            </div>

            {children}
        </section>
    );
}
const clearBookingSession = () => {
    const keys = [
        "selectedFlightOffer",
        "flightSearchData",
        "passengerDetailsData",
        "bookingConfirmationData",
        "bookingReviewData",
    ];

    keys.forEach((key) => {
        sessionStorage.removeItem(key);
    });
};
export default function ConfirmationPage() {
    const router = useRouter();

    const [offer, setOffer] = useState<FlightOffer | null>(null);
    const [search, setSearch] = useState<SearchData | null>(null);
    const [passengerData, setPassengerData] = useState<PassengerData | null>(null);
    const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);

    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

useEffect(() => {
    const validateConfirmation = () => {
        try {
            const savedOffer = sessionStorage.getItem("selectedFlightOffer");
            const savedSearch = sessionStorage.getItem("flightSearchData");
            const savedPassengerData = sessionStorage.getItem("passengerDetailsData");
            const savedConfirmation = sessionStorage.getItem("bookingConfirmationData");

            if (
                !savedOffer ||
                !savedSearch ||
                !savedPassengerData ||
                !savedConfirmation
            ) {
                router.replace("/");
                return;
            }

            const parsedOffer = JSON.parse(savedOffer);
            const parsedSearch = JSON.parse(savedSearch);
            const parsedPassengerData = JSON.parse(savedPassengerData);
            const parsedConfirmation = JSON.parse(savedConfirmation);

            const bookingReference =
                parsedConfirmation.bookingReference ||
                parsedConfirmation.booking_reference ||
                parsedConfirmation.requestReference ||
                parsedConfirmation.reference;

            const bookingStatus = String(
                parsedConfirmation.status || ""
            )
                .toLowerCase()
                .trim()
                .replace(/_/g, " ");

            const validStatuses = [
                "confirmed",
                "success",
                "successful",
                "pending",
                "processing",
                "request received",
                "requested",
                "request processing",
            ];

            const isValid =
                parsedOffer &&
                parsedSearch &&
                parsedPassengerData?.passengers?.length > 0 &&
                parsedPassengerData?.contact?.email &&
                bookingReference &&
                validStatuses.includes(bookingStatus);

            if (!isValid) {
                console.error("Invalid confirmation data:", {
                    bookingReference,
                    bookingStatus,
                    hasOffer: !!parsedOffer,
                    hasSearch: !!parsedSearch,
                    hasPassengers: !!parsedPassengerData?.passengers?.length,
                    hasEmail: !!parsedPassengerData?.contact?.email,
                });

                router.replace("/");
                return;
            }

            setOffer(parsedOffer);
            setSearch(parsedSearch);
            setPassengerData(parsedPassengerData);
            setConfirmation(parsedConfirmation);
        } catch (error) {
            console.error("Unable to validate confirmation:", error);
            router.replace("/");
        } finally {
            setLoading(false);
        }
    };

    validateConfirmation();
}, [router]);


useEffect(() => {
    const handlePageHide = () => {
        clearBookingSession();
    };

    window.addEventListener("pagehide", handlePageHide);

    return () => {
        window.removeEventListener("pagehide", handlePageHide);
    };
}, []);
    const passengers = passengerData?.passengers || [];
    const contact = passengerData?.contact;
    const currency = offer?.price?.currency || "USD";
    const reference = getBookingReference(confirmation);

    const downloadPDF = async () => {
        if (downloading) return;

        setDownloading(true);

        try {
            const { default: jsPDF } = await import("jspdf");

            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const margin = 16;
            const contentWidth = pageWidth - margin * 2;

            let y = 20;

            const addText = (
                value: string,
                options?: {
                    size?: number;
                    bold?: boolean;
                    color?: [number, number, number];
                    indent?: number;
                }
            ) => {
                const size = options?.size || 9;
                const indent = options?.indent || 0;

                pdf.setFont("helvetica", options?.bold ? "bold" : "normal");
                pdf.setFontSize(size);
                pdf.setTextColor(
                    ...(options?.color || [51, 65, 85])
                );

                const lines = pdf.splitTextToSize(
                    value,
                    contentWidth - indent
                );

                const lineHeight = size * 0.45 + 2;
                const requiredHeight = lines.length * lineHeight;

                if (y + requiredHeight > pageHeight - 16) {
                    pdf.addPage();
                    y = 20;
                }

                pdf.text(lines, margin + indent, y);
                y += requiredHeight;
            };

            const addSection = (title: string) => {
                y += 5;

                if (y + 12 > pageHeight - 16) {
                    pdf.addPage();
                    y = 20;
                }

                pdf.setFillColor(0, 80, 73);
                pdf.roundedRect(
                    margin,
                    y - 4,
                    contentWidth,
                    9,
                    2,
                    2,
                    "F"
                );

                pdf.setFont("helvetica", "bold");
                pdf.setFontSize(10);
                pdf.setTextColor(255, 255, 255);
                pdf.text(title, margin + 4, y + 2);

                y += 12;
            };

            const addDivider = () => {
                y += 2;
                pdf.setDrawColor(220, 226, 232);
                pdf.line(margin, y, pageWidth - margin, y);
                y += 5;
            };

            // Header
            pdf.setFillColor(0, 80, 73);
            pdf.roundedRect(
                margin,
                y - 8,
                contentWidth,
                25,
                3,
                3,
                "F"
            );

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(17);
            pdf.setTextColor(255, 255, 255);
            pdf.text("BOOKING CONFIRMATION", margin + 5, y + 1);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.text(
                "Flight booking request details",
                margin + 5,
                y + 8
            );

            y += 26;

            addText(
                `Booking Reference: ${reference || "Pending confirmation"}`,
                {
                    size: 12,
                    bold: true,
                    color: [0, 80, 73],
                }
            );

            addText(
                `Request Status: ${confirmation?.status || "Processing"}`,
                { bold: true }
            );

            addText(
                `Generated: ${new Date().toLocaleString("en-US")}`,
                { size: 8, color: [100, 116, 139] }
            );

            addDivider();

            addSection("FLIGHT DETAILS");

            addText(
                `Route: ${search?.origin || "--"} to ${search?.destination || "--"}`,
                { bold: true }
            );

            addText(
                `Departure Date: ${formatDate(search?.departureDate)}`
            );

            if (search?.returnDate) {
                addText(`Return Date: ${formatDate(search.returnDate)}`);
            }

            addText(
                `Trip Type: ${search?.tripType || "Not available"}`
            );

            addText(
                `Cabin Class: ${(offer?.cabin_class || search?.cabinClass || "Not available").replaceAll("_", " ")}`
            );

            const addDirectionToPDF = (
                direction: FlightDirection | undefined,
                title: string
            ) => {
                if (!direction?.segments?.length) return;

                addText(title, {
                    size: 10,
                    bold: true,
                    color: [0, 80, 73],
                });

                direction.segments.forEach((segment, index) => {
                    addText(
                        `Flight ${index + 1}: ${getAirlineName(segment)} ${segment.marketing_carrier_code || ""} ${segment.flight_number || ""}`
                    );

                    addText(
                        `Departure: ${segment.departure_airport || "--"} at ${formatTime(segment.departure_time_local)} (${formatDate(segment.departure_time_local)})`,
                        { indent: 3 }
                    );

                    addText(
                        `Arrival: ${segment.arrival_airport || "--"} at ${formatTime(segment.arrival_time_local)} (${formatDate(segment.arrival_time_local)})`,
                        { indent: 3 }
                    );

                    if (segment.duration_minutes) {
                        addText(
                            `Duration: ${formatDuration(segment.duration_minutes)}`,
                            { indent: 3 }
                        );
                    }
                });

                addText(
                    `Total journey duration: ${formatDuration(direction.duration_minutes)}`,
                    { bold: true }
                );
            };

            addDirectionToPDF(offer?.outbound, "Outbound Journey");
            addDirectionToPDF(offer?.inbound, "Return Journey");

            addSection("PASSENGER DETAILS");

            passengers.forEach((passenger, index) => {
                addText(
                    `${index + 1}. ${getPassengerName(passenger)}`,
                    { bold: true }
                );

                addText(
                    `Type: ${passenger.type || "Not provided"} | Gender: ${passenger.gender || "Not provided"}`
                );

                addText(
                    `Date of Birth: ${formatDate(passenger.dateOfBirth)}`
                );

                

                y += 2;
            });

            addSection("CONTACT INFORMATION");

            addText(`Email: ${contact?.email || "Not provided"}`);

            addText(
                `Phone: ${contact?.countryCode || ""} ${contact?.phone || "Not provided"}`
            );

            addSection("BAGGAGE INFORMATION");

            addText(
                `Checked Baggage: ${offer?.bags?.checked ?? "As per fare rules"}`
            );

            addText(
                `Cabin Baggage: ${offer?.bags?.cabin ?? "As per fare rules"}`
            );

            addSection("FARE DETAILS");

            addText(
                `Total Itinerary Price: ${formatPrice(offer?.price?.amount, currency)}`,
                { size: 12, bold: true, color: [0, 80, 73] }
            );

            addText(
                "Final fare and applicable service charges are subject to travel agent confirmation."
            );

            addSection("SPECIAL REQUESTS");

            addText(
                passengerData?.specialRequests || "No special requests provided."
            );

            y += 8;

            addDivider();

            addText(
                "Important: This document contains your booking request details. A booking request or reference does not necessarily mean that an airline ticket has been issued. Please wait for final confirmation from your travel agent.",
                {
                    size: 8,
                    color: [100, 116, 139],
                }
            );

            addText(
                "Thank you for choosing our travel services.",
                {
                    size: 9,
                    bold: true,
                    color: [0, 80, 73],
                }
            );

            pdf.save(
                `Booking-${reference || "Confirmation"}.pdf`
            );
        } catch (error) {
            console.error("PDF download failed:", error);
            window.alert("Unable to download the PDF. Please try again.");
        } finally {
            setDownloading(false);
        }
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-10">
                <div className="mx-auto max-w-5xl animate-pulse space-y-5">
                    <div className="h-12 w-64 rounded-lg bg-slate-200" />
                    <div className="h-32 rounded-2xl bg-white" />
                    <div className="h-72 rounded-2xl bg-white" />
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 pb-12">
            <div className="mx-auto max-w-[1100px] px-3 py-5 sm:px-6 lg:px-8 lg:py-8">

                {/* Progress */}
                <div className="mb-6 rounded-2xl bg-primary/10 px-3 py-4 sm:px-5">
                    <div className="relative grid grid-cols-4">
                        <div className="absolute left-[12.5%] right-[12.5%] top-3.5 h-px bg-primary/30" />

                        {progressSteps.map((step, index) => (
                            <div
                                key={step}
                                className="relative z-10 flex flex-col items-center gap-2"
                            >
                                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-primary text-xs font-bold text-primary-foreground">
                                    {index < 3 ? (
                                        <Check size={16} />
                                    ) : (
                                        index + 1
                                    )}
                                </div>

                                <span className="text-center text-[11px] font-semibold text-primary sm:text-sm">
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Confirmation header */}
                <section className="relative mb-6 overflow-hidden rounded-2xl bg-primary px-5 py-6 text-primary-foreground sm:px-8 sm:py-8">
                    <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/10" />

                    <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-sm font-bold">
                                <CheckCircle2 size={16} />
                                Booking request received
                            </div>

                            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                                Booking Request Sent!
                            </h1>

                            <p className="mt-2 max-w-xl text-base leading-7 text-white/90">
                                Your request has been received and is being processed.
                                Our travel team will review your itinerary and get back
                                to you.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={downloadPDF}
                            disabled={downloading}
                            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-base font-bold text-primary shadow-lg transition hover:bg-primary-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Download size={19} />
                            {downloading ? "Preparing PDF..." : "Download Booking PDF"}
                        </button>
                    </div>
                </section>

                {/* Main confirmation card */}
                <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7">

                    {/* Success icon and message */}
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 ring-8 ring-primary/10">
                            <Check size={34} strokeWidth={3} />
                        </div>

                        <h2 className="mt-5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                            Your booking request is in
                        </h2>

                        <p className="mx-auto mt-2 max-w-xl text-base leading-7 text-slate-600">
                            Thank you for reaching out! Our travel experts
                            will review your request shortly and get back
                            to you with the best available options.
                        </p>
                    </div>

                    {/* Email notification */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-primary/10 px-3 py-4 text-center">
                        <Mail size={18} className="text-primary" />

                        <span className="text-base font-medium text-slate-700">
                            Booking updates will be sent to{" "}
                            <strong className="break-all text-primary">
                                {contact?.email || "your registered email"}
                            </strong>
                        </span>
                    </div>

                    {/* Booking reference */}
                    <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-primary/15 bg-primary/5 p-4 sm:flex-row sm:items-center">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <FileText size={21} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-600">
                                    Booking Reference
                                </p>

                                <p className="mt-1 break-all text-lg font-extrabold tracking-wide text-primary">
                                    {reference || "Awaiting confirmation"}
                                </p>
                            </div>
                        </div>

                        <div className="flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-2.5 text-sm font-bold text-primary">
                            <Clock3 size={16} />
                            {confirmation?.status || "Request Processing"}
                        </div>
                    </div>

                    {/* Flight details */}
                    <div className="mt-6">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Plane size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-slate-900">
                                    Flight Details
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Your selected itinerary
                                </p>
                            </div>
                        </div>

                        {search && (
                            <div className="mb-4 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
                                <DetailItem
                                    label="From"
                                    value={search.origin}
                                />

                                <DetailItem
                                    label="To"
                                    value={search.destination}
                                />

                                <DetailItem
                                    label="Departure"
                                    value={formatDate(search.departureDate)}
                                />

                                {search.returnDate && (
                                    <DetailItem
                                        label="Return"
                                        value={formatDate(search.returnDate)}
                                    />
                                )}

                                <DetailItem
                                    label="Trip Type"
                                    value={search.tripType}
                                />

                                <DetailItem
                                    label="Cabin Class"
                                    value={(offer?.cabin_class || search.cabinClass || "Not provided").replaceAll("_", " ")}
                                />
                            </div>
                        )}

                        <div className="space-y-4">
                            {offer?.outbound && (
                                <FlightDirectionCard
                                    direction={offer.outbound}
                                    title="Outbound Flight"
                                />
                            )}

                            {offer?.inbound && (
                                <FlightDirectionCard
                                    direction={offer.inbound}
                                    title="Return Flight"
                                />
                            )}

                            {!offer && (
                                <p className="rounded-xl bg-slate-50 p-4 text-base text-slate-600">
                                    Flight details are not available in this session.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Travelers */}
                    <div className="mt-6">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Users size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-slate-900">
                                    Travelers
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Passenger information
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {passengers.length > 0 ? (
                                passengers.map((passenger, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <Users size={17} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-base font-bold text-slate-900">
                                                    {getPassengerName(passenger)}
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-600">
                                                    {passenger.type || "Passenger"}
                                                </p>
                                            </div>
                                        </div>

                                         
                                    </div>
                                ))
                            ) : (
                                <p className="rounded-xl bg-slate-50 p-4 text-base text-slate-600">
                                    Passenger information is not available.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Contact details */}
                    <div className="mt-6">
                        <Section
                            title="Contact Information"
                            icon={<Mail size={19} />}
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <DetailItem
                                    label="Email Address"
                                    value={contact?.email}
                                />

                                <DetailItem
                                    label="Phone Number"
                                    value={`${contact?.countryCode || ""} ${contact?.phone || ""}`}
                                />
                            </div>
                        </Section>
                    </div>

                    {/* Baggage and fare */}
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <Section
                            title="Baggage Information"
                            icon={<Luggage size={19} />}
                        >
                            <div className="space-y-4">
                                <DetailItem
                                    label="Checked Baggage"
                                    value={offer?.bags?.checked ?? "As per fare rules"}
                                />

                                <DetailItem
                                    label="Cabin Baggage"
                                    value={offer?.bags?.cabin ?? "As per fare rules"}
                                />
                            </div>
                        </Section>

                        <Section
                            title="Fare Summary"
                            icon={<FileText size={19} />}
                        >
                            <div className="space-y-4">
                                <DetailItem
                                    label="Total Itinerary Price"
                                    value={formatPrice(offer?.price?.amount, currency)}
                                />

                                <DetailItem
                                    label="Payment Status"
                                    value={confirmation?.paymentStatus || "Payment not yet collected"}
                                />

                                <p className="text-sm leading-6 text-slate-500">
                                    Final fare and service charges will be
                                    confirmed by your travel agent before payment.
                                </p>
                            </div>
                        </Section>
                    </div>

                    {/* Special requests */}
                    {passengerData?.specialRequests && (
                        <div className="mt-5">
                            <Section
                                title="Special Requests"
                                icon={<MapPin size={19} />}
                            >
                                <p className="text-base leading-7 text-slate-600">
                                    {passengerData.specialRequests}
                                </p>
                            </Section>
                        </div>
                    )}

                    {/* PDF download information */}
                    <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Your booking document
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Download a PDF copy of your itinerary and passenger details.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={downloadPDF}
                            disabled={downloading}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-base font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Download size={18} />
                            {downloading ? "Preparing PDF..." : "Download Booking PDF"}
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => router.push("/")}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-bold text-primary-foreground transition hover:bg-primary/90"
                        >
                            <Home size={17} />
                            Back to Home
                        </button>

                        <button
                            type="button"
                            onClick={() => router.push("/")}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/30 bg-white px-6 text-base font-bold text-primary transition hover:bg-primary/5"
                        >
                            <Search size={17} />
                            Search Again
                        </button>
                    </div>
                </section>

                {/* Help section */}
                <section className="overflow-hidden rounded-2xl border border-primary/10 bg-primary/5 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Headphones size={26} />
                            </div>

                            <div>
                                <h3 className="text-sm font-extrabold text-slate-900">
                                    Need Help?
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    Our travel experts are here to assist you.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <a
                                href="tel:+18884622202"
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
                            >
                                <Phone size={16} />
                                +1-888-462-2202
                            </a>

                            <a
                                href="mailto:support@example.com"
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/30 bg-white px-4 text-sm font-bold text-primary transition hover:bg-primary/5"
                            >
                                Contact an Agent
                                <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </div>
                </section>

                {/* Footer note */}
                <p className="mt-5 text-center text-sm leading-6 text-slate-500">
                    Your booking request is subject to availability and final
                    confirmation by the travel agent and airline. A request
                    confirmation is not an issued flight ticket.
                </p>
            </div>
        </main>
    );
}
