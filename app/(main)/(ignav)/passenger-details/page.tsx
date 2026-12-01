
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    LockKeyhole,
    Mail,
    Plane,
    Plus,
    ShieldCheck,
    Star,
    User,
    Users,
    Luggage,
    Phone,
    FileText,
} from "lucide-react";

type PassengerType = "Adult" | "Child" | "Infant";

type Passenger = {
    type: PassengerType;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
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
    segments: FlightSegment[];
};

type FlightOffer = {
    ignav_id: string;
    price: {
        amount: number | string;
        currency: string;
    };
    outbound: FlightDirection;
    inbound?: FlightDirection;
    cabin_class?: string;
    bags?: {
        checked?: number;
        cabin?: number;
    };
};

type SearchData = {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults: number;
    children: number;
    infants: number;
    cabinClass: string;
    tripType: string;
};

const emptyPassenger = (type: PassengerType): Passenger => ({
    type,
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
  });

function formatPrice(amount: number, currency: string) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency || "USD",
        maximumFractionDigits: 2,
    }).format(amount);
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

function formatDate(value?: string) {
    if (!value) return "--";

    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (!match) return value;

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

function formatDuration(minutes = 0) {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (!hours) return `${remaining}m`;
    if (!remaining) return `${hours}h`;

    return `${hours}h ${remaining}m`;
}

function getPassengerTypes(search: SearchData): PassengerType[] {
    return [
        ...Array(search.adults).fill("Adult"),
        ...Array(search.children).fill("Child"),
        ...Array(search.infants).fill("Infant"),
    ] as PassengerType[];
}

function SectionCard({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}
        >
            {children}
        </section>
    );
}

function SectionHeading({
    icon: Icon,
    title,
    description,
}: {
    icon: React.ElementType;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-5 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon size={21} />
            </div>

            <div>
                <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 text-xs text-slate-500">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function Field({
    label,
    required = false,
    children,
}: {
    label: string;
    required?: boolean;
    children: React.ReactNode;
}) {
    return (
        <label className="block min-w-0">
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                {label}
                {required && <span className="ml-1 text-primary">*</span>}
            </span>

            {children}
        </label>
    );
}

const inputClass =
    "h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10";

function FlightDirectionSummary({
    direction,
    label,
}: {
    direction: FlightDirection;
    label: string;
}) {
    const segments = direction.segments || [];
    const first = segments[0];
    const last = segments[segments.length - 1];

    if (!first || !last) return null;

    const stops = Math.max(0, segments.length - 1);

    return (
        <div className="py-4 first:pt-0">
            <div className="mb-3 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Plane size={13} />
                </div>

                <span className="text-xs font-bold text-slate-800">
                    {label}
                </span>

                <span className="rounded-full bg-primary/10 px-2 py-1 text-[9px] font-bold text-primary">
                    {stops === 0
                        ? "Non-stop"
                        : `${stops} stop${stops > 1 ? "s" : ""}`}
                </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <div className="min-w-0">
                    <p className="text-xl font-extrabold text-slate-900">
                        {first.departure_airport || "--"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {formatTime(first.departure_time_local)}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                        {formatDate(first.departure_time_local)}
                    </p>
                </div>

                <div className="flex min-w-[80px] flex-col items-center">
                    <span className="text-[10px] font-semibold text-slate-500">
                        {formatDuration(direction.duration_minutes)}
                    </span>

                    <div className="my-2 flex w-full items-center">
                        <div className="h-px flex-1 bg-slate-300" />
                        <Plane size={14} className="mx-2 shrink-0 text-primary" />
                        <div className="h-px flex-1 bg-slate-300" />
                    </div>

                    <span className="text-[9px] text-slate-400">
                        {segments.length} flight{segments.length > 1 ? "s" : ""}
                    </span>
                </div>

                <div className="min-w-0 text-right">
                    <p className="text-xl font-extrabold text-slate-900">
                        {last.arrival_airport || "--"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {formatTime(last.arrival_time_local)}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                        {formatDate(last.arrival_time_local)}
                    </p>
                </div>
            </div>

            {segments.map((segment, index) => (
                <div
                    key={`${segment.flight_number || "segment"}-${index}`}
                    className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"
                >
                    <div className="flex items-center gap-2">
                        <Plane size={12} className="text-primary" />

                        <span className="text-[10px] font-semibold text-slate-700">
                            {segment.operating_carrier_name ||
                                segment.marketing_carrier_code ||
                                "Airline"}
                        </span>
                    </div>

                    <span className="text-[10px] text-slate-500">
                        {segment.marketing_carrier_code || ""}
                        {segment.flight_number
                            ? ` · ${segment.flight_number}`
                            : ""}
                    </span>
                </div>
            ))}
        </div>
    );
}

function BookingSummary({
    offer,
    search,
    passengerCount,
    onContinue,
    submitting,
}: {
    offer: FlightOffer;
    search: SearchData;
    passengerCount: number;
    onContinue: () => void;
    submitting: boolean;
}) {
    const currency = offer.price.currency || "USD";
    const price = Number(offer.price.amount || 0);

    return (
        <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-5">
            <div className="bg-primary px-5 py-4 text-primary-foreground">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-base font-bold">
                            Booking Summary
                        </h2>

                        <p className="mt-1 text-xs opacity-90">
                            {search.origin} – {search.destination}
                        </p>
                    </div>

                    <Plane size={23} />
                </div>
            </div>

            <div className="p-4 sm:p-5">
                <FlightDirectionSummary
                    direction={offer.outbound}
                    label="Outbound Flight"
                />

                {offer.inbound && (
                    <div className="border-t border-slate-200 pt-4">
                        <FlightDirectionSummary
                            direction={offer.inbound}
                            label="Return Flight"
                        />
                    </div>
                )}

                <div className="my-4 border-t border-slate-200" />

                <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-slate-600">
                            <Users size={14} />
                            Travelers
                        </span>

                        <span className="font-semibold text-slate-800">
                            {passengerCount}
                        </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-slate-600">
                            <FileText size={14} />
                            Cabin Class
                        </span>

                        <span className="font-semibold capitalize text-slate-800">
                            {(offer.cabin_class || search.cabinClass).replaceAll("_", " ")}
                        </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-slate-600">
                            <Luggage size={14} />
                            Checked Baggage
                        </span>

                        <span className="font-semibold text-slate-800">
                            {offer.bags?.checked ?? "As per fare rules"}
                        </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-slate-600">
                            <Luggage size={14} />
                            Cabin Baggage
                        </span>

                        <span className="font-semibold text-slate-800">
                            {offer.bags?.cabin ?? "As per fare rules"}
                        </span>
                    </div>
                </div>

                <div className="my-4 border-t border-slate-200" />

                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-slate-900">
                        Total Price
                    </span>

                    <span className="text-xl font-extrabold text-primary">
                        {formatPrice(price, currency)}
                    </span>
                </div>

                <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                    Total itinerary price returned by the flight provider.
                    Final fare conditions are subject to provider confirmation.
                </p>

                <button
                    type="button"
                    onClick={onContinue}
                    disabled={submitting}
                    className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitting ? (
                        "Saving Details..."
                    ) : (
                        <>
                            <LockKeyhole size={15} />
                            Continue to Booking Request
                            <ArrowRight size={15} />
                        </>
                    )}
                </button>

                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-400">
                    <ShieldCheck size={13} className="text-primary" />
                    Your information is handled securely
                </div>
            </div>
        </aside>
    );
}

export default function PassengerDetailsPage() {
    const router = useRouter();

    const [offer, setOffer] = useState<FlightOffer | null>(null);
    const [search, setSearch] = useState<SearchData | null>(null);

    const [passengers, setPassengers] = useState<Passenger[]>([]);
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [countryCode, setCountryCode] = useState("+91");
    const [specialRequests, setSpecialRequests] = useState("");

    const [termsAccepted, setTermsAccepted] = useState(false);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        try {
            const savedOffer = sessionStorage.getItem("selectedFlightOffer");
            const savedSearch = sessionStorage.getItem("flightSearchData");

            if (!savedOffer || !savedSearch) {
                setError("Your selected flight could not be found. Please select a flight again.");
                setLoading(false);
                return;
            }

            const parsedOffer = JSON.parse(savedOffer) as FlightOffer;
            const parsedSearch = JSON.parse(savedSearch) as SearchData;

            if (!parsedOffer?.ignav_id || !parsedOffer?.outbound) {
                throw new Error("Invalid selected flight information.");
            }

            const types = getPassengerTypes(parsedSearch);

            setOffer(parsedOffer);
            setSearch(parsedSearch);
            setPassengers(types.map((type) => emptyPassenger(type)));
        } catch {
            setError("Unable to load your booking details. Please select your flight again.");
        } finally {
            setLoading(false);
        }
    }, []);

    const passengerCount = passengers.length;

    const passengerCounts = useMemo(() => {
        return passengers.reduce(
            (counts, passenger) => {
                counts[passenger.type] += 1;
                return counts;
            },
            { Adult: 0, Child: 0, Infant: 0 }
        );
    }, [passengers]);

    const updatePassenger = (
        index: number,
        field: keyof Passenger,
        value: string
    ) => {
        setPassengers((current) =>
            current.map((passenger, i) =>
                i === index
                    ? { ...passenger, [field]: value }
                    : passenger
            )
        );
    };

    const handleAddPassenger = () => {
        if (!search) return;

        const totalAllowed =
            search.adults + search.children + search.infants;

        if (passengers.length >= totalAllowed) return;

        const types = getPassengerTypes(search);
        const nextType = types[passengers.length];

        if (nextType) {
            setPassengers((current) => [
                ...current,
                emptyPassenger(nextType),
            ]);
        }
    };

    const handleContinue = () => {
        if (!offer || !search || submitting) return;

        setError("");

        if (!termsAccepted) {
            setError(
                "Please accept the Terms & Conditions and Privacy Policy to continue."
            );
            return;
        }

        if (
            passengers.some(
                (passenger) =>
                    !passenger.firstName.trim() ||
                    !passenger.lastName.trim() ||
                    !passenger.dateOfBirth ||
                    !passenger.gender 
              )
        ) {
            setError("Please complete all required passenger information.");
            return;
        }

        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
            setError("Please enter a valid phone number.");
            return;
        }

        setSubmitting(true);

        try {
            const passengerData = {
                passengers,
                contact: {
                    email: email.trim(),
                    countryCode,
                    phone: phone.trim(),
                },
                specialRequests: specialRequests.trim(),
                termsAccepted: true,
                selectedFlightOffer: offer,
                flightSearchData: search,
                savedAt: new Date().toISOString(),
            };

            sessionStorage.setItem(
                "passengerDetailsData",
                JSON.stringify(passengerData)
            );

            router.push("/booking-request");
        } catch {
            setError("Unable to save your details. Please try again.");
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-12">
                <div className="mx-auto max-w-6xl animate-pulse">
                    <div className="mb-6 h-8 w-64 rounded-lg bg-slate-200" />
                    <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
                        <div className="space-y-5">
                            <div className="h-64 rounded-2xl bg-white" />
                            <div className="h-36 rounded-2xl bg-white" />
                            <div className="h-28 rounded-2xl bg-white" />
                        </div>
                        <div className="h-[440px] rounded-2xl bg-white" />
                    </div>
                </div>
            </main>
        );
    }

    if (!offer || !search) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Plane size={25} />
                    </div>

                    <h1 className="mt-5 text-xl font-bold text-slate-900">
                        Booking details unavailable
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        {error || "Please go back and select a flight to continue."}
                    </p>

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                    >
                        <ArrowLeft size={15} />
                        Go Back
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
                    onClick={() => router.back()}
                    className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-primary/15"
                >
                    <ArrowLeft size={13} />
                    Back to Review
                </button>

                {/* Page heading */}
                <div className="mb-6">
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        Passenger Details
                    </h1>

                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        Fill in your information to complete the booking
                    </p>
                </div>

                {/* Booking progress */}
                <div className="mb-6 rounded-2xl bg-primary/10 px-3 py-4 sm:px-5">
                    <div className="relative grid grid-cols-4">
                        <div className="absolute left-[12.5%] right-[12.5%] top-3.5 h-px bg-primary/30" />

                        {[
                            "Review Booking",
                            "Passenger Details",
                            "Booking Request",
                            "Confirmation",
                        ].map((step, index) => (
                            <div
                                key={step}
                                className="relative z-10 flex flex-col items-center gap-1.5"
                            >
                                <div
                                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                                        index < 2
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-primary/40 bg-white text-primary"
                                    }`}
                                >
                                    {index === 0 ? (
                                        <Check size={14} />
                                    ) : (
                                        index + 1
                                    )}
                                </div>

                                <span
                                    className={`text-center text-[9px] font-semibold sm:text-xs ${
                                        index < 2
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

                {/* Main layout */}
                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px]">

                    {/* Left column */}
                    <div className="min-w-0 space-y-5">

                        {/* Passenger information */}
                        <SectionCard>
                            <SectionHeading
                                icon={Users}
                                title="Passenger Information"
                                description="Enter the details exactly as they appear on each traveler's passport."
                            />

                            <div className="space-y-5">
                                {passengers.map((passenger, index) => (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-slate-200 p-3 sm:p-4"
                                    >
                                        <div className="mb-4 flex items-center justify-between rounded-lg bg-primary/5 px-3 py-2">
                                            <div className="flex items-center gap-2">
                                                <User size={15} className="text-primary" />

                                                <span className="text-xs font-bold text-slate-800">
                                                    {passenger.type} {passengerCounts[passenger.type] > 1
                                                        ? passengers
                                                            .slice(0, index + 1)
                                                            .filter((p) => p.type === passenger.type)
                                                            .length
                                                        : ""}
                                                </span>
                                            </div>

                                            <span className="rounded-full bg-primary/10 px-2 py-1 text-[9px] font-bold text-primary">
                                                {passenger.type}
                                            </span>
                                        </div>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <Field label="First Name" required>
                                                <input
                                                    className={inputClass}
                                                    placeholder="Enter first name"
                                                    value={passenger.firstName}
                                                    onChange={(e) =>
                                                        updatePassenger(index, "firstName", e.target.value)
                                                    }
                                                    autoComplete="given-name"
                                                    required
                                                />
                                            </Field>

                                            <Field label="Last Name" required>
                                                <input
                                                    className={inputClass}
                                                    placeholder="Enter last name"
                                                    value={passenger.lastName}
                                                    onChange={(e) =>
                                                        updatePassenger(index, "lastName", e.target.value)
                                                    }
                                                    autoComplete="family-name"
                                                    required
                                                />
                                            </Field>

                                            <Field label="Date of Birth" required>
                                                <input
                                                    type="date"
                                                    className={inputClass}
                                                    value={passenger.dateOfBirth}
                                                    onChange={(e) =>
                                                        updatePassenger(index, "dateOfBirth", e.target.value)
                                                    }
                                                    required
                                                />
                                            </Field>

                                            <Field label="Gender" required>
                                                <select
                                                    className={inputClass}
                                                    value={passenger.gender}
                                                    onChange={(e) =>
                                                        updatePassenger(index, "gender", e.target.value)
                                                    }
                                                    required
                                                >
                                                    <option value="">Select gender</option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </Field>

                                          
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {passengers.length <
                                search.adults + search.children + search.infants && (
                                <button
                                    type="button"
                                    onClick={handleAddPassenger}
                                    className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-primary/40 text-xs font-bold text-primary transition hover:bg-primary/5"
                                >
                                    <Plus size={15} />
                                    Add Another Passenger
                                </button>
                            )}

                            <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
                                Please ensure that passenger names and document
                                details match the travel documents. Incorrect
                                information may result in additional charges or
                                denied boarding.
                            </p>
                        </SectionCard>

                        {/* Contact information */}
                        <SectionCard>
                            <SectionHeading
                                icon={Mail}
                                title="Contact Information"
                                description="We'll send your booking updates and details here."
                            />

                            <div className="grid gap-3 sm:grid-cols-2">
                                <Field label="Email Address" required>
                                    <div className="relative">
                                        <Mail
                                            size={14}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="email"
                                            className={`${inputClass} pl-9`}
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </Field>

                                <Field label="Phone Number" required>
                                    <div className="flex min-w-0 gap-2">
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="h-10 w-[90px] shrink-0 rounded-lg border border-slate-200 bg-white px-2 text-xs outline-none focus:border-primary"
                                        >
                                            <option value="+91">+91</option>
                                            <option value="+1">+1</option>
                                            <option value="+44">+44</option>
                                            <option value="+61">+61</option>
                                            <option value="+971">+971</option>
                                        </select>

                                        <div className="relative min-w-0 flex-1">
                                            <Phone
                                                size={14}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <input
                                                type="tel"
                                                className={`${inputClass} pl-9`}
                                                placeholder="Enter phone number"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                autoComplete="tel-national"
                                                required
                                            />
                                        </div>
                                    </div>
                                </Field>
                            </div>
                        </SectionCard>

                        {/* Special requests */}
                        <SectionCard>
                            <SectionHeading
                                icon={Star}
                                title="Special Requests"
                                description="Optional – let us know if you have any special requirements."
                            />

                            <textarea
                                rows={4}
                                value={specialRequests}
                                onChange={(e) => setSpecialRequests(e.target.value)}
                                placeholder="e.g. Wheelchair assistance, special meal, seating preferences or other requests..."
                                className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10"
                            />

                            <p className="mt-2 text-[10px] text-slate-400">
                                Special requests are subject to airline availability and confirmation.
                            </p>
                        </SectionCard>

                        {/* Terms and Conditions */}
                        <SectionCard>
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <FileText size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                                        Terms & Conditions
                                    </h2>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Please review and accept our policies before continuing.
                                    </p>
                                </div>
                            </div>

                            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-primary/40 hover:bg-primary/5">
                                <input
                                    type="checkbox"
                                    checked={termsAccepted}
                                    onChange={(e) => {
                                        setTermsAccepted(e.target.checked);
                                        if (e.target.checked) setError("");
                                    }}
                                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
                                />

                                <span className="text-xs leading-6 text-slate-600">
                                    I have read and agree to the{" "}
                                    <a
                                        href="/terms-and-conditions"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Terms & Conditions
                                    </a>{" "}
                                    and{" "}
                                    <a
                                        href="/privacy-policy"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Privacy Policy
                                    </a>
                                    <span className="ml-1 font-bold text-primary">*</span>
                                </span>
                            </label>

                            <p className="mt-2 pl-1 text-[10px] leading-relaxed text-slate-400">
                                Acceptance is required before you can submit your booking request.
                            </p>
                        </SectionCard>

                        {/* Error message */}
                        {error && (
                            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                                <div className="mt-0.5 text-red-500">
                                    <ShieldCheck size={17} />
                                </div>

                                <p className="text-xs font-medium text-red-700">
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Mobile continue button */}
                        <div className="lg:hidden">
                            <button
                                type="button"
                                onClick={handleContinue}
                                disabled={submitting}
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-60"
                            >
                                <LockKeyhole size={15} />
                                {submitting ? "Saving Details..." : "Continue to Booking Request"}
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Right column */}
                    <BookingSummary
                        offer={offer}
                        search={search}
                        passengerCount={passengerCount}
                        onContinue={handleContinue}
                        submitting={submitting}
                    />
                </div>
            </div>
        </main>
    );
}
