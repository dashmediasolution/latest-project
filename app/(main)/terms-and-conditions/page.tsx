

"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ShieldCheck,
    Plane,
    CreditCard,
    RefreshCw,
    FileCheck,
    Clock,
    Phone,
    Umbrella,
    Globe,
    Copyright,
    Scale,
    UserCheck,
    ExternalLink,
    Lock,
    CloudLightning,
    CalendarDays,
    Gavel,
    Headphones,
    Building2,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    Mail,
    ArrowRight,
    CircleDollarSign,
    FileText,
} from "lucide-react";

const sections = [
    {
        title: "How (Website Name) Works",
        icon: Plane,
        content: (
            <>
                <p>
                    (Website Name) is one of the reputable agencies in California, United States. We are a self-governing company that can assist customers with flight booking and organizing itineraries with air carriers and other travel service providers.
                </p>
                <p>
                    Whatever you see on our platform is retrieved from flight search data providers and often updates from time to time.
                </p>
                <p>
                    The flight is provided by the carrier that issues the ticket. (Company name) is the company that looks after the customers’ booking request.
                </p>
                <p>
                    For any help, you can connect with our experts at (phone number) any time, any day. They can assist you in searching for the best fares, explain your options, and complete your reservation on just a call.
                </p>
            </>
        ),
    },
    {
        title: "Flight Ticket Rates and Booking Process",
        icon: Plane,
        content: (
            <>
                <p>
                    Prices and available tickets that are displayed in search results update from time to time. A price is only locked in after you agree to the final cost, complete the payment, and the airline issues your ticket.
                </p>
                <p>
                    The final cost of a ticket includes everything from flight price to government taxes and service charges. The full price will be shown to you before payment, and we will never charge you until you are okay with it.
                </p>
                <p>
                    Sending an online request means that you have just booked your place in line, and it does not signify a full ticket yet. Your trip is only official once you are satisfied with the fare, pay for it, and the airline creates the ticket. After that, an e-ticket will be sent to your email in a few hours.
                </p>
                <p>
                    We advise you to carefully check every single detail before you book! Double-check your name, contact number, residential address, and other details. Your name and address must match the passport or official government ID.
                </p>
                <p>
                    If a name is spelled incorrectly, the carrier might charge a big fee to fix it or not let you board the flight. For any spelling errors made at the time of booking, (Website Name) is not responsible in such situations.
                </p>
                <p>
                    Lastly, if a computer mistake shows the incorrect fare, we may have to cancel the booking and give you your refund.
                </p>
            </>
        ),
    },
    {
        title: "Acceptable Payment Modes",
        icon: CreditCard,
        content: (
            <>
                <p>All payments are accepted in USD only.</p>
                <p>
                    The website booking form doesn’t collect payment card numbers, security codes, or billing card details.
                </p>
                <p>
                    Submitting a booking request doesn’t charge you and does not issue a ticket. A travel agent will confirm the itinerary, availability, fare rules, and full total, including a minimal service fee for each ticket. Payment is set only after the customer accepts the total amount.
                </p>
                <p>
                    While paying, you confirm that you have the authority to use that particular payment mode. If the reservations are made from unauthorized payment methods, they’ll be canceled.
                </p>
            </>
        ),
    },
    {
        title: "Cancellations, Flight Changes, and Refunds",
        icon: RefreshCw,
        content: (
            <>
                <p>
                    Every change, cancellation, and refund follows the fare rules of the airline or supplier providing your travel. You'll find the full details in our Refund & Cancellation Policy.
                </p>
                <p>
                    Refunds approved by the supplier are returned to your original payment method, usually within 7 to 21 business days after we receive the funds from the supplier.
                </p>
                <p>
                    A fee of $45 per change or cancellation request will be applied, in addition to any airline penalty. We disclose the applicable total and obtain your approval before processing.
                </p>
                <p>
                    If you miss your flight without cancelling in advance, the airline's rules may mean you lose the full value of the ticket.
                </p>
                <p>
                    If you want to change or cancel the booking, connect with us on the (given number) or drop an email at (Email Address).
                </p>
            </>
        ),
    },
    {
        title: "Documents Required on Travel",
        icon: FileCheck,
        content: (
            <>
                <p>
                    You are responsible for making sure every traveler has a valid passport, visa, and any other documents needed for their destination and any countries they pass through. As a general rule, your passport should be valid for at least six months after your return date, as many countries require this.
                </p>
                <p>
                    Airlines and immigration authorities can refuse boarding or entry to anyone without the right documents. We aren't liable for losses caused by missing or invalid documents, although we'll always do what we can to help.
                </p>
            </>
        ),
    },
    {
        title: "Schedules & Delays",
        icon: Clock,
        content: (
            <>
                <p>
                    Airlines can change their schedules at any time. It is good to check your departure time directly with the airline 24 to 72 hours before you travel.
                </p>
                <p>
                    We aren't liable for cancellations, delays, overbooking, or schedule changes made by airlines, hotels, or other suppliers. These are covered by the supplier's contract of carriage and by applicable regulations, such as U.S. Department of Transportation passenger rights for flights to or from the United States. We will, however, help you rebook or claim compensation wherever you're eligible.
                </p>
            </>
        ),
    },
    {
        title: "Mobile Phone Reservations and Exclusive Offers",
        icon: Phone,
        content: (
            <>
                <p>
                    If the ticket prices are quoted over the call, then they are valid only for the time our agent informs you and depend on seat availability.
                </p>
                <p>
                    A phone booking is confirmed as we receive payment and issue a PNR. The T&C will then apply wholly.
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
                    For confident and secure travel, it is strongly advised to purchase travel insurance. This will cover your trip from start to end, including flight cancellations, medical costs, lost baggage, and missed connections.
                </p>
                <p>
                    Refunds from air carriers may not cover everything, so it is wise to get your trip insured in the first place.
                </p>
                <p>
                    <strong>Note:</strong> Our platform is not liable for costs or losses that suitable insurance would have covered. Our experts can assist you in selecting a plan at the time of booking.
                </p>
            </>
        ),
    },
    {
        title: "How Can You Use the Site?",
        icon: Globe,
        content: (
            <p>
                Don’t use our platform for any illegal activity. Do not try to gain unauthorized access to our systems, or use automated tools to copy our content or fare data, or make speculative, false, or fraudulent bookings. We can blacklist such users from using our website or services.
            </p>
        ),
    },
    {
        title: "Rights to Intellectual Property",
        icon: Copyright,
        content: (
            <p>
                All material on our site such as text, images and logos are owned by, or licensed to, (Website Name) and/or are protected by intellectual property legislation. You must not reproduce or share this material without our written consent.
            </p>
        ),
    },
    {
        title: "Liability Limits",
        icon: Scale,
        content: (
            <>
                <p>
                    We will not be liable for any indirect or consequential loss or damage suffered by you as a result of your use of our services. This might, for example, include lost income, missed connections and/or an adversely affected holiday experience.
                </p>
                <p>
                    Our aggregate liability for any booking-related claim shall never surpass the service charge received for that booking.
                </p>
                <p>
                    Nothing in these terms and conditions seeks to exclude liability where this is not possible under applicable legislation.
                </p>
            </>
        ),
    },
    {
        title: "Indemnification",
        icon: UserCheck,
        content: (
            <p>
                You agree to indemnify and keep (Website Name) indemnified from all claims, losses and/or damages which are incurred by reason of your breach of these terms and conditions; non-compliance with travel document requirements; or infringement of any legislation or the rights of a third party.
            </p>
        ),
    },
    {
        title: "Links to Third-Party Website",
        icon: ExternalLink,
        content: (
            <p>
                Third-party website links may also open when you are on our platform. These websites could be of the air carriers, payment gateways and travel suppliers. We aren't responsible for their content or practices.
            </p>
        ),
    },
    {
        title: "Privacy and Cookie Policy",
        icon: Lock,
        content: (
            <p>
                Our Privacy Policy sets out how we gather, use, and keep your personal details protected. Our Cookies Policy tells you more about cookies.
            </p>
        ),
    },
    {
        title: "What is Beyond Control",
        icon: CloudLightning,
        content: (
            <p>
                We are not liable if we are unable to supply travelers with their booked services as a consequence of factors outside of our, and/or the relevant supplier's, control. These can include severe weather, natural disasters, governmental controls, public health issues, industrial action, terrorism and other exceptional events. Again, refunds will depend upon the relevant supplier's refund conditions. We will endeavor to support you through this.
            </p>
        ),
    },
    {
        title: "Updates on Policy",
        icon: CalendarDays,
        content: (
            <p>
                From time to time we may amend these terms and conditions. The version shown on this page is the current version. By continuing to use our site, you are confirming your acceptance of any amended terms and conditions.
            </p>
        ),
    },
    {
        title: "Governing Law",
        icon: Gavel,
        content: (
            <p>
                These terms and conditions are governed by the laws of the State of New York, United States, excluding its conflict of laws provisions. Any dispute concerning these terms and conditions or our services will fall under the sole jurisdiction of the state and federal courts of the State of New York.
            </p>
        ),
    },
    {
        title: "How to Get Connected with Us!",
        icon: Headphones,
        content: (
            <>
                <p>
                    For any queries regarding our terms and conditions or to book, you can always contact us and will always speak to a live person.
                </p>
                <ul>
                    <li>Call us at (Contact Number)</li>
                    <li>Send an email at (Email Address)</li>
                    <li>Our Office Address: (Address Info)</li>
                </ul>
            </>
        ),
    },
    {
        title: "Details About Company, Service Charges, and E-Ticket Delivery",
        icon: Building2,
        content: (
            <>
                <p>
                    In addition to an airline’s fare and relevant taxes, a $25 service charge is charged per ticket. Full quotation information is provided to you and must be confirmed by you prior to payment. We only accept USD.
                </p>
                <p>
                    Once payment has been made and a ticket successfully issued, your electronic ticket is then normally emailed to you within 3-6 hours (depending on the airline's processing times). Please note that a booking request does not itself constitute a ticket.
                </p>
                <p>
                    Alterations and cancellations are subject to airline fare terms and also incur an agency charge of $45 per alteration or cancellation. Again, we clearly inform you of the total cost, which must be confirmed by you.
                </p>
            </>
        ),
    },
];

export default function TermsAndConditionsPage() {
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
        document.getElementById(`terms-${index}`)?.scrollIntoView({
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
                        <span className="text-white">Terms & Conditions</span>
                    </div>

                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                            <ShieldCheck size={15} />
                            Website Usage & Policies
                        </div>

                        <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[64px]">
                            Terms &  Conditions.
                           
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                            The terms and conditions page of (Website Name) includes all the rules for using our platform and our services like flight search, booking requests, and related travel support.
                        </p>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">
                            With (Website Name), you can easily look for flight rates and select your air tickets online or by phone. From this moment, you confirm that you have read, understood and accepted these Terms. If you don't agree with them, don't use our services.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-white/70">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Booking terms
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Customer rights
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Travel policies
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN CONTENT */}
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
                                    Terms Overview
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
                                        document.getElementById("terms-contact")?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                    }
                                    className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-[#005049] transition hover:bg-[#005049]/[0.07]"
                                >
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#005049] text-white">
                                        <Headphones size={14} />
                                    </span>
                                    Contact Us
                                </button>
                            </nav>
                        </div>

                        <div className="mt-5 rounded-2xl bg-[#005049] p-5 text-white">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                <FileText size={21} />
                            </div>
                            <h3 className="mt-4 text-lg font-bold">
                                Know Before You Book.
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/70">
                                Please review our terms carefully before using our booking services.
                            </p>
                        </div>
                    </aside>

                    {/* POLICY CONTENT */}
                    <div className="min-w-0">
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#005049]">
                                    Important Information
                                </p>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    Terms of Service
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Please read all sections to understand our services and policies.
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
                                        id={`terms-${index}`}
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
                                                <div className="terms-content text-sm leading-7 text-slate-600 sm:text-[15px]">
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
                            id="terms-contact"
                            className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl bg-[#005049] p-6 text-white sm:p-9"
                        >
                            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                                <div>
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                        <Headphones size={22} />
                                    </div>

                                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.17em] text-[#B8D7CE]">
                                        Get Assistance
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                                        How to Get Connected with Us!
                                    </h2>

                                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/70">
                                        For any queries regarding our terms and conditions or to book, you can always contact us and will always speak to a live person.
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

                                <div className="sm:col-span-2">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                                        Office Address
                                    </p>
                                    <p className="mt-2 text-sm font-medium">
                                        YOUR OFFICE ADDRESS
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
                                From time to time we may amend these terms and conditions. The version shown on this page is the current version. By continuing to use our site, you are confirming your acceptance of any amended terms and conditions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .terms-content p {
                    margin-bottom: 16px;
                }

                .terms-content p:last-child {
                    margin-bottom: 0;
                }

                .terms-content ul {
                    margin: 12px 0 20px;
                    display: grid;
                    gap: 9px;
                }

                .terms-content li {
                    position: relative;
                    padding-left: 27px;
                }

                .terms-content li::before {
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
