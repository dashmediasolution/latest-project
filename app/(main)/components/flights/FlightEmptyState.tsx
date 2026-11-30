
import { Plane, SearchX } from "lucide-react";

export function FlightEmptyState({
    filtered = false,
}: {
    filtered?: boolean;
}) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                {filtered ? (
                    <SearchX size={25} />
                ) : (
                    <Plane size={25} />
                )}
            </div>

            <h3 className="text-base font-bold text-slate-800">
                {filtered
                    ? "No matching flights"
                    : "No flights available"}
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
                {filtered
                    ? "Try changing your filters to see more flight options."
                    : "We couldn't find flights for this route and date. Try another date or destination."}
            </p>
        </div>
    );
}

export function FlightErrorState({
    message,
    onRetry,
}: {
    message: string;
    onRetry: () => void;
}) {
    return (
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
            <h3 className="font-bold text-slate-800">
                Unable to load flights
            </h3>

            <p className="mt-2 text-xs text-slate-500">
                {message}
            </p>

            <button
                type="button"
                onClick={onRetry}
                className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
                Try Again
            </button>
        </div>
    );
}
