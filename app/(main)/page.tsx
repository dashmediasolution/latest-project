import Image from "next/image";
import HeroSection from "./components/HeroSection";
import { AiFillThunderbolt } from "react-icons/ai";
import { GoShieldCheck } from "react-icons/go";
import { ImHeadphones } from "react-icons/im";
 import PricingSection from "./components/PricingSection";
import { Separator } from "@/components/ui/separator";
 import BeforeYouBook from "./components/BeforeYouBook";
import BookingProcess from "./components/BookingProcess";
import BookingBenefits from "./components/BookingBenefits";
import PopularRoutes from "./components/PopularRoutes";
import WhyChooseUs from "./components/WhyChooseUs";
import TrustFeatures from "./components/TrustFeatures";
import TopDestinations from "./components/TopDestinations";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <HeroSection/>
    <TrustFeatures/>
    <TopDestinations/>
     <PricingSection/>
     <WhyChooseUs/>
     <PopularRoutes/>
     <BookingBenefits/>
     <BookingProcess/>
     <BeforeYouBook/>
    </div>
  );
}
