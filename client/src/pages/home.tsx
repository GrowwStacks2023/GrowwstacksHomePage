import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HeroSection } from '@/components/landing/hero-section';
import { PartnerBadges } from '@/components/landing/partner-badges';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  Brain, 
  Cog, 
  TrendingUp, 
  Award,
  ArrowRight,
  Users,
  Building2,
  Sparkles,
  MessageSquare
} from 'lucide-react';

const stats = [
  { value: '2000+', label: 'Clients Served', icon: Users },
  { value: '500+', label: 'Automations Built', icon: Cog },
  { value: '50+', label: 'Industries', icon: Building2 },
  { value: '99%', label: 'Client Satisfaction', icon: Award },
];

const pageCards = [
  {
    title: 'AI Solutions',
    description: 'Explore our cutting-edge AI capabilities including Agentic AI, Voice Agents, and intelligent Chatbots.',
    icon: Brain,
    href: '/solutions',
    color: 'bg-purple-500/10 dark:bg-purple-500/20',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    title: 'Automation Frameworks',
    description: 'Discover our proven Lead Generation and Social Media automation playbooks that drive results.',
    icon: Sparkles,
    href: '/frameworks',
    color: 'bg-blue-500/10 dark:bg-blue-500/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Success Stories',
    description: 'See real case studies and testimonials from clients who transformed their businesses with us.',
    icon: TrendingUp,
    href: '/proof',
    color: 'bg-green-500/10 dark:bg-green-500/20',
    iconColor: 'text-green-600 dark:text-green-400',
  },
  {
    title: 'Get Started',
    description: 'Ready to automate? Contact us for a free consultation and discover what\'s possible.',
    icon: MessageSquare,
    href: '/contact',
    color: 'bg-orange-500/10 dark:bg-orange-500/20',
    iconColor: 'text-orange-600 dark:text-orange-400',
  },
];

function StatsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-16 lg:py-20 bg-card border-y border-card-border"
      data-testid="section-stats"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-1">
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

function ExploreSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28"
      data-testid="section-explore"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4">
            Explore Our Offerings
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Automate
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From AI-powered solutions to proven automation frameworks, we have the tools and expertise to transform your business.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {pageCards.map((card, index) => (
            <Link key={card.title} href={card.href}>
              <Card 
                className="h-full card-hover-lift cursor-pointer group"
                data-testid={`card-explore-${card.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${card.color} mb-4`}>
                    <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {card.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-primary">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-primary/5"
      data-testid="section-cta"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join 2000+ businesses that have automated their success with Growwstacks. 
            Schedule a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-cta-consultation">
                Book Free Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/proof">
              <Button size="lg" variant="outline" data-testid="button-cta-case-studies">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnerBadges />
      <StatsSection />
      <ExploreSection />
      <CTASection />
    </>
  );
}
