import HeroSection from "@/components/sections/HeroSection";
import ServiceTabs from "@/components/sections/ServiceTabs";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileApp from "@/components/mobile/MobileApp";

export default function Home() {
  return (
    <>
      <MobileApp />
      <div className="hidden md:block">
        <HeroSection />
        <ServiceTabs />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
        <WhatsAppButton />
      </div>
    </>
  );
}
