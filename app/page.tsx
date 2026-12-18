import { Footer } from "@/components/global/Footer";
import { Navbar } from "@/components/global/Navbar";
import { AboutSection } from "@/components/home/AboutSection";
import { BlogSection } from "@/components/home/BlogSection";
import { BrochureSection } from "@/components/home/BrochureSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { WhyJuyeoSection } from "@/components/home/WhyJuyeoSection";

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-paper">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <WhyJuyeoSection />
      <CertificationsSection />
      <LeadershipSection />
      <BrochureSection />
      <FaqSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
