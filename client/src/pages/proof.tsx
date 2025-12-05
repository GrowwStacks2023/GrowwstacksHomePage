import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { CaseStudiesSection } from '@/components/landing/case-studies-section';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { WhyUsSection } from '@/components/landing/why-us-section';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight, Trophy, Users, Award, TrendingUp } from 'lucide-react';

const proofStats = [
  { value: '2000+', label: 'Happy Clients', icon: Users },
  { value: '99%', label: 'Satisfaction Rate', icon: Award },
  { value: '500+', label: 'Projects Delivered', icon: Trophy },
  { value: '45%', label: 'Avg. Efficiency Gain', icon: TrendingUp },
];

function ProofHero() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="pt-24 lg:pt-32 pb-16 lg:pb-20 hero-gradient"
      data-testid="section-proof-hero"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4">
            <Trophy className="w-3 h-3 mr-1" />
            Proven Results
          </Badge>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            Real Results from{' '}
            <span className="gradient-text">Real Clients</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Don't just take our word for it. Explore case studies, testimonials, and success metrics 
            from businesses that have transformed with Growwstacks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-proof-consultation">
                Become a Success Story
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button size="lg" variant="outline" data-testid="button-proof-solutions">
                Explore Solutions
              </Button>
            </Link>
          </div>
        </div>

        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {proofStats.map((stat) => (
            <div 
              key={stat.label}
              className="text-center p-6 rounded-lg bg-card border border-card-border"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofCTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-primary/5"
      data-testid="section-proof-cta"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of businesses that have achieved remarkable results with our automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-proof-bottom-cta">
                Start Your Transformation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/frameworks">
              <Button size="lg" variant="outline" data-testid="button-proof-frameworks">
                View Frameworks
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProofPage() {
  return (
    <>
      <ProofHero />
      <WhyChooseUs />
      <CaseStudiesSection />
      <TestimonialsSection />
      <WhyUsSection />
      <ProofCTA />
    </>
  );
}
