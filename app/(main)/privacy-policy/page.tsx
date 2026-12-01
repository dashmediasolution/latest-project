
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    CheckCircle2,
    ChevronDown,
    FileText,
    Globe2,
    LockKeyhole,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    UserCheck,
} from "lucide-react";

const sections = [
    {
        id: "booking-refunds",
        title: "Booking and Refunds",
        icon: FileText,
        content: (
            <>
                <p>
                    Alongside the air carrier’s charge for your travel, the cost of your booking includes a US$25 charge for our service. Full pricing is shown and must be confirmed prior to paying for your booking.
                </p>
                <p>
                    Alterations and cancellations incur a US$45 charge for our service. In addition to this, there may also be a charge imposed by the airline. For further information, please see our Refund and Cancellation Policy.
                </p>
            </>
        ),
    },
    {
        id: "information-collected",
        title: "Information Collected",
        icon: UserCheck,
        content: (
            <>
                <h3>From Users</h3>
                <p>
                    Users can submit personal information to us when they set up an account, contact us, pay for something, book, subscribe to email and/or promotional information, ask us a question, or provide feedback. They can also submit information when they complete a contact form and/or participate in a survey and/or register for a loyalty or reward.
                </p>
                <p>
                    The information we may collect relates to your name, email address, phone number, date of birth, identification (such as passport) information and/or home and postal address. Further information may include gender (where appropriate), travel requirements (including specific assistance), payment and financial details, country of origin and visa information. Alongside this, additional personal information may also be provided regarding your travel preferences and requirements.
                </p>
                <p>
                    We will only collect the information that is necessary in order to deliver the travel-related services that you seek.
                </p>

                <h3>Sensitive Information</h3>
                <p>
                    Sensitive information is collected from you only with your permission and/or when you actively choose to share it with us. Again, this will only happen where it is necessary for us to provide travel-related services. Such information may relate, for example, to health and/or medical information, physical disabilities and/or accessibility requirements and/or specific dietary requirements that are associated with religion and/or culture. Additional personal information is also kept under enhanced security arrangements.
                </p>

                <h3>Automatically Collected Information</h3>
                <p>
                    Whilst accessing our website, apps and/or online services, we may automatically gather your IP address, details of the type of equipment, operating system and web browser you are using along with your geographical location (assuming this facility has been enabled) and behavior such as web pages viewed, links clicked and length of time spent on our website. Further information is also gathered relating to the cookies, pixels, and/or analysis tools that are used.
                </p>
                <p>
                    Such information is analyzed so that we can optimize our services, customize them for you, avoid fraudulent activity, and ensure our services are secure. Cookies and other tools can generally be managed and/or disabled within your browser. No cookie pop-up appears on this website.
                </p>

                <h3>Third Party Sources</h3>
                <p>
                    We can also obtain information about you from a variety of third parties. For example, this may be information provided by air carriers and/or other travel-related service providers, marketing and/or analysis companies, financial institutions, banks and/or public sources such as social media. Further information can also be obtained from friends, family, agents and/or employers who query and/or book on your behalf.
                </p>
                <p>
                    If you suspect that your information has been shared or accessed without your knowledge or permission, please notify us immediately.
                </p>
            </>
        ),
    },
    {
        id: "use-information",
        title: "Use of Information",
        icon: FileText,
        content: (
            <p>
                Information is used by us to process and manage bookings, reservations, and payments, together with issuing travel documents. It is also utilized to customize and enhance our services. In addition, we use information to support you and provide you with updates, such as travel schedule modifications.
                <br /><br />
                Further to this, we analyze information to continue to develop our business. We also use it to avoid fraudulent behavior and to ensure our services remain secure. With your permission, we can also market our services to you. At any time, you can opt out of receiving marketing information.
            </p>
        ),
    },
    {
        id: "sharing-information",
        title: "Sharing of Information",
        icon: Globe2,
        content: (
            <>
                <p>
                    We do not sell personal information. We will, however, share it where necessary to enable us to provide you with requested services, comply with our legal duties, and/or to safeguard individuals and ensure security is maintained.
                </p>
                <h3>Service Delivery Partners</h3>
                <p>
                    We may share your information with organizations that support us in delivering our services. These third parties may include air carriers, financial institutions, and technology service providers. Each partner applies its own information handling policies.
                </p>
                <h3>Legal and Security Considerations</h3>
                <p>
                    We may share your information if we are requested to by government bodies and/or regulatory authorities, in an emergency situation and/or to ensure an individual’s life, health and/or safety is not compromised.
                </p>
                <h3>Suppliers</h3>
                <p>
                    We engage with selected third-party suppliers to provide our payment, technology hosting, cloud and storage, customer service, marketing and communications, analysis and anti-fraud services. Our agreements with these suppliers require them to maintain the confidentiality, security and compliance of your information in accordance with relevant U.S. data protection legislation.
                </p>
            </>
        ),
    },
    {
        id: "overseas-transfer",
        title: "Transfer of Information to Overseas Locations",
        icon: Globe2,
        content: (
            <>
                <p>
                    As we work with global partners to deliver travel services, it may be necessary to transfer personal information internationally. We apply legally required protections for such transfers. These include appropriate contractual provisions and security procedures.
                </p>
                <h3>European Union and Economic Area</h3>
                <p>
                    For those living in the European Union or Economic Area, we handle personal information in accordance with the General Data Protection Regulation (GDPR). You can:
                </p>
                <ul>
                    <li>Request confirmation of what personal information we hold relating to you and obtain a copy of this</li>
                    <li>Update incorrect or partial information.</li>
                    <li>Request erasure of your personal information (considering any legal requirements for retention)</li>
                    <li>Require restriction of processing of your personal information.</li>
                    <li>Object to processing of your information</li>
                    <li>Obtain your personal information in a transferable format.</li>
                    <li>Revoke your consent for us to process your information.</li>
                    <li>Raise a complaint with your local data protection body.</li>
                </ul>
                <p>
                    Where personal information is transferred from the EEA, we apply suitable protection mechanisms such as Standard Contractual Clauses and/or European Commission adequacy rulings.
                </p>
            </>
        ),
    },
    {
        id: "marketing",
        title: "Marketing",
        icon: Mail,
        content: (
            <p>
                Provided you have given us permission or, where permitted by law, by means of a ‘soft opt-in’ for existing customers, we may market to you by email, via travel-related offers and/or text messaging. You can at any time opt out of our marketing material by clicking on the relevant link within our emails, by amending your account details or by contacting us. We do not sell personal information.
            </p>
        ),
    },
    {
        id: "customer-rights",
        title: "Customer Rights and Options",
        icon: UserCheck,
        content: (
            <>
                <p>
                    In accordance with current data protection legislation, including the California Consumer Privacy Act (CCPA) as amended by the CPRA and other U.S. state privacy legislation (for example in Colorado, Virginia, Connecticut and Utah), you can:
                </p>
                <ul>
                    <li>Confirm what personal information we hold about you and obtain a copy of it.</li>
                    <li>Update incorrect or partial information.</li>
                    <li>Request erasure of your personal information (considering any legal requirements for retention)</li>
                    <li>Prevent the ‘sale’ or ‘sharing’ of your personal information (although we do not ‘sell’ your information, you can still make this request)</li>
                    <li>Restrict processing of your sensitive personal information.</li>
                    <li>Revoke your marketing consent at any time.</li>
                    <li>Designate an authorized representative to act on your behalf.</li>
                </ul>
                <p>
                    Contact us via email or call (given number) to exercise any of the above rights. We will respond within a reasonable timescale. Further information on your rights is available in our California Consumer Privacy Notice, if you reside in California.
                </p>
            </>
        ),
    },
    {
        id: "security",
        title: "Security",
        icon: LockKeyhole,
        content: (
            <p>
                We implement suitable security processes and procedures to ensure personal information is adequately protected. These include encryption, firewalls, surveillance, user access control and staff data protection awareness training. Regular security reviews are also undertaken.
                <br /><br />
                Although the internet is not wholly secure, we recognize the importance of securing personal information and endeavor to do so effectively.
            </p>
        ),
    },
    {
        id: "retention",
        title: "Duration of Information Retention",
        icon: FileText,
        content: (
            <p>
                Personal information is retained only if it is needed to manage your bookings. Typically, this will amount to the period of your booking plus a further three to five years. This then enables us to manage refunds and resolve any issues. It also helps us to comply with taxation and accounting legislation and to fulfil further legal responsibilities. Thereafter, in accordance with relevant legislation and good industry practice, personal information is securely erased or anonymized.
            </p>
        ),
    },
    {
        id: "travel-information",
        title: "Travel-Related Information",
        icon: Globe2,
        content: (
            <ul>
                <li>
                    <strong>Transparency:</strong> We endeavor to be transparent in relation to pricing, refund and booking information.
                </li>
                <li>
                    <strong>Payment:</strong> Payment card, security, and billing card information is not collected via our booking form. Payment for your booking is made after we have first confirmed and accepted the full quoted price. We may retain documentation for accounting, customer service, and legal purposes.
                </li>
                <li>
                    <strong>Travel-related service providers:</strong> Third-party travel-related service providers may also use your information in accordance with their own privacy policies.
                </li>
            </ul>
        ),
    },
    {
        id: "cookies",
        title: "Cookies and Tracking",
        icon: FileText,
        content: (
            <p>
                Cookies, pixels, and other tools are used to enable, optimize, and analyze our site, as well as to allow us to customize both our website and our marketing. Non-essential cookies for analysis and/or marketing are not automatically downloaded onto your computer/device. Again, cookies and other tools can typically be controlled and/or disabled within your browser. Please see our Cookies Policy for further information.
            </p>
        ),
    },
    {
        id: "children",
        title: "Children’s Privacy",
        icon: UserCheck,
        content: (
            <p>
                Our services are not directed at, nor supplied to, individuals who are under the age of majority for data processing in their country or state of residence. This age varies between 13 and 16. We do not intentionally collect personal information from children. Where legally required, we first obtain parental and/or legal guardian approval for the processing of a child’s information. If you believe that we have received information from a child, please contact us. We will then swiftly erase this information.
            </p>
        ),
    },
    {
        id: "amendments",
        title: "Amendments",
        icon: FileText,
        content: (
            <p>
                We update our privacy statement frequently. The changes will apply from the date of publication of the updated version on this page. We’ll notify you of major revisions both on our website and/or by email.
            </p>
        ),
    },
    {
        id: "contact",
        title: "Contact",
        icon: Mail,
        content: (
            <>
                <p>
                    Our team is available to discuss any queries, requests, and/or complaints that you may have in relation to our privacy practices.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#E5ECE9] bg-white p-4">
                        <MapPin className="mb-3 h-5 w-5 text-[#005049]" />
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Office Address</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">YOUR OFFICE ADDRESS</p>
                    </div>
                    <div className="rounded-2xl border border-[#E5ECE9] bg-white p-4">
                        <Mail className="mb-3 h-5 w-5 text-[#005049]" />
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</p>
                        <a href="mailto:YOUR_EMAIL_ADDRESS" className="mt-2 block break-all text-sm font-semibold text-[#005049] hover:underline">
                            YOUR_EMAIL_ADDRESS
                        </a>
                    </div>
                    <div className="rounded-2xl border border-[#E5ECE9] bg-white p-4">
                        <Phone className="mb-3 h-5 w-5 text-[#005049]" />
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Contact Number</p>
                        <a href="tel:YOUR_CONTACT_NUMBER" className="mt-2 block text-sm font-semibold text-[#005049] hover:underline">
                            YOUR_CONTACT_NUMBER
                        </a>
                    </div>
                </div>
            </>
        ),
    },
];

const overviewItems = [
    "Booking and Refunds",
    "Information Collected",
    "Use of Information",
    "Sharing of Information",
    "Transfer of Information to Overseas Locations",
    "Marketing",
    "Customer Rights and Options",
    "Security",
    "Duration of Information Retention",
    "Travel-Related Information",
    "Cookies and Tracking",
    "Children’s Privacy",
    "Amendments",
    "Contact",
];

export default function PrivacyPolicyPage() {
    const [expanded, setExpanded] = useState<string[]>(
        sections.map((section) => section.id)
    );
    const [activeSection, setActiveSection] = useState("booking-refunds");

    const allExpanded = expanded.length === sections.length;

    const toggleSection = (id: string) => {
        setExpanded((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    };

    const toggleAll = () => {
        setExpanded(allExpanded ? [] : sections.map((section) => section.id));
    };

    const navigateToSection = (id: string) => {
        setActiveSection(id);
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <main className="min-h-screen bg-[#F6F8F7] text-slate-800">
            {/* Hero */}
            <section className="relative isolate overflow-hidden bg-[#005049]">
                <div className="pointer-events-none absolute -right-24 -top-36 h-[420px] w-[420px] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-8 -top-20 h-[290px] w-[290px] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -bottom-40 left-[35%] h-[360px] w-[360px] rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
                    <div className="mb-8 flex items-center gap-2 text-sm text-white/65">
                        <Link href="/" className="transition hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-white">Privacy Policy</span>
                    </div>

                    <div className="max-w-3xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5E9E3]">
                            <ShieldCheck className="h-4 w-4" />
                            Your Privacy Matters
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Privacy Policy 
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                            Learn how ( webstie anme) collects, uses, protects and manages your personal and travel information when you use our services.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/75">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                                <LockKeyhole className="h-4 w-4" />
                                Privacy & Data Protection
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                                <Globe2 className="h-4 w-4" />
                                Travel Information
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
                <div className="grid gap-6 rounded-3xl border border-[#E3EBE7] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_280px] lg:items-center">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005049]">
                            About this policy
                        </p>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Your information, handled responsibly.
                        </h2>
                        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                            We collect information relating to you and your travel, such as name, email address, phone number, and date of birth. We do not collect payment card or security details. Provide just the information needed in relation to your query and/or booking.
                        </p>
                    </div>
                    <div className="rounded-2xl bg-[#EAF3F0] p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#005049] text-white">
                            <ShieldCheck className="h-5 w-5" />
                        </div>
                        <p className="mt-4 text-sm font-bold text-[#005049]">
                            Your privacy is important
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            We only collect information needed to provide and manage your travel-related services.
                        </p>
                    </div>
                </div>
            </section>

           
            {/* Policy content */}
            <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
                <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
                    {/* Sidebar */}
                    <aside className="lg:sticky lg:top-8">
                        <div className="rounded-2xl border border-[#E3EBE7] bg-white p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#005049]">
                                Policy contents
                            </p>
                            <nav className="mt-4 space-y-1">
                                {sections.map((section, index) => {
                                    const Icon = section.icon;
                                    const isActive = activeSection === section.id;

                                    return (
                                        <button
                                            key={section.id}
                                            type="button"
                                            onClick={() => navigateToSection(section.id)}
                                            className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                                                isActive
                                                    ? "bg-[#EAF3F0] font-semibold text-[#005049]"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-[#005049]"
                                            }`}
                                        >
                                            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                                            <span className="min-w-0 leading-5">
                                                <span className="mr-2 text-xs opacity-60">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                {section.title}
                                            </span>
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Main content */}
                    <div className="min-w-0">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005049]">
                                    Privacy statement
                                </p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                                    How we handle your information
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={toggleAll}
                                className="inline-flex items-center gap-2 rounded-xl border border-[#D8E5E0] bg-white px-4 py-2.5 text-xs font-semibold text-[#005049] transition hover:bg-[#EAF3F0]"
                            >
                                {allExpanded ? "Collapse all" : "Expand all"}
                                <ArrowDown className={`h-4 w-4 transition-transform ${allExpanded ? "rotate-180" : ""}`} />
                            </button>
                        </div>

                        <div className="mb-6 rounded-2xl border border-[#E3EBE7] bg-white p-6 sm:p-7">
                            <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                As part of contacting us and/or booking with us, you will provide personal and travel information. We then use this to respond to your query and to process and manage your booking. This statement gives simple guidance on the type of information we collect, the reasons for this collection, how it is kept safe and your options. Throughout this document, ‘we’, ‘our’ and ‘us’ refer to ( webstie anme). ‘you’, ‘your’ and ‘traveler’ refer to our customers and website users.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {sections.map((section, index) => {
                                const Icon = section.icon;
                                const isOpen = expanded.includes(section.id);

                                return (
                                    <article
                                        key={section.id}
                                        id={section.id}
                                        className="scroll-mt-8 overflow-hidden rounded-2xl border border-[#E3EBE7] bg-white shadow-sm"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleSection(section.id)}
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center gap-4 px-5 py-5 text-left transition hover:bg-[#FAFCFB] sm:px-6"
                                        >
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F0] text-[#005049]">
                                                <Icon className="h-5 w-5" />
                                            </span>

                                            <span className="min-w-0 flex-1">
                                                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#7B9890]">
                                                    Section {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <span className="mt-1 block text-base font-bold leading-6 text-slate-900 sm:text-lg">
                                                    {section.title}
                                                </span>
                                            </span>

                                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E3EBE7] text-[#005049] transition ${isOpen ? "rotate-180 bg-[#EAF3F0]" : "bg-white"}`}>
                                                <ChevronDown className="h-4 w-4" />
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="border-t border-[#EDF1EF] px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                                                <div className="policy-content">
                                                    {section.content}
                                                </div>
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>

                        {/* Closing note */}
                        <div className="mt-8 rounded-2xl bg-[#005049] p-6 text-white sm:p-8">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <ShieldCheck className="h-6 w-6 text-[#B8D7CE]" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold">
                                        Questions about your privacy?
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-white/75">
                                        Our team is available to discuss any queries, requests, and/or complaints that you may have in relation to our privacy practices.
                                    </p>
                                </div>
                                <Link
                                    href="/contact"
                                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#005049] transition hover:bg-[#EAF3F0]"
                                >
                                    Contact Us
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .policy-content {
                    color: #52615c;
                    font-size: 14px;
                    line-height: 1.9;
                }

                .policy-content p + p {
                    margin-top: 16px;
                }

                .policy-content h3 {
                    color: #005049;
                    font-size: 15px;
                    font-weight: 700;
                    margin-top: 25px;
                    margin-bottom: 10px;
                }

                .policy-content h3:first-child {
                    margin-top: 0;
                }

                .policy-content ul {
                    list-style: disc;
                    padding-left: 22px;
                    margin-top: 12px;
                    margin-bottom: 12px;
                }

                .policy-content li {
                    padding-left: 5px;
                    margin-bottom: 9px;
                }

                .policy-content li::marker {
                    color: #005049;
                }

                .policy-content strong {
                    color: #263b35;
                    font-weight: 700;
                }

                @media (min-width: 640px) {
                    .policy-content {
                        font-size: 15px;
                    }
                }
            `}</style>
        </main>
    );
}
