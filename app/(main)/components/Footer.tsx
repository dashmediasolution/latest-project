
import Link from "next/link";
import {
    Phone,
    Mail,
    MapPin,
} from "lucide-react";

const policies = [
    { name: "Advertiser Disclosure", href: "/advertiser-disclosure" },
    { name: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
    { name: "Fare Disclosure Policy", href: "/fare-disclosure-policy" },
    { name: "California Consumer Privacy Notice", href: "/california-privacy-notice" },
    { name: "Cookies Policy", href: "/cookies-policy" },
];

const companyLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact-us" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms-and-conditions" },
    { name: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
    return (
        <footer
            className="relative isolate w-full overflow-hidden bg-[#071d3b] text-white"
            style={{
                backgroundImage: `
                    
                    url('/images/footer.webp')
                `,
                backgroundSize: "cover",
                backgroundPosition: "center 45%",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">

                {/* Pricing Information */}
                <div className="mb-10 rounded-2xl border border-white/20 bg-[#102c50]/75 p-5 shadow-lg backdrop-blur-sm sm:p-6">
                    <h3 className="mb-2 text-base font-bold text-white sm:text-lg">
                        How our pricing works
                    </h3>

                    <p className="max-w-[950px] text-sm leading-6 text-blue-100">
                        Example.com is an independent travel agency operated by
                        Example.com. The total you pay includes the airline fare,
                        taxes, and our service fee of{" "}
                        <strong className="text-white">$25 per ticket.</strong>{" "}
                        Your agent will tell you the full total before you pay.
                        No payment is taken until you approve the total. Fares are
                        not guaranteed until your ticket is issued. We accept
                        payment in USD.
                    </p>
                </div>

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-9 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Brand */}
                    <div>
                        <Link
                            href="/"
                            className="mb-5 inline-flex max-w-full items-center rounded-xl bg-white px-3 py-2.5 sm:px-4"
                        >
                            <span className="text-2xl font-black italic tracking-tight text-[#398fcf]">
                                Example.com
                            </span>

                             
                        </Link>

                        <p className="max-w-[320px] text-sm leading-[26px] text-blue-100">
                            Example.com is operated by Example.com, a
                            Minnesota limited liability company. We are an
                            independent travel agency, not an airline.
                        </p>
                    </div>

                    {/* Policies */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#8fc9ff]">
                            Policies
                        </h4>

                        <ul className="space-y-3">
                            {policies.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-sm leading-6 text-blue-100 transition-colors duration-200 hover:text-white hover:underline"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#8fc9ff]">
                            Company
                        </h4>

                        <ul className="space-y-3">
                            {companyLinks.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-sm leading-6 text-blue-100 transition-colors duration-200 hover:text-white hover:underline"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#8fc9ff]">
                            Contact Us
                        </h4>

                        <div className="space-y-5">

                            <a
                                href="tel:+11112223333"
                                className="group flex items-center gap-3"
                            >
                                <Phone className="h-4 w-4 shrink-0 text-[#8fc9ff] transition-colors group-hover:text-white" />

                                <span className="text-lg font-bold text-white">
                                    +1-111-222-3333
                                </span>
                            </a>

                            <a
                                href="mailto:support@Example.com.com"
                                className="group flex items-start gap-3 text-sm text-blue-100 transition-colors hover:text-white"
                            >
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8fc9ff]" />

                                <span className="break-all">
                                    support@Example.com.com
                                </span>
                            </a>

                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8fc9ff]" />

                                <p className="text-sm leading-[23px] text-blue-100">
                                    <strong className="text-white">
                                        Example.com:
                                    </strong>
                                    <br />
                                    Address.....
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Legal Disclaimer */}
            <div className="relative z-10 border-t border-white/15 bg-[#031329]/40">
                <div className="mx-auto max-w-[1440px] space-y-2 px-5 py-6 sm:px-8 lg:px-12">

                    <p className="text-xs leading-[21px] text-blue-100/90">
                        <strong className="text-white">Disclaimer:</strong>{" "}
                        Example.com is an independent travel agency operated by
                        Example.com. We are not an airline and are not affiliated
                        with any airline. Calls are answered by our own travel
                        agents, not airline staff. Fares and availability can change
                        until your ticket is issued.
                    </p>

                    <p className="text-xs leading-[21px] text-blue-100/90">
                        Advertising services are managed by Yatop Media Limited,
                        our appointed digital marketing agency. All bookings,
                        payments and customer relationships belong solely to
                        example.com.
                    </p>

                    <p className="pt-1 text-xs text-blue-100/90">
                        © 2026 Example. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
