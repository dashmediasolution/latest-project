
import {
    Zap,
    Headset,
    ShieldCheck,
} from "lucide-react";

const features = [
    {
        title: "Live Fare Search",
        description: "Get real time flight prices",
        icon: Zap,
    },
    {
        title: "Independent Travel Agency",
        description: "Here to help, always",
        icon: Headset,
    },
    {
        title: "Full Quote Before Payment",
        description: "No hidden fees, ever",
        icon: ShieldCheck,
    },
];

export default function TrustFeatures() {
    return (
        <section className="relative z-0 w-full bg-white px-5 py-7 sm:px-8 lg:px-12 md:py-10">
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-6 sm:grid-cols-3 sm:gap-4">

                {features.map((feature, index) => {
                    const Icon = feature.icon;

                    return (
                        <div
                            key={feature.title}
                            className="relative flex items-center md:justify-center gap-3 sm:justify-start sm:px-5 lg:px-8"
                        >
                            {/* Icon */}
                            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#e8f0ff] text-[#0645c0]">
                                <Icon
                                    size={24}
                                    strokeWidth={2.5}
                                    fill={feature.icon === Zap ? "currentColor" : "none"}
                                />
                            </div>

                            {/* Text */}
                            <div className="min-w-0">
                                <h3 className="text-base font-bold md:font-semibold leading-6 text-[#111111] sm:text-[17px] lg:text-xl">
                                    {feature.title}
                                </h3>

                                <p className="mt-1 text-sm leading-5 text-[#333333] sm:text-[15px]">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Vertical Separator */}
                            {index !== features.length - 1 && (
                                <div className="absolute -right-2 hidden h-[46px] w-px bg-[#cbd5e1] sm:block lg:right-0" />
                            )}
                        </div>
                    );
                })}

            </div>
        </section>
    );
}
