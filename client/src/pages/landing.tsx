import { Navigation } from '@/components/landing/navigation';
import { HeroSection } from '@/components/landing/hero-section';
import { PartnerBadges } from '@/components/landing/partner-badges';
import { AIFirstDelivery } from '@/components/landing/ai-first-delivery';
import { AISolutionsSection } from '@/components/landing/ai-solutions-section';
import { RagMcpSection } from '@/components/landing/rag-mcp-section';
import { FrameworkSection } from '@/components/landing/framework-section';
import { CaseStudiesSection } from '@/components/landing/case-studies-section';
import { ServicesSection } from '@/components/landing/services-section';
import { IndustriesSection } from '@/components/landing/industries-section';
import { ToolsSection } from '@/components/landing/tools-section';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { DeliveryExcellence } from '@/components/landing/delivery-excellence';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { AIStoreCTA } from '@/components/landing/ai-store-cta';
import { WhyUsSection } from '@/components/landing/why-us-section';
import { ContactSection } from '@/components/landing/contact-section';
import { Footer } from '@/components/landing/footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <PartnerBadges />
        <AIFirstDelivery />
        <AISolutionsSection />
        <RagMcpSection />
        <FrameworkSection />
        <CaseStudiesSection />
        <ServicesSection />
        <IndustriesSection />
        <ToolsSection />
        <WhyChooseUs />
        <DeliveryExcellence />
        <TestimonialsSection />
        <AIStoreCTA />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
