

"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Plane,
    Plus,
    Minus,
    ArrowRight,
} from "lucide-react";

const faqs = [
    {
        question: "How does booking work?",
        answer:
            "Search for your preferred flight or contact our travel agents for assistance. Your agent will confirm the itinerary and provide the complete price. Once you approve the total and complete payment, we proceed with ticket issuance.",
    },
    {
        question: "What does the price include?",
        answer:
            "The total price includes the airline fare, applicable taxes, and our service fee of $25 per ticket. Your agent will disclose the complete amount before you make any payment.",
    },
    {
        question: "What is your cancellation and change policy?",
        answer:
            "Cancellation and change policies depend on the airline's fare rules and ticket conditions. Additional airline penalties or service charges may apply. Please review our Cancellation & Refund Policy or contact an agent for assistance.",
    },
    {
        question: "How and when do I get my ticket?",
        answer:
            "Your e-ticket is provided after your booking has been successfully processed and the airline has issued your ticket. Our travel agents will share the ticket details with you.",
    },
    {
        question: "Which currency do you charge in?",
        answer:
            "All payments are accepted in US Dollars (USD). Your travel agent will confirm the complete booking amount before payment.",
    },
    {
        question: "Are you affiliated with airline?",
        answer:
            "No. Example.com is an independent travel agency operated by Tripsavvr LLC. We are not an airline and are not affiliated with any airline.",
    },
];

export default function BeforeYouBook() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="w-full bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.25fr_0.72fr] lg:gap-6">

                {/* Left Content */}
                <div className="flex flex-col items-start">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1677ff]">
                        <Plane size={15} />
                        FAQ
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                        Before You Book
                    </h2>

                    <p className="mt-3 max-w-[400px] text-base leading-[24px] text-[#526078] sm:text-lg">
                        Find answers to common questions about booking,
                        payments and more.
                    </p>

                    <Link
                        href="/contact-us"
                        className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#1677ff] px-4 py-2.5 text-sm font-semibold text-[#1677ff] transition-all duration-300 hover:bg-[#1677ff] hover:text-white"
                    >
                        Contact an agent
                        <ArrowRight size={17} />
                    </Link>
                </div>

                {/* FAQ Accordion */}
                <div className="w-full rounded-[24px] border border-gray-200 bg-white px-5 py-5 shadow-[0_1px_6px_rgba(0,0,0,0.10)] sm:px-6 sm:py-6">
                    <div className="divide-y divide-gray-300">
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div key={faq.question} className="w-full">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveIndex(
                                                isOpen ? null : index
                                            )
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 py-3 text-left"
                                    >
                                        <span className="text-sm font-medium text-[#171717] sm:text-[15px]">
                                            {faq.question}
                                        </span>

                                        <span className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#e5efff] text-[#1677ff] transition-colors">
                                            {isOpen ? (
                                                <Minus size={16} />
                                            ) : (
                                                <Plus size={17} />
                                            )}
                                        </span>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            isOpen
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="pb-4 pr-5 text-sm leading-6 text-[#64748b]">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right CTA Card */}
                <div
                    className="relative flex   flex-col overflow-hidden rounded-[24px] bg-[#0c3976] bg-cover bg-center p-6 sm:min-h-[340px] lg:min-h-[312px]"
                    style={{
                        backgroundImage: `
                            linear-gradient(
                                180deg,
                                rgba(8, 42, 91, 0.45) 0%,
                                rgba(8, 42, 91, 0.18) 48%,
                                rgba(8, 42, 91, 0.55) 100%
                            ),
                            url('/images/footer-bg.png')
                        `,
                    }}
                >
                    <div className="relative z-10">
                        <h3 className="  text-3xl font-bold leading-[34px] tracking-tight text-white">
                            Ready when you are.
                        </h3>

                        <p className="mt-2   text-sm leading-[19px] text-white/95">
                            Start a search now, or
                            contact us for a quote.
                        </p>

                        <div className="mt-6 flex flex-col items-start gap-4">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#17365f] transition-all hover:bg-blue-50"
                            >
                                Search Flights
                                <ArrowRight size={15} />
                            </Link>

                            <Link
                                href="/contact-us"
                                className="inline-flex items-center rounded-full border border-white/80 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-white hover:text-[#17365f]"
                            >
                                Contact an Agent
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
