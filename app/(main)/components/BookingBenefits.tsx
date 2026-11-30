
import {
    Plane,
    Tag,
    Filter,
    Headset,
    BellRing,
} from "lucide-react";

const benefits = [
    {
        title: "Clear Pricing",
        subtitle: "Before Payment",
        description: "No surprises, ever.",
        icon: Tag,
    },
    {
        title: "Smart Filters",
        subtitle: "Save Time",
        description: "Find the best options",
        icon: Filter,
    },
    {
        title: "Talk to Our",
        subtitle: "Travel Agents",
        description: "Get expert advice.",
        icon: Headset,
    },
    {
        title: "Price-Drop Emails",
        subtitle: "",
        description: "Never miss a deal.",
        icon: BellRing,
    },
];

export default function BookingBenefits() {
    return (
        <section className="w-full bg-white px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
            <div className="mx-auto max-w-[1440px] rounded-[24px] bg-[#e1edff] p-5 sm:p-7 lg:px-6 lg:py-10">

                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.95fr_2fr] lg:gap-8">

                    {/* Left Content */}
                    <div>
                        <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#0878ff]">
                            <Plane size={18} />
                            <span>Booking Benefits</span>
                        </div>

                        <h2 className="max-w-[390px] text-[28px] font-bold leading-[1.2] tracking-tight text-[#101010] sm:text-3xl lg:text-[34px]">
                            What Comes with
                            <br className="hidden sm:block" />
                            Every Booking
                        </h2>

                        <p className="mt-2 max-w-[400px] text-base leading-[23px] text-[#526078] sm:text-lg">
                            More value. More flexibility. A better travel
                            experience.
                        </p>
                    </div>

                    {/* Benefits Cards */}
                    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">

                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="flex min-h-[140px] flex-col items-start justify-center rounded-[22px] bg-white px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[144px]"
                                >
                                    <div className="mb-2 flex h-[31px] w-[31px] items-center justify-center rounded-full bg-[#e8f0ff] text-[#0878ff]">
                                        <Icon size={17} strokeWidth={2.5} />
                                    </div>

                                    <h3 className="text-[17px] md:text-[15px] font-bold leading-[19px] text-[#111827]">
                                        {benefit.title}
                                        {benefit.subtitle && (
                                            <>
                                                
                                             {" "}   {benefit.subtitle}
                                            </>
                                        )}
                                    </h3>

                                    <p className="mt-1.5 text-base  leading-5 text-[#526078]">
                                        {benefit.description}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </div>
        </section>
    );
}
