import { Suspense } from "react";
import FlightDetailsContent from "./FlightDetailsContent";

export default function FlightDetailsPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
                    <div className="mx-auto max-w-[1200px] animate-pulse">
                        <div className="h-4 w-28 rounded bg-slate-200" />

                        <div className="mt-5 h-9 w-72 rounded bg-slate-200" />

                        <div className="mt-2 h-4 w-56 rounded bg-slate-200" />

                        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
                            <div className="space-y-5">
                                <div className="h-64 rounded-2xl bg-white" />
                                <div className="h-64 rounded-2xl bg-white" />
                                <div className="h-40 rounded-2xl bg-white" />
                            </div>

                            <div className="h-[480px] rounded-2xl bg-white" />
                        </div>
                    </div>
                </main>
            }
        >
            <FlightDetailsContent />
        </Suspense>
    );
}
