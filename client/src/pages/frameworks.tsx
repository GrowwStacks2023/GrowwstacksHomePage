import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FrameworkSection } from '@/components/landing/framework-section';
import { ServicesSection } from '@/components/landing/services-section';
import { IndustriesSection } from '@/components/landing/industries-section';
import { ToolsSection } from '@/components/landing/tools-section';
import { DeliveryExcellence } from '@/components/landing/delivery-excellence';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight, Cog } from 'lucide-react';

function FrameworksHero() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="pt-24 lg:pt-32 pb-16 lg:pb-20 hero-gradient"
      data-testid="section-frameworks-hero"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4">
            <Cog className="w-3 h-3 mr-1" />
            Automation Frameworks
          </Badge>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            Proven Frameworks for{' '}
            <span className="gradient-text">Business Growth</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Our battle-tested automation frameworks for Lead Generation and Social Media have helped 
            hundreds of businesses scale their operations efficiently.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-frameworks-consultation">
                Get Your Framework
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button size="lg" variant="outline" data-testid="button-frameworks-ai">
                Explore AI Solutions
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FrameworksCTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-primary/5"
      data-testid="section-frameworks-cta"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to Automate Your Business?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Let us help you choose the right automation framework and tools for your specific industry and goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-frameworks-bottom-cta">
                Schedule Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/proof">
              <Button size="lg" variant="outline" data-testid="button-frameworks-proof">
                View Success Stories
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FrameworksPage() {
  return (
    <>
      <FrameworksHero />
      <FrameworkSection />
      <ServicesSection />
      <IndustriesSection />
      <ToolsSection />
      <DeliveryExcellence />
      <FrameworksCTA />
    </>
  );
}
