
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ShieldCheck,
    Clock,
    RefreshCw,
    CalendarClock,
    CircleDollarSign,
    Phone,
    UserCheck,
    Plane,
    Ticket,
    Ban,
    Umbrella,
    CreditCard,
    CloudLightning,
    CalendarDays,
    Headphones,
    Mail,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    FileText,
    ArrowRight,
} from "lucide-react";

const sections = [
    {
        title: "The 24-Hour Time for Flight Cancelation",
        icon: Clock,
        content: (
            <p>
                Tickets that are eligible can be canceled within 24 hours and receive a 100% refund as per the US Department of Transportation. That is possible only if the tickets are booked at least 7 days prior to departure.
            </p>
        ),
    },
    {
        title: "Cancelation & Refund Processing",
        icon: RefreshCw,
        content: (
            <>
                <p>
                    The airline rules decide if you qualify to get a refund for your canceled flights or a future flight credit. Different tickets or fare classes have specific refund policies.
                </p>
                <ul>
                    <li>
                        If it is a refundable booking, you can cancel it any time before the flight takes off and secure a refund. But the airline penalty will be deducted from the refundable amount.
                    </li>
                    <li>
                        For non-refundable tickets, there is no money back on cancelations. The passengers may get an e-credit, or they might have their flight reschedule.
                    </li>
                    <li>
                        For basic economy and promotional fares, the refund rules are very strict. Some of them cannot be changed at all.
                    </li>
                </ul>
                <p>
                    You can get clarifications about fare rules from our experts before you pay. If you prefer booking online, the latest rules will be shown at checkout.
                </p>
                <p>
                    For any doubts or confusion, speak to our agent before you book. Know everything beforehand to avoid any loss in the future.
                </p>
            </>
        ),
    },
    {
        title: "Requested Refund Expected Time",
        icon: CalendarClock,
        content: (
            <>
                <p>
                    When the refund is approved, the airline or supplier transfers it to the customer’s original payment method (debit/credit cards). This can take about 7 to 21 business days.
                </p>
                <p>
                    The airline can take its own time to refund, and that is beyond our control. Sometimes, it can take several weeks to credit the amount.
                </p>
                <p>
                    If the refund takes too long to come, you can contact us directly, and we will discuss your case with the airline.
                </p>
            </>
        ),
    },
    {
        title: "Service & Cancellation Charges",
        icon: CircleDollarSign,
        content: (
            <>
                <p>
                    (Company Name) will charge an administration fee for every change or cancelation request. Also, it will include the airline or supplier penalty. We provide the customer with the total of everything beforehand.
                </p>
                <p>
                    For flights canceled or rescheduled by airlines, the refund or rebooking depends on the airline’s rules and applicable law. No fee is applied for a flight cancelation or a major schedule change by the airline.
                </p>
            </>
        ),
    },
    {
        title: "How to Cancel or Modify Flights",
        icon: Phone,
        content: (
            <>
                <p>
                    Connect with us using the given contact information. Our experts are there to assist round-the-clock. You can also send an email at (EMAIL ADDRESS).
                </p>
                <p>
                    Provide your booking reference or PNR and the name of the passenger. Clarify if you request a cancelation, flight change, name change, or booking refund.
                </p>
                <p>
                    Our team will check the ticket rules and tell you the exact cost. This means you will get details of everything (airline penalty, service charge, etc.) before we start doing anything. We cannot move ahead until your confirmation. Once the supplier or airline releases the funds, the refund amount will be sent to your original booking method.
                </p>
            </>
        ),
    },
    {
        title: "No-Show Policy and Its Consequences",
        icon: Ban,
        content: (
            <>
                <p>
                    A passenger is marked as “No-Show” when they miss a flight without canceling it in the first place. Most carriers see this as the ticket being used, and so there won’t be any refund or e-credit. If you are late to the airport or realize that you cannot make it to the boarding gates, call our experts before the departure time.
                </p>
                <p>
                    We will provide you with the necessary help at the last minute. Contacting us before departure can help you save some of your ticket value. But once the flight has flown, we cannot do anything after that.
                </p>
            </>
        ),
    },
    {
        title: "Airline-Initiated Cancelations and Schedule Changes",
        icon: Plane,
        content: (
            <>
                <p>
                    When the cancelation is from the airline’s end, the passenger may be eligible for a new booking, a future flight credit, refund, or a voucher.
                </p>
                <p>
                    But that totally depends on the policy. Under the airline's contract of carriage and DOT rules, a passenger can secure a full refund or free rebooking. We will look at your options with you, suggest the most beneficial one, and handle the rebooking without charging any extra fee.
                </p>
            </>
        ),
    },
    {
        title: "Partially Used Air Tickets",
        icon: Ticket,
        content: (
            <p>
                If one segment of your round trip is completed, any available refund can be used on the remaining portion as per the airline's policy. You can avail the exact amount from our help before you choose what to do.
            </p>
        ),
    },
    {
        title: "Exclusions and Non-Refundable Components",
        icon: ShieldCheck,
        content: (
            <>
                <p>
                    As per the fare rules, there are some things that cannot be refunded, like non-refundable airline tickets, service and processing fees, seat and baggage fees, travel insurance premiums, supplier charges, and discount/promos.
                </p>
                <p>
                    Any confusion regarding any of these things? If yes, feel free to reach out to us.
                </p>
            </>
        ),
    },
    {
        title: "Coverage for Travel",
        icon: Umbrella,
        content: (
            <>
                <p>
                    Airline refunds don’t cover every problem that occurs. Common examples include a medical emergency or missing a connecting flight booked on a separate ticket.
                </p>
                <p>
                    It is wise to purchase travel insurance for international tours. Whenever you make your reservation, our experts can help you select the right plan.
                </p>
            </>
        ),
    },
    {
        title: "Chargebacks & Billing Disputes",
        icon: CreditCard,
        content: (
            <>
                <p>
                    If you have a problem with a charge on your bill, discuss this with our experts before requesting the bank to cancel the payment.
                </p>
                <p>
                    We can fix such issues in no time on just a phone call. If you ask your bank to step in while we are already working on your refund, the process to get your money back might take longer.
                </p>
            </>
        ),
    },
    {
        title: "Force Majeure and Third-Party Delays",
        icon: CloudLightning,
        content: (
            <>
                <p>
                    We are not liable for delays, cancellations, or refund limits caused by events that are beyond our control or the supplier’s control.
                </p>
                <p>
                    The best example is extreme weather conditions, government restrictions, natural disasters, public health situations, or strikes and security incidents.
                </p>
                <p>
                    Transferring refunds in any such situation would depend on the airline’s terms and conditions, and our expert can assist through the process.
                </p>
            </>
        ),
    },
    {
        title: "What’s the Latest?",
        icon: CalendarDays,
        content: (
            <p>
                We amend our refund and cancelation policy in a timely manner. What you see on this page is the most updated version, and it is the one that currently applies.
            </p>
        ),
    },
    {
        title: "Reach Us for Help",
        icon: Headphones,
        content: (
            <p>
                We are here to answer all your queries. Our support team is there 24/7. You will get the right person’s assistance.
            </p>
        ),
    },
];

export default function RefundCancellationPolicy() {
    const [activeSection, setActiveSection] = useState(0);
    const [expanded, setExpanded] = useState<number[]>(
        sections.map((_, i) => i)
    );

    const toggleSection = (index: number) => {
        setExpanded((prev) =>
            prev.includes(index)
                ? prev.filter((item) => item !== index)
                : [...prev, index]
        );
        setActiveSection(index);
    };

    const navigateToSection = (index: number) => {
        setActiveSection(index);
        document.getElementById(`refund-${index}`)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const toggleAll = () => {
        setExpanded(
            expanded.length === sections.length
                ? []
                : sections.map((_, i) => i)
        );
    };

    return (
        <main className="min-h-screen bg-[#F6F8F7] text-slate-800">

            {/* HERO */}
            <section className="relative overflow-hidden bg-[#005049]">
                <div className="absolute -right-24 -top-36 h-[400px] w-[400px] rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-24 h-[300px] w-[300px] rounded-full border border-white/10" />
                <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

                <div className="relative mx-auto max-w-[1250px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20">

                    <div className="mb-7 flex items-center gap-2 text-sm text-white/65">
                        <Link href="/" className="transition hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-white">
                            Refund & Cancellation Policy
                        </span>
                    </div>

                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                            <RefreshCw size={15} />
                            Booking Changes & Refunds
                        </div>

                        <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                          Cancellation and Refund  Policy.
                             
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                            This page provides details to travelers on the cancellation process, refund eligibility, processing timelines, service charges and flight modifications.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-white/70">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Refund information
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Cancellation support
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Booking assistance
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="mx-auto max-w-[1250px] px-5 pt-10 sm:px-8 lg:px-10">
                <div className="rounded-2xl border border-[#005049]/10 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#005049]/[0.08] text-[#005049]">
                            <FileText size={21} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                About This Policy
                            </h2>
                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                The refund and cancelation policy applies to all bookings made on the (Website Name) platform.
                            </p>
                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                A sudden plan change is understandable, so our cancelation policy allows passengers to easily cancel their existing bookings and claim a refund soon.
                            </p>
                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                This policy can be a great help and a great relief for our passengers. Everything can be done smoothly. The process is simple to carry out online.
                            </p>
                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                Flight changes and cancelation follow the same rule, and there is a fee per change and cancelation request, with the penalty levied by the carrier. We show you the fees applied before you can pay for a
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* POLICY CONTENT */}
            <section className="mx-auto max-w-[1250px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
                <div className="grid items-start gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-12">

                    {/* SIDEBAR */}
                    <aside className="lg:sticky lg:top-24">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-5 py-5">
                                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#005049]">
                                    On this page
                                </p>
                                <h2 className="mt-1 text-lg font-bold text-slate-900">
                                    Policy Contents
                                </h2>
                                <p className="mt-1 text-xs text-slate-400">
                                    {sections.length} policy sections
                                </p>
                            </div>

                            <nav className="max-h-[65vh] overflow-y-auto p-3">
                                {sections.map((section, index) => {
                                    const Icon = section.icon;

                                    return (
                                        <button
                                            key={section.title}
                                            onClick={() => navigateToSection(index)}
                                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium transition ${
                                                activeSection === index
                                                    ? "bg-[#005049]/[0.08] text-[#005049]"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-[#005049]"
                                            }`}
                                        >
                                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                                activeSection === index
                                                    ? "bg-[#005049] text-white"
                                                    : "bg-slate-100 text-slate-500"
                                            }`}>
                                                <Icon size={14} />
                                            </span>

                                            <span className="min-w-0 flex-1 leading-5">
                                                {index + 1}. {section.title}
                                            </span>
                                        </button>
                                    );
                                })}

                                <button
                                    onClick={() =>
                                        document.getElementById("refund-contact")?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                    }
                                    className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-[#005049] transition hover:bg-[#005049]/[0.07]"
                                >
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#005049] text-white">
                                        <Headphones size={14} />
                                    </span>
                                    Reach Us for Help
                                </button>
                            </nav>
                        </div>

                        <div className="mt-5 rounded-2xl bg-[#005049] p-5 text-white">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                <RefreshCw size={21} />
                            </div>
                            <h3 className="mt-4 text-lg font-bold">
                                Need Booking Support?
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/70">
                                Our support team is here to help with your flight changes, cancellations and refund queries.
                            </p>
                        </div>
                    </aside>

                    {/* CONTENT */}
                    <div className="min-w-0">
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#005049]">
                                    Customer Information
                                </p>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    Refund & Cancellation Details
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Everything you need to know about managing your travel booking.
                                </p>
                            </div>

                            <button
                                onClick={toggleAll}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#005049] transition hover:border-[#005049]"
                            >
                                {expanded.length === sections.length
                                    ? "Collapse All"
                                    : "Expand All"}
                            </button>
                        </div>

                        <div className="space-y-4">
                            {sections.map((section, index) => {
                                const Icon = section.icon;
                                const isExpanded = expanded.includes(index);

                                return (
                                    <article
                                        key={section.title}
                                        id={`refund-${index}`}
                                        className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                                            activeSection === index
                                                ? "border-[#005049]/30 shadow-md shadow-[#005049]/5"
                                                : "border-slate-200 shadow-sm"
                                        }`}
                                    >
                                        <button
                                            onClick={() => toggleSection(index)}
                                            aria-expanded={isExpanded}
                                            className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                                        >
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#005049]/[0.08] text-[#005049]">
                                                <Icon size={20} />
                                            </span>

                                            <span className="min-w-0 flex-1">
                                                <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#005049]/70">
                                                    Section {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <span className="mt-1 block text-base font-bold leading-6 text-slate-900 sm:text-lg">
                                                    {section.title}
                                                </span>
                                            </span>

                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-500">
                                                {isExpanded
                                                    ? <ChevronUp size={17} />
                                                    : <ChevronDown size={17} />}
                                            </span>
                                        </button>

                                        {isExpanded && (
                                            <div className="border-t border-slate-100 px-5 pb-6 pt-5 sm:px-6">
                                                <div className="refund-content text-sm leading-7 text-slate-600 sm:text-[15px]">
                                                    {section.content}
                                                </div>
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>

                        {/* CONTACT SECTION */}
                        <section
                            id="refund-contact"
                            className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl bg-[#005049] p-6 text-white sm:p-9"
                        >
                            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                                <div>
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                        <Headphones size={22} />
                                    </div>

                                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.17em] text-[#B8D7CE]">
                                        24/7 Customer Assistance
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                                        Reach Us for Help
                                    </h2>

                                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/70">
                                        We are here to answer all your queries. Our support team is there 24/7. You will get the right person’s assistance.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 sm:min-w-[220px]">
                                    <a
                                        href="tel:YOUR_CONTACT_NUMBER"
                                        className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#005049] transition hover:bg-[#E8F0ED]"
                                    >
                                        <Phone size={17} />
                                        Call Us
                                    </a>

                                    <a
                                        href="mailto:YOUR_EMAIL_ADDRESS"
                                        className="flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                                    >
                                        <Mail size={17} />
                                        Email Us
                                    </a>
                                </div>
                            </div>

                            <div className="mt-8 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                                        Contact Number
                                    </p>
                                    <p className="mt-2 text-sm font-medium">
                                        YOUR CONTACT NUMBER
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                                        Email Address
                                    </p>
                                    <p className="mt-2 break-all text-sm font-medium">
                                        YOUR EMAIL ADDRESS
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* BOTTOM NOTE */}
                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#005049]/10 bg-[#005049]/[0.04] p-4">
                            <ShieldCheck
                                className="mt-0.5 shrink-0 text-[#005049]"
                                size={19}
                            />
                            <p className="text-xs leading-6 text-slate-600">
                                The refund and cancelation policy applies to all bookings made on the (Website Name) platform. Refunds, cancellations and modifications remain subject to the applicable airline and supplier terms.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .refund-content p {
                    margin-bottom: 16px;
                }

                .refund-content p:last-child {
                    margin-bottom: 0;
                }

                .refund-content ul {
                    margin: 12px 0 20px;
                    display: grid;
                    gap: 12px;
                }

                .refund-content li {
                    position: relative;
                    padding-left: 27px;
                }

                .refund-content li::before {
                    content: "";
                    position: absolute;
                    left: 2px;
                    top: 10px;
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #005049;
                    box-shadow: 0 0 0 4px rgba(0, 80, 73, 0.08);
                }

                html {
                    scroll-behavior: smooth;
                }
            `}</style>
        </main>
    );
}
