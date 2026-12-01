
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Plane,
    Phone,
    ShieldCheck,
    Users,
    LockKeyhole,
    Headset,
    Info,
} from "lucide-react";

const steps = [
    "Review Booking",
    "Passenger Details",
    "Booking Request",
    "Confirmation",
];

type Passenger = {
    type?: string;
    firstName?: string;
    lastName?: string;
};

type PassengerData = {
    passengers?: Passenger[];
    contact?: {
        email?: string;
        countryCode?: string;
        phone?: string;
    };
    specialRequests?: string;
};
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
export default function BookingRequestPage() {
    const router = useRouter();

    const [passengerData, setPassengerData] =
        useState<PassengerData | null>(null);
const allowConfirmationNavigation = useRef(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        try {
            const savedData = sessionStorage.getItem(
                "passengerDetailsData"
            );

            if (savedData) {
                setPassengerData(JSON.parse(savedData));
            }
        } catch (error) {
            console.error(
                "Unable to load passenger details:",
                error
            );
        } finally {
            setLoading(false);
        }
    }, []);
useEffect(() => {
    const handlePageHide = () => {
        if (!allowConfirmationNavigation.current) {
            clearBookingSession();
        }
    };

    window.addEventListener("pagehide", handlePageHide);

    return () => {
        window.removeEventListener("pagehide", handlePageHide);
    };
}, []);

const handleSendRequest = async () => {
    if (!passengerData || submitting) return;

    setSubmitting(true);

    try {
        const selectedFlightOffer = sessionStorage.getItem(
            "selectedFlightOffer"
        );

        const flightSearchData = sessionStorage.getItem(
            "flightSearchData"
        );

        const response = await fetch(
            "/api/booking/send-confirmation-email",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    passengerData,
                    selectedFlightOffer: selectedFlightOffer
                        ? JSON.parse(selectedFlightOffer)
                        : {},
                    flightSearchData: flightSearchData
                        ? JSON.parse(flightSearchData)
                        : {},
                }),
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to send booking emails."
            );
        }

        sessionStorage.setItem(
            "bookingConfirmationData",
            JSON.stringify({
                status: "Request Processing",
                paymentStatus: "Not Collected",
                requestReference: result.requestReference,
                createdAt: result.createdAt,
                emailSent: true,
            })
        );

        allowConfirmationNavigation.current = true;

        router.push("/confirmation");
    } catch (error) {
        console.error("Booking request error:", error);

        allowConfirmationNavigation.current = false;

        alert(
            error instanceof Error
                ? error.message
                : "Unable to submit your booking request. Please try again."
        );

        setSubmitting(false);
    }
};


    if (loading) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-10">
                <div className="mx-auto max-w-6xl animate-pulse space-y-5">
                    <div className="h-8 w-56 rounded-lg bg-slate-200" />
                    <div className="h-20 rounded-xl bg-white" />
                    <div className="h-64 rounded-2xl bg-white" />
                    <div className="h-28 rounded-2xl bg-white" />
                </div>
            </main>
        );
    }

    if (!passengerData) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Info size={25} />
                    </div>

                    <h1 className="mt-5 text-xl font-extrabold text-slate-900">
                        Booking details unavailable
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        We could not find your passenger details.
                        Please go back and complete the passenger
                        information first.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            router.push("/")
                        }
                        className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
                    >
                        <ArrowLeft size={15} />
                        Back
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 pb-12">
            <div className="mx-auto max-w-[1440px] px-3 py-5 sm:px-6 lg:px-8 lg:py-8">

                {/* Back navigation */}
                <button
                    type="button"
                    onClick={() =>
                        router.push("/passenger-details")
                    }
                    className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-primary/15"
                >
                    <ArrowLeft size={13} />
                    Back to Passenger Details
                </button>

                {/* Page heading */}
                <div className="mb-6">
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                        Seats are assigned at check-in
                    </h1>

                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Send your booking request. A travel agent
                        will confirm availability and the full price,
                        including the service fee per ticket, before
                        payment.
                    </p>
                </div>

                {/* Booking progress */}
                <div className="mb-6 rounded-2xl bg-primary/10 px-3 py-4 sm:px-5">
                    <div className="relative grid grid-cols-4">
                        <div className="absolute left-[12.5%] right-[12.5%] top-3.5 h-px bg-primary/30" />

                        {steps.map((step, index) => (
                            <div
                                key={step}
                                className="relative z-10 flex flex-col items-center gap-1.5"
                            >
                                <div
                                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                                        index <= 2
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-primary/40 bg-white text-primary"
                                    }`}
                                >
                                    {index < 2 ? (
                                        <Check size={14} />
                                    ) : (
                                        index + 1
                                    )}
                                </div>

                                <span
                                    className={`text-center text-[9px] font-semibold sm:text-xs ${
                                        index <= 2
                                            ? "text-primary"
                                            : "text-slate-500"
                                    }`}
                                >
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hero section */}
                <section className="relative mb-6 overflow-hidden rounded-2xl border border-primary/10 bg-primary/5">
                    <div className="grid min-h-[280px] items-center lg:grid-cols-[1.15fr_0.85fr]">

                        {/* Plane visual */}
                        <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-white px-6 py-8 lg:min-h-[300px]">
                            <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
                            <div className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

                            <div className="absolute left-8 top-8 h-2 w-2 rounded-full bg-primary/30" />
                            <div className="absolute right-16 top-12 h-3 w-3 rounded-full bg-primary/20" />
                            <div className="absolute bottom-10 left-1/4 h-2 w-2 rounded-full bg-primary/30" />

                            <div className="relative flex flex-col items-center">
                                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-primary/15 bg-white/80 shadow-xl shadow-primary/10 sm:h-40 sm:w-40">
                                    <Plane
                                        size={85}
                                        strokeWidth={1.2}
                                        className="rotate-[-18deg] text-primary sm:size-28"
                                    />
                                </div>

                                <div className="mt-5 flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-[10px] font-bold text-primary shadow-sm">
                                    <ShieldCheck size={14} />
                                    Your journey, our priority
                                </div>
                            </div>
                        </div>

                        {/* Hero content */}
                        <div className="relative px-5 py-8 sm:px-8 lg:px-10">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Users size={22} />
                                </div>

                                <div>
                                    <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
                                        Need Seats Together?
                                    </h2>

                                    <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                                        Let our travel team assist you
                                    </p>
                                </div>
                            </div>

                            <p className="max-w-lg text-xs leading-6 text-slate-600 sm:text-sm">
                                The airline assigns seats for this
                                fare at check-in. If you are travelling
                                with family or need a particular seat,
                                contact our travel team and we will ask
                                the airline for your preferred
                                arrangement.
                            </p>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={handleSendRequest}
                                    disabled={submitting}
                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <Plane size={15} />

                                    {submitting
                                        ? "Continuing..."
                                        : "Send Booking Request"}

                                    <ArrowRight size={15} />
                                </button>

                                <a
                                    href="tel:+18884622202"
                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-white px-5 text-xs font-bold text-primary transition hover:bg-primary/5"
                                >
                                    <Phone size={14} />
                                    Call +1-888-462-2202
                                </a>
                            </div>

                            <p className="mt-4 text-[10px] text-slate-400">
                                No payment is taken until you approve
                                the confirmed total fare.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Pricing information */}
                <section className="overflow-hidden rounded-2xl border border-primary/10 bg-primary/5">
                    <div className="grid items-center gap-5 p-5 sm:p-6 lg:grid-cols-[1fr_auto]">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                                <ShieldCheck size={26} />
                            </div>

                            <div>
                                <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
                                    How our pricing works
                                </h2>

                                <p className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
                                    FlightBooking is an independent
                                    travel agency. The total you pay
                                    includes the airline fare, taxes,
                                    and our service fee per ticket.
                                    Your travel agent will tell you
                                    the full total before you pay.
                                    No payment is taken until you
                                    approve the total. Fares are not
                                    guaranteed until your ticket is
                                    issued. We accept payment in USD.
                                </p>
                            </div>
                        </div>

                        <div className="hidden items-center gap-5 border-l border-primary/30 pl-6 lg:flex">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Plane
                                    size={45}
                                    className="-rotate-45"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Booking information */}
                <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Info size={18} />
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-slate-900">
                                Your booking information
                            </h2>

                            <p className="text-[10px] text-slate-500">
                                Details provided in the previous step
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <p className="text-[10px] text-slate-400">
                                Contact email
                            </p>

                            <p className="mt-1 break-all text-xs font-semibold text-slate-800">
                                {passengerData.contact?.email ||
                                    "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] text-slate-400">
                                Contact phone
                            </p>

                            <p className="mt-1 text-xs font-semibold text-slate-800">
                                {passengerData.contact?.countryCode}{" "}
                                {passengerData.contact?.phone ||
                                    "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] text-slate-400">
                                Number of passengers
                            </p>

                            <p className="mt-1 text-xs font-semibold text-slate-800">
                                {passengerData.passengers?.length || 0}
                            </p>
                        </div>
                    </div>

                    {/* Passenger names */}
                    {passengerData.passengers &&
                        passengerData.passengers.length > 0 && (
                            <div className="mt-5 border-t border-slate-100 pt-4">
                                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    Travelers
                                </p>

                                <div className="grid gap-2 sm:grid-cols-2">
                                    {passengerData.passengers.map(
                                        (passenger, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2 rounded-lg bg-slate-50 p-3"
                                            >
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                    <Users size={14} />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate text-xs font-bold text-slate-800">
                                                        {[
                                                            passenger.firstName,
                                                            passenger.lastName,
                                                        ]
                                                            .filter(Boolean)
                                                            .join(" ") ||
                                                            `Passenger ${index + 1}`}
                                                    </p>

                                                    <p className="text-[10px] text-slate-500">
                                                        {passenger.type ||
                                                            "Passenger"}
                                                    </p>
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                </section>

                {/* Bottom reassurance */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] font-medium text-slate-500">
                    <span className="flex items-center gap-2">
                        <LockKeyhole
                            size={13}
                            className="text-primary"
                        />
                        Secure booking process
                    </span>

                    <span className="flex items-center gap-2">
                        <Headset
                            size={13}
                            className="text-primary"
                        />
                        Travel agent assistance
                    </span>

                    <span className="flex items-center gap-2">
                        <ShieldCheck
                            size={13}
                            className="text-primary"
                        />
                        Pay after approval
                    </span>
                </div>
            </div>
        </main>
    );
}
