import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import AboutSection from "@/components/home/AboutSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import MaterialsPreview from "@/components/home/MaterialsPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CalculatorsTeaser from "@/components/home/CalculatorsTeaser";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import FAQPreview from "@/components/home/FAQPreview";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <div className="bg-[#f3f0e8]">
      <Hero />
      <WhatWeDo />
      <AboutSection />
      <ServicesOverview />
      <MaterialsPreview />
      <WhyChooseUs />
      <CalculatorsTeaser />
      <FeaturedProjects />
      <FAQPreview />
      <CTABanner />
    </div>
  );
}
