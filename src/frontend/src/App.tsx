import { CustomCursor } from "@/components/CustomCursor";
import { Layout } from "@/components/Layout";
import { MobileCTABar } from "@/components/MobileCTABar";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CTASection } from "@/sections/CTASection";
import { Hero } from "@/sections/Hero";
import { Location } from "@/sections/Location";
import { OurApproach } from "@/sections/OurApproach";
import { Properties } from "@/sections/Properties";
import { Trust } from "@/sections/Trust";

export default function App() {
  return (
    <>
      <ScrollProgressBar />
      <CustomCursor />
      <Layout>
        <Hero />
        <OurApproach />
        <Properties />
        <Location />
        <Trust />
        <CTASection />
      </Layout>
      <MobileCTABar />
    </>
  );
}
