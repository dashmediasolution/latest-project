
"use client";

import { useState } from "react";
import Link from "next/link";
import {
 
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    CircleDollarSign,
    FileCheck2,
    Mail,
    Phone,
    ShieldCheck,
    Tag,
    Receipt,
    Plane,
    RefreshCw,
    AlertCircle,
    BadgePercent,
    Scale,
    Landmark,
    Users,
    Clock3,
    Headphones,
    Menu,
} from "lucide-react";

const sections = [
    {
        title: "Clear, Transparent Prices",
        icon: ShieldCheck,
        content: (
            <>
                <p>
                    (Website Name) assures every customer a clear understanding of each cost that applies to their booking beforehand. We are dedicated to:
                </p>
                <ul>
                    <li>Show correct details about every fare.</li>
                    <li>Disclose the taxes and fees that apply.</li>
                    <li>Avoid any additional fees.</li>
                    <li>Use transparent pricing practices.</li>
                    <li>Give updates on significant fare changes.</li>
                </ul>
                <p>
                    Our aim is to assist travelers so that they can make informed decisions about their bookings without stress.
                </p>
            </>
        ),
    },
    {
        title: "What Type of Fares Customers Can See Here",
        icon: Receipt,
        content: (
            <>
                <p>
                    The fares that customers see on the (Website Name) platform generally show:
                </p>
                <ul>
                    <li>The base fare</li>
                    <li>Government fees</li>
                    <li>Airport charges</li>
                    <li>Surcharges by airline carriers</li>
                    <li>Booking-related charges</li>
                </ul>
                <p>
                    The total amount is always displayed before the overall booking is completed.
                </p>
                <p>
                    Although not included in the displayed fare, optional services will charge extra. These may include:
                </p>
                <ul>
                    <li>Seat selection</li>
                    <li>Travel insurance</li>
                    <li>Checked baggage</li>
                    <li>Priority boarding</li>
                    <li>In-flight services</li>
                    <li>Extra baggage allowance</li>
                    <li>Other optional airline services</li>
                </ul>
                <p>
                    You select the optional services on your own, and they may have a separate cost levied by the airline or travel provider.
                </p>
            </>
        ),
    },
    {
        title: "How Flight Prices Differ",
        icon: Plane,
        content: (
            <>
                <p>Airline prices may fluctuate based on these factors:</p>
                <ul>
                    <li>Seat availability</li>
                    <li>Demand and market conditions</li>
                    <li>Travel dates</li>
                    <li>Fuel costs</li>
                    <li>Route popularity</li>
                    <li>Airline inventory updates</li>
                    <li>Currency movements</li>
                </ul>
                <p>
                    (Website Name) does its best to show customers the current and accurate fares. The flight rates may vary between the time you search and the moment you complete a purchase.
                </p>
                <p>
                    The flight ticket rates remain unassured till the full purchase booking is done and the ticket has been issued.
                </p>
            </>
        ),
    },
    {
        title: "Price Variations Before the Final Booking",
        icon: RefreshCw,
        content: (
            <>
                <p>
                    It happens many times that a fare gets changed before the ticket is issued. This is often a result of updates from carriers or travel providers.
                </p>
                <p>
                    In case of an increased flight rate before ticket issuance, (Website Name) may reach out to you for:
                </p>
                <ul>
                    <li>Confirming if you accept the updated fare</li>
                    <li>Offering alternative travel options based on availability</li>
                    <li>Canceling the purchase and providing any applicable refund in line with supplier policies</li>
                </ul>
                <p>The fare is not guaranteed till it has been issued.</p>
            </>
        ),
    },
    {
        title: "Pricing Mistakes and Corrections",
        icon: AlertCircle,
        content: (
            <>
                <p>
                    Sometimes, there can be certain errors that might occur because of:
                </p>
                <ul>
                    <li>Technical glitches</li>
                    <li>System synchronization delays</li>
                    <li>Updates to travel providers’ rates</li>
                    <li>Human error</li>
                    <li>Wrong data from the third party</li>
                </ul>
                <p>(Website Name) gives you the liberty to:</p>
                <ul>
                    <li>Correct pricing errors</li>
                    <li>Change wrong fare displays.</li>
                    <li>Cancel bookings made at a wrong fare.</li>
                    <li>Choose the right option to continue at the corrected price.</li>
                </ul>
                <p>
                    If the fare price is affected by a pricing error, (Website Name) will act quickly and inform you.
                </p>
            </>
        ),
    },
    {
        title: "Discount Deals and Promos",
        icon: BadgePercent,
        content: (
            <>
                <p>
                    At (Website Name), we provide several promotional fares and special offers on flight tickets. All our travel deals are:
                </p>
                <ul>
                    <li>Based on availability</li>
                    <li>May come with certain terms and conditions</li>
                    <li>Can end at any time without prior notice</li>
                    <li>Only applicable for specific travel dates</li>
                    <li>Cannot be refunded or changed unless clearly specified</li>
                </ul>
                <p>Always read the ticket rules before you complete your booking.</p>
            </>
        ),
    },
    {
        title: "Airline Rules Applied to Each Ticket",
        icon: Scale,
        content: (
            <>
                <p>
                    Airline carriers have their own fare rules and limitations. Based on what type of ticket you choose; your booking might be:
                </p>
                <ul>
                    <li>Non-refundable</li>
                    <li>Non-transferable</li>
                    <li>Non-changeable</li>
                    <li>Can include penalties and fees</li>
                </ul>
                <p>
                    You must go through every fare rule for your selected schedule before you complete the booking.
                </p>
            </>
        ),
    },
    {
        title: "How Taxes and Government Fees are Applicable",
        icon: Landmark,
        content: (
            <>
                <p>
                    Your air tickets will include the applicable taxes, security fees, airport charges, and government fees.
                </p>
                <p>
                    Government and carriers may change fees without prior notice. If there are any changes made after purchase, the total cost of your travel will be affected.
                </p>
            </>
        ),
    },
    {
        title: "Third Parties are Outside Control",
        icon: Users,
        content: (
            <>
                <p>
                    (Website Name) is a self-operated travel company for customers and travel providers.
                </p>
                <p>
                    Fare availability, flight schedules, airline policies, and ticket rates are in the hands of carriers and other travel suppliers.
                </p>
                <p>
                    (Website Name) can’t assure that supplier-provided details will stay the same after they are displayed on our site.
                </p>
            </>
        ),
    },
    {
        title: "What Customers Should Do From Their End?",
        icon: FileCheck2,
        content: (
            <>
                <p>Being a customer, you must:</p>
                <ul>
                    <li>Check booking details carefully.</li>
                    <li>Verify passenger names before the ticket is issued.</li>
                    <li>Go through all the fare restrictions.</li>
                    <li>Understand cancellation and refund policies.</li>
                    <li>Ensure all travel information is accurate before payment.</li>
                </ul>
                <p>
                    An additional fee may be charged by the airline or supplier if there is any mistake on the customer’s end.
                </p>
            </>
        ),
    },
    {
        title: "Latest Info on This Policy",
        icon: Clock3,
        content: (
            <>
                <p>
                    The current Fare Disclosure Policy can be changed at any time. All the changes will take effect as they are posted on this page.
                </p>
                <p>
                    (Website Name) allows customers to regularly review this policy and stay up to date on any new changes.
                </p>
            </>
        ),
    },
];

export default function FareDisclosurePolicy() {
    const [activeSection, setActiveSection] = useState(0);
    const [expanded, setExpanded] = useState<number[]>(sections.map((_, i) => i));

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
        document.getElementById(`policy-${index}`)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <main className="min-h-screen bg-[#F6F8F7] text-slate-800">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#005049]">
                <div className="absolute -right-24 -top-36 h-[400px] w-[400px] rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-24 h-[300px] w-[300px] rounded-full border border-white/10" />
                <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[#ffffff]/5 blur-3xl" />

                <div className="relative mx-auto max-w-[1250px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20">
                    <div className="mb-7 flex items-center gap-2 text-sm text-white/65">
                        <Link href="/" className="transition hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-white">Fare Disclosure Policy</span>
                    </div>

                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                            <ShieldCheck size={15} />
                            Pricing Transparency
                        </div>

                        <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[64px]">
                            Fare Disclosure Policy.
 
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                            Customers can easily learn how we set the fare, apply taxes and service charges, whether a fare is available or not, and other booking-related taxes prior to booking.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-white/70">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Clear pricing
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Transparent fees
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#B8D7CE]" />
                                Booking clarity
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="mx-auto max-w-[1250px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
                <div className="grid items-start gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-12">

                    {/* Sidebar */}
                    <aside className="lg:sticky lg:top-24">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-5 py-5">
                                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#005049]">
                                    On this page
                                </p>
                                <h2 className="mt-1 text-lg font-bold text-slate-900">
                                    Policy Contents
                                </h2>
                            </div>

                            <nav className="p-3">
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
                                        document.getElementById("contact-policy")?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                    }
                                    className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-[#005049] transition hover:bg-[#005049]/[0.07]"
                                >
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#005049] text-white">
                                        <Headphones size={14} />
                                    </span>
                                    Get in Touch
                                </button>
                            </nav>
                        </div>

                        <div className="mt-5 rounded-2xl bg-[#005049] p-5 text-white">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                <CircleDollarSign size={21} />
                            </div>
                            <h3 className="mt-4 text-lg font-bold">
                                Travel with clarity.
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/70">
                                Understand your fare, review the details, and make informed booking decisions.
                            </p>
                        </div>
                    </aside>

                    {/* Policy Sections */}
                    <div className="min-w-0">
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#005049]">
                                    Important Information
                                </p>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    Understanding Our Pricing
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Everything you need to know about fares, fees and ticket pricing.
                                </p>
                            </div>

                            <button
                                onClick={() =>
                                    setExpanded(
                                        expanded.length === sections.length
                                            ? []
                                            : sections.map((_, i) => i)
                                    )
                                }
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
                                        id={`policy-${index}`}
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
                                                <div className="policy-content text-sm leading-7 text-slate-600 sm:text-[15px]">
                                                    {section.content}
                                                </div>
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>

                        {/* Contact */}
                        <section
                            id="contact-policy"
                            className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl bg-[#005049] p-6 text-white sm:p-9"
                        >
                            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                                <div>
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                        <Headphones size={22} />
                                    </div>
                                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.17em] text-[#B8D7CE]">
                                        Section 12
                                    </p>
                                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                                        Get in Touch
                                    </h2>
                                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/70">
                                        For any queries regarding the Fare Disclosure Policy or your travel purchase, feel free to reach us at:
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 sm:min-w-[220px]">
                                    <a
                                        href="tel:YOUR_CONTACT_NUMBER"
                                        className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#005049] transition hover:bg-[#E8F0ED]"
                                    >
                                        <Phone size={17} />
                                        Contact Number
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

                            <div className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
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

                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#005049]/10 bg-[#005049]/[0.04] p-4">
                            <ShieldCheck className="mt-0.5 shrink-0 text-[#005049]" size={19} />
                            <p className="text-xs leading-6 text-slate-600">
                                The current Fare Disclosure Policy can be changed at any time. All the changes will take effect as they are posted on this page.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .policy-content p {
                    margin-bottom: 16px;
                }

                .policy-content p:last-child {
                    margin-bottom: 0;
                }

                .policy-content ul {
                    margin: 12px 0 20px;
                    display: grid;
                    gap: 9px;
                }

                .policy-content li {
                    position: relative;
                    padding-left: 27px;
                }

                .policy-content li::before {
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
