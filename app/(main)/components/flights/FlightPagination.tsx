
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
    page: number;
    hasNext: boolean;
    hasPrevious: boolean;
    loading: boolean;
    onNext: () => void;
    onPrevious: () => void;
}

export default function FlightPagination({
    page,
    hasNext,
    hasPrevious,
    loading,
    onNext,
    onPrevious,
}: Props) {
    return (
        <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
            <button
                type="button"
                disabled={!hasPrevious || loading}
                onClick={onPrevious}
                className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronLeft size={15} />
                Previous
            </button>

            <span className="text-xs font-semibold text-slate-600">
                Page {page}
            </span>

            <button
                type="button"
                disabled={!hasNext || loading}
                onClick={onNext}
                className="flex h-9 items-center gap-1 rounded-lg bg-[#0878ff] px-3 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
                <ChevronRight size={15} />
            </button>
        </div>
    );
}
