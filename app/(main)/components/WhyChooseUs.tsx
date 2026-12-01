import Image from "next/image";
import {
    Plane,
    Check,
} from "lucide-react";

const features = [
    "Compare multiple airlines",
    "Full quote before payment",
    "Help with changes & cancellations",
    "Dedicated travel support",
];

export default function WhyChooseUs() {
    return (
        <section className="w-full bg-white px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
            <div className="mx-auto max-w-[1440px] rounded-[24px] bg-primary/5 p-5 sm:p-7 lg:p-6">

                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-10">

                    {/* Travel Image */}
                    <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] sm:h-[320px] lg:h-[375px]">
                        <Image
                            src="/images/image1.webp"
                            alt="Travel essentials including suitcase, map and camera"
                            fill
                            priority={false}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col items-start px-1 py-2 sm:px-4 lg:px-5">

                        {/* Badge */}
                        <div className="mb-5 flex items-center gap-2 text-sm font-medium text-primary">
                            <Plane size={18} />
                            <span>Why Choose Us</span>
                        </div>

                        {/* Heading */}
                        <h2 className="max-w-[550px] text-[28px] font-bold leading-[1.2] tracking-tight text-slate-950 sm:text-3xl lg:text-[34px]">
                            Independent Help with Flight Bookings
                        </h2>

                        {/* Description */}
                        <p className="mt-2 max-w-[550px] text-base leading-[24px] text-slate-600 sm:text-lg">
                            Get expert assistance, compare the best fares,
                            and enjoy a hassle-free booking experience.
                        </p>

                        {/* Features */}
                        <div className="mt-6 flex flex-col gap-3.5">
                            {features.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2.5"
                                >
                                    <span className="flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                        <Check size={14} strokeWidth={3} />
                                    </span>

                                    <span className="text-sm font-medium text-slate-900 sm:text-[15px]">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}   