import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AIFirstDelivery } from '@/components/landing/ai-first-delivery';
import { AISolutionsSection } from '@/components/landing/ai-solutions-section';
import { RagMcpSection } from '@/components/landing/rag-mcp-section';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight, Brain } from 'lucide-react';

function SolutionsHero() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="pt-24 lg:pt-32 pb-16 lg:pb-20 hero-gradient"
      data-testid="section-solutions-hero"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4">
            <Brain className="w-3 h-3 mr-1" />
            AI-Powered Solutions
          </Badge>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            Intelligent Automation for{' '}
            <span className="gradient-text">Modern Business</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Harness the power of Agentic AI, Voice Agents, and intelligent Chatbots to automate complex workflows 
            and deliver exceptional customer experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-solutions-consultation">
                Discuss Your AI Needs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/proof">
              <Button size="lg" variant="outline" data-testid="button-solutions-case-studies">
                See AI in Action
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionsCTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-primary/5"
      data-testid="section-solutions-cta"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to Implement AI Solutions?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Our team of AI experts will help you identify the perfect solution for your business challenges.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-solutions-bottom-cta">
                Start Your AI Journey
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/frameworks">
              <Button size="lg" variant="outline" data-testid="button-solutions-frameworks">
                Explore Frameworks
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <AIFirstDelivery />
      <AISolutionsSection />
      <RagMcpSection />
      <SolutionsCTA />
    </>
  );
}
