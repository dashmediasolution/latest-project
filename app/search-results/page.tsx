
import { Suspense } from "react";
import FlightResultsPage from "../(main)/components/flights/FlightResultsPage";

export default function SearchResultsPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#f8fafc]">
                    <div className="h-36 animate-pulse bg-blue-700" />
                    <div className="mx-auto mt-8 max-w-6xl px-4">
                        <div className="h-28 animate-pulse rounded-2xl bg-white" />
                        <div className="mt-5 h-72 animate-pulse rounded-2xl bg-white" />
                    </div>
                </div>
            }
        >
            <FlightResultsPage />
        </Suspense>
    );
}
