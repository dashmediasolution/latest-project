
"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Loader2, Search, Check } from "lucide-react";

export interface Airport {
    id: string;
    name: string;
    iata_code: string;
    type: string;
    city_name?: string;
    country_name?: string;
}

interface Props {
    label: string;
    value: Airport | null;
    onChange: (airport: Airport | null) => void;
    placeholder?: string;
}

export default function AirportAutocomplete({
    label,
    value,
    onChange,
    placeholder = "Search city or airport",
}: Props) {
    const [query, setQuery] = useState(
        value
            ? `${value.city_name || value.name} (${value.iata_code})`
            : ""
    );

    const [results, setResults] = useState<Airport[]>([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (value) {
            setQuery(
                `${value.city_name || value.name} (${value.iata_code})`
            );
        } else {
            setQuery("");
        }
    }, [value]);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    useEffect(() => {
        const searchQuery = query.trim();

        if (searchQuery.length < 2 || !open) {
            setResults([]);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `/api/flights/suggestions?query=${encodeURIComponent(searchQuery)}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Airport search failed");
                }

                const data = await response.json();

                setResults(data.airports || []);
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    setResults([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query, open]);

    const handleSelect = (airport: Airport) => {
        onChange(airport);
        setQuery(
            `${airport.city_name || airport.name} (${airport.iata_code})`
        );
        setOpen(false);
        setResults([]);
    };

    const handleInputChange = (nextValue: string) => {
        setQuery(nextValue);
        onChange(null);
        setOpen(true);
    };

    return (
<div ref={wrapperRef} className="relative z-[300] w-full">
                <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0878ff]" />

                <input
                    type="text"
                    value={query}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => setOpen(true)}
                    placeholder={placeholder}
                    autoComplete="off"
                    aria-label={label}
                    role="combobox"
                    aria-expanded={open}
                    aria-autocomplete="list"
                    className="h-[54px] w-full min-w-0 rounded-xl border border-slate-200 bg-white pl-9 pr-10 text-sm font-medium text-slate-800 outline-none transition-all duration-200 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />

                {loading ? (
                    <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[#0878ff]" />
                ) : (
                    <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                )}
            </div>

            {open && (
              <div className="absolute left-0 top-full z-[300] mt-2 max-h-[280px] w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-[0_12px_35px_rgba(15,23,42,0.16)]">
    {loading && (
        <div className="flex items-center gap-2 px-3 py-4 text-sm text-slate-500">
            <Loader2 size={16} className="animate-spin" />
            Searching airports...
        </div>
    )}

    {!loading && query.trim().length >= 2 && results.length === 0 && (
        <div className="px-3 py-4 text-sm text-slate-500">
            No airports found.
        </div>
    )}

    {!loading &&
        results.map((airport) => (
            <button
                key={airport.id}
                type="button"
                onClick={() => handleSelect(airport)}
                className="relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-blue-50"
            >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0878ff]">
                    <MapPin size={17} />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                        {airport.city_name || airport.name}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                        {airport.name}
                        {airport.country_name
                            ? `, ${airport.country_name}`
                            : ""}
                    </p>
                </div>

                <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">
                    {airport.iata_code}
                </span>

                {value?.id === airport.id && (
                    <Check size={16} className="text-green-600" />
                )}
            </button>
        ))}
</div>
            )}
        </div>
    );
}
