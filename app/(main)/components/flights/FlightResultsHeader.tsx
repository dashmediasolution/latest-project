
import { ArrowLeft, Plane } from "lucide-react";
import Link from "next/link";

export default function FlightResultsHeader() {
    return (
        <section className="bg-[#0648df] px-4 pb-14 pt-5 text-white sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1440px]">
                <Link
                    href="/"
                    className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-medium text-blue-700 hover:bg-blue-50"
                >
                    <ArrowLeft size={12} />
                    Back to Home
                </Link>

                <div className="flex items-center gap-3">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                            Flight Search Results
                        </h1>

                        <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                            Find the best fares for your next trip.
                        </p>
                    </div>

                    <Plane className="ml-auto hidden h-10 w-10 rotate-45 text-white/30 sm:block" />
                </div>
            </div>
        </section>
    );
}
