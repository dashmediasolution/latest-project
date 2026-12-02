import { Plane } from "lucide-react";
import FlightSearch from "./ignav/FlightSearchBar";

export default function HeroSection() {
    return (
        <section className="relative w-full px-4 pt-3   sm:px-6 lg:px-8 md:mb-1 lg:mb-20  ">
            <div
                className="relative mx-auto min-h-[240px] max-w-[1440px] rounded-[22px] bg-cover bg-center bg-no-repeat sm:min-h-[270px] lg:min-h-[300px]"
                style={{
                    backgroundImage: "url('/images/heroImage001.jpg')",
                }}
            >
                <div className="relative z-10  md:gap-10 md:top-20 flex min-h-[240px] flex-col px-5 py-6 sm:min-h-[270px] sm:px-8 sm:py-8 lg:min-h-[300px] lg:px-12">
                    <div className="w-full h-full md:bottom-10 relative">

                        <div className="mb-3 inline-flex  w-fit items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-medium text-primary shadow-sm">
                            <Plane size={13} />
                            Smart Flight Booking Assistance 
                        </div>

                        <h1 className="max-w-[600px] font-serif text-[30px] font-medium leading-[1.1]   text-black sm:text-4xl lg:text-6xl">
                            Where would you,
                            <span className="block text-primary">
                                like to Fly.
                            </span>
                        </h1>
 
                        {/* <p className="mt-2 max-w-[360px] text-xs leading-relaxed text-white sm:text-sm">
                        Find the best fares, compare options,
                        and book with confidence.
                    </p> */}
                    </div>

                    <div className="relative z-10 mt-auto top-28  md:top-10 lg:top-30">
                        <FlightSearch />
                    </div>
                </div>
            </div>
        </section>
    );
}