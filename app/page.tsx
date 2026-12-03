import { Suspense } from "react";
import Header from "@/components/common/Header";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr]">
      <Header />
      <main className="grid min-w-0">
        <Suspense>
          <HeroSection />
        </Suspense>
        
        <AboutSection />

        <Suspense>
          <ServicesSection />
        </Suspense>

        <WhyChooseUsSection />

        <GallerySection />

        <Suspense>
          <TestimonialsSection />
        </Suspense>

        <FaqSection />

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
