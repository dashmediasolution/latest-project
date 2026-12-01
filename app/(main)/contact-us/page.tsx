
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    ChevronDown,
    Clock3,
    Headphones,
    Mail,
    MessageCircle,
    Phone,
    Plane,
    Send,
    ShieldCheck,
} from "lucide-react";

const contactMethods = [
    {
        icon: Phone,
        title: "Call Us",
        value: "+1-888-462-2202",
        description: "Speak with our travel team",
        href: "tel:+18884622202",
        action: "Call now",
    },
    {
        icon: Mail,
        title: "Email Us",
        value: "support@example.com",
        description: "Send us your travel questions",
        href: "mailto:support@example.com",
        action: "Send email",
    },
    {
        icon: Headphones,
        title: "Live Support",
        value: "We're Here to Help",
        description: "Get assistance with your journey",
        href: "mailto:support@example.com",
        action: "Get support",
    },
];

const faqs = [
    {
        question: "How do I book a flight?",
        answer:
            "Search for flights using your departure city, destination, travel dates, and passenger details. Choose a suitable option and follow the booking steps. You can also contact our team if you need assistance.",
    },
    {
        question: "Can I cancel or change my booking?",
        answer:
            "Cancellation and modification options depend on the airline's fare rules and ticket conditions. Contact our support team with your booking reference so we can help you understand the available options.",
    },
    {
        question: "What payment methods are accepted?",
        answer:
            "Available payment methods may vary depending on your booking and location. Our team will share the applicable payment options and final amount before proceeding with your booking.",
    },
    {
        question: "Is my booking secure?",
        answer:
            "We aim to provide a secure booking experience and clear communication throughout the process. Always review your itinerary, passenger information, and fare details before confirming.",
    },
    {
        question: "When will I receive my booking confirmation?",
        answer:
            "Once your booking details have been reviewed and the required steps are completed, our team will share the relevant confirmation. A booking request alone does not mean an airline ticket has been issued.",
    },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const subject = encodeURIComponent(
            formData.subject || "Website Contact Request"
        );

        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );

        window.location.href = `mailto:support@example.com?subject=${subject}&body=${body}`;
    };

    return (
        <main className="min-h-screen overflow-hidden bg-white">

            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-primary/5">
                <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-primary/10" />
                <div className="absolute -right-4 -top-8 h-48 w-48 rounded-full border border-primary/10" />
                <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                <div className="relative mx-auto flex min-h-[220px] max-w-[1200px] items-center px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1.5 text-xs font-bold text-primary">
                            <MessageCircle size={14} />
                            GET IN TOUCH
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                            Contact
                            <span className="text-primary"> Us</span>
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                            We'd love to hear from you! Get in touch with us
                            for any travel-related questions or support.
                        </p>

                        <div className="mt-5 h-1 w-14 rounded-full bg-primary" />
                    </div>

                    <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 lg:flex">
                        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-primary/10 bg-white/60">
                            <div className="absolute inset-3 rounded-full border border-dashed border-primary/20" />
                            <Plane
                                size={68}
                                strokeWidth={1.2}
                                className="-rotate-12 text-primary"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact methods */}
            <section className="mx-auto max-w-[1200px] px-4 pt-7 sm:px-6 lg:px-8">
                <div className="grid gap-3 sm:grid-cols-3">
                    {contactMethods.map((method) => {
                        const Icon = method.icon;

                        return (
                            <a
                                key={method.title}
                                href={method.href}
                                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-gradient-to-br from-primary/5 to-white p-4 transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 sm:p-5"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                                    <Icon size={22} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-semibold text-slate-500">
                                        {method.title}
                                    </p>

                                    <p className="mt-1 break-words text-sm font-extrabold text-slate-900">
                                        {method.value}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {method.description}
                                    </p>
                                </div>

                                <ArrowUpRight
                                    size={17}
                                    className="ml-auto shrink-0 text-slate-300 transition group-hover:text-primary"
                                />
                            </a>
                        );
                    })}
                </div>
            </section>

            {/* Contact form */}
            <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">

                    {/* Left information panel */}
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6 text-white sm:p-8">
                        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
                        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />
                        <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-white/10" />

                        <div className="relative z-10">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white">
                                <MessageCircle size={14} />
                                WE'RE LISTENING
                            </span>

                            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
                                Let's Plan
                                <br />
                                Your Next Trip
                            </h2>

                            <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
                                Have a question, need help finding a flight,
                                or want assistance with your travel plans?
                                Our team is ready to help.
                            </p>
                        </div>

                        <div className="relative z-10 mt-12">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                    <Headphones size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold">
                                        Need personal assistance?
                                    </p>
                                    <p className="mt-1 text-xs text-white/70">
                                        Talk to our support team
                                    </p>
                                </div>
                            </div>

                            <a
                                href="tel:+18884622202"
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-primary transition hover:bg-white/90"
                            >
                                <Phone size={17} />
                                Call +1-888-462-2202
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                        <div className="mb-6">
                            <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                                DROP US A MESSAGE
                            </span>

                            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                                Send Us a Message
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Fill out the form below and our travel experts
                                will get back to you shortly.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-bold text-slate-700"
                                    >
                                        Your Name <span className="text-primary">*</span>
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        minLength={2}
                                        autoComplete="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                name: e.target.value,
                                            })
                                        }
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-bold text-slate-700"
                                    >
                                        Email Address <span className="text-primary">*</span>
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                email: e.target.value,
                                            })
                                        }
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Subject <span className="text-primary">*</span>
                                </label>

                                <div className="relative">
                                    <select
                                        id="subject"
                                        required
                                        value={formData.subject}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                subject: e.target.value,
                                            })
                                        }
                                        className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10"
                                    >
                                        <option value="" disabled>
                                            Select a subject
                                        </option>
                                        <option value="Flight Booking">
                                            Flight Booking
                                        </option>
                                        <option value="Booking Cancellation">
                                            Booking Cancellation
                                        </option>
                                        <option value="Flight Change">
                                            Flight Change
                                        </option>
                                        <option value="Payment Related">
                                            Payment Related
                                        </option>
                                        <option value="Refund Request">
                                            Refund Request
                                        </option>
                                        <option value="General Inquiry">
                                            General Inquiry
                                        </option>
                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>

                                    <ChevronDown
                                        size={17}
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Your Message <span className="text-primary">*</span>
                                </label>

                                <textarea
                                    id="message"
                                    required
                                    minLength={10}
                                    rows={5}
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            message: e.target.value,
                                        })
                                    }
                                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10"
                                />
                            </div>

                            <button
                                type="submit"
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
                            >
                                <Send size={16} />
                                Send Message
                                <ArrowRight size={16} />
                            </button>

                            <p className="text-xs leading-5 text-slate-400">
                                By contacting us, you agree to our{" "}
                                <Link
                                    href="/terms-and-conditions"
                                    className="font-semibold text-primary hover:underline"
                                >
                                    Terms & Conditions
                                </Link>{" "}
                                and{" "}
                                <Link
                                    href="/privacy-policy"
                                    className="font-semibold text-primary hover:underline"
                                >
                                    Privacy Policy
                                </Link>.
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* Support information */}
            <section className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-6 lg:px-8">
                <div className="grid gap-4 rounded-2xl border border-primary/10 bg-gradient-to-r from-primary/5 via-white to-primary/5 p-5 sm:grid-cols-2 sm:p-7">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Clock3 size={23} />
                        </div>

                        <div>
                            <h3 className="text-base font-extrabold text-slate-900">
                                Support Availability
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                24/7 travel assistance
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <ShieldCheck size={23} />
                        </div>

                        <div>
                            <h3 className="text-base font-extrabold text-slate-900">
                                Here to Help
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Assistance throughout your travel planning
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="mx-auto max-w-[1200px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
                <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">

                    <div>
                        <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                            FREQUENTLY ASKED QUESTIONS
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                            Got Questions?
                        </h2>

                        <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
                            Find answers to common questions about booking,
                            payments, cancellations, and more.
                        </p>

                    
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-xl border transition ${
                                    openFaq === index
                                        ? "border-primary/25 bg-primary/5"
                                        : "border-slate-200 bg-white"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenFaq(
                                            openFaq === index ? null : index
                                        )
                                    }
                                    aria-expanded={openFaq === index}
                                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                                >
                                    <span className="text-sm font-bold text-slate-800">
                                        {faq.question}
                                    </span>

                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        {openFaq === index ? (
                                            <span className="text-lg leading-none">−</span>
                                        ) : (
                                            <span className="text-lg leading-none">+</span>
                                        )}
                                    </span>
                                </button>

                                {openFaq === index && (
                                    <div className="border-t border-primary/10 px-4 pb-4 pt-3 sm:px-5">
                                        <p className="text-sm leading-7 text-slate-600">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-2xl bg-primary px-5 py-7 text-white sm:px-8">
                    <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10" />
                    <div className="absolute -right-4 -top-10 h-36 w-36 rounded-full border border-white/10" />

                    <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:flex">
                                <Plane size={25} />
                            </div>

                            <div>
                                <h2 className="text-xl font-extrabold sm:text-2xl">
                                    Need More Help?
                                </h2>

                                <p className="mt-1 text-sm text-white/80">
                                    Our travel experts are here to assist you with any queries.
                                </p>
                            </div>
                        </div>

                        <a
                            href="mailto:support@example.com"
                            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-primary transition hover:bg-white/90"
                        >
                            <MessageCircle size={17} />
                            Contact an Agent
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
