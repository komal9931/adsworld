import Image from "next/image";
import Banner from "@/components/Banner/Banner";
import About from "@/components/About/About";
import Core from "@/components/CoreActivitie/Core";
import Work from "@/components/Work/Work";
import Pricing from "@/components/PricingABC/Pricing";
import Customer from "@/components/Customer/Customer";
export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Core />
      <Work />
      <Pricing />
      <Customer />
    </>
  );
}
