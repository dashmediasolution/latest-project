
export default function FlightSkeleton() {
    return (
        <div className="animate-pulse space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
                <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3 sm:w-[115px]">
                            <div className="h-10 w-10 rounded-lg bg-slate-200" />
                            <div className="space-y-2">
                                <div className="h-3 w-16 rounded bg-slate-200" />
                                <div className="h-2 w-12 rounded bg-slate-100" />
                            </div>
                        </div>

                        <div className="grid flex-1 grid-cols-3 gap-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="h-3 w-16 rounded bg-slate-200" />
                                    <div className="h-4 w-20 rounded bg-slate-200" />
                                    <div className="h-2 w-14 rounded bg-slate-100" />
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:w-[170px] sm:flex-col">
                            <div className="h-6 w-24 rounded bg-slate-200" />
                            <div className="h-10 w-28 rounded-lg bg-slate-200" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
