
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-[#FAFAFA] shadow-xs">
            <nav className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

                {/* Logo */}
                <Link
                    href="/"
                    className="text-[23px] font-bold tracking-tight text-primary"
                >
                    Example.com
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 md:flex">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`relative py-2 text-[15px] font-semibold transition-colors ${
                                    isActive
                                        ? "text-primary"
                                        : "text-slate-600 hover:text-primary"
                                }`}
                            >
                                {link.name}

                                {isActive && (
                                    <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-primary" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Contact Button */}
                <a
                    href="tel:+18884829922"
                    className="hidden items-center gap-2 rounded-full bg-primary/90 px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-primary hover:shadow-md sm:inline-flex"
                >
                    <PhoneCall
                        size={19}
                        fill="white"
                        className="shrink-0"
                    />
                    +1-888-482-9922
                </a>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 sm:hidden"
                >
                    {mobileMenuOpen ? (
                        <X size={23} />
                    ) : (
                        <Menu size={23} />
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg sm:hidden">
                    <div className="flex flex-col gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                        isActive
                                            ? "bg-blue-50 text-primary"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    <a
                        href="tel:+18884829922"
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white"
                    >
                        <PhoneCall size={18} />
                        +1-888-777-2222
                    </a>
                </div>
            )}
        </header>
    );
}
