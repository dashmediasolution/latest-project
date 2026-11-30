
import { Plane, ShieldCheck, ArrowUpRight } from "lucide-react";
import FlightSearchBar from "./FlightSearchBar";
export default function HeroSection() {
    return (
        <section className="w-full px-4 pt-4 sm:px-6 lg:px-8 relative ">
            <div
                className="relative mx-auto max-w-[1440px] min-h-[390px]   rounded-[22px] bg-cover bg-center bg-no-repeat sm:min-h-[440px] lg:min-h-[600px]"
                style={{
                    backgroundImage: "url('/images/hero-image.webp')",
                }}
            >

                {/* Hero Content */}
                <div className="relative w-full z-10 flex min-h-[390px] flex-col justify-center px-6 py-12 sm:min-h-[440px] sm:px-10 lg:min-h-[480px] lg:px-12">

                    {/* Badge */}
                    <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-medium text-blue-600 shadow-sm">
                        <Plane size={13} />
                        Smart Flight Booking Assistance
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-[600px] text-[38px] font-medium leading-[1.12] tracking-tight text-black sm:text-5xl lg:text-[58px]">
                        Your Journey,
                        <span className="block text-[#0875f9]">
                            Made Easier.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-4 max-w-[360px] text-sm leading-relaxed text-slate-700 sm:text-base">
                        Find the best fares, compare options,
                        and book with confidence.
                    </p>
                    <div className="relative top-20 z-10 w-full ">
                        <FlightSearchBar />
                    </div>
                   

                </div>
            </div>
        </section>
    );
}
