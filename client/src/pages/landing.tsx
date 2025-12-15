import { Link } from 'wouter';
import { Navigation } from '@/components/landing/navigation';
import { HeroSection } from '@/components/landing/hero-section';
import { FloatingTechCards } from '@/components/landing/floating-tech-cards';
import { PartnerBadges } from '@/components/landing/partner-badges';
import { AIFirstDelivery } from '@/components/landing/ai-first-delivery';
import { AISolutionsSection } from '@/components/landing/ai-solutions-section';
import { RagMcpSection } from '@/components/landing/rag-mcp-section';
import { FrameworkSection } from '@/components/landing/framework-section';
import { CaseStudiesSection } from '@/components/landing/case-studies-section';
import { IndustriesSection } from '@/components/landing/industries-section';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { DeliveryExcellence } from '@/components/landing/delivery-excellence';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail, Calendar } from 'lucide-react';

function ContactCTA() {
  return (
    <section className="py-20 bg-primary/5" id="contact-cta">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with our automation experts and discover how we can help streamline your operations.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="h-5 w-5 text-primary" />
            <a href="tel:+919713339155" className="hover:text-foreground transition-colors">
              +91-971 333 9155
            </a>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Mail className="h-5 w-5 text-primary" />
            <a href="mailto:contact@growwstacks.com" className="hover:text-foreground transition-colors">
              contact@growwstacks.com
            </a>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link href="/contact">
            <Button size="lg" className="gap-2" data-testid="button-contact-cta">
              <Calendar className="h-5 w-5" />
              Schedule a Consultation
            </Button>
          </Link>
          <Link href="/case-studies">
            <Button variant="outline" size="lg" className="gap-2" data-testid="button-view-case-studies">
              View Case Studies
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      <FloatingTechCards />
      <main>
        <HeroSection />
        <PartnerBadges />
        <AIFirstDelivery />
        <AISolutionsSection />
        <RagMcpSection />
        <FrameworkSection />
        <CaseStudiesSection />
        <IndustriesSection />
        <WhyChooseUs />
        <DeliveryExcellence />
        <TestimonialsSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
