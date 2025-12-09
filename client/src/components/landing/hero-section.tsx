import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Play, ArrowRight, Users, Calendar, Code, TrendingUp } from 'lucide-react';
import teamImage from '@assets/stock_images/diverse_business_tea_8ee92351.jpg';

const stats = [
  { icon: Users, value: '2000+', label: 'Clients Served' },
  { icon: Calendar, value: '6 Years', label: 'Experience' },
  { icon: Code, value: '50', label: 'Expert Developers' },
  { icon: TrendingUp, value: '$500K-$2.5M', label: 'Avg ROI' },
];

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-20 lg:pt-0"
      data-testid="section-hero"
    >
      {/* Background Network Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <NetworkAnimation />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-primary">
              Platinum Partners with Make.com
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Transform Your Business with</span>
            <br />
            <span className="gradient-text">Intelligent Automation</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl font-semibold text-foreground mb-4" data-testid="text-subheadline">
            We've automated 2000+ businesses. You're next.
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Platinum Partners with Make.com, Zapier Certified Experts & AI-First Development.
            We deliver enterprise-grade automation solutions that drive real business results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="text-lg px-8 py-6 gap-2 animate-pulse-glow"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 gap-2 bg-background/50 backdrop-blur-sm"
              data-testid="button-watch-demo"
            >
              <Play className="h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Team Photo with Stats */}
          <div className="mt-12">
            {/* Team Photo */}
            <div 
              className={`relative max-w-3xl mx-auto mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={teamImage} 
                  alt="Growwstacks team collaborating on automation solutions" 
                  className="w-full h-64 lg:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <p className="text-white font-medium text-sm lg:text-base">Our expert team, ready to transform your business</p>
                  <Badge className="bg-primary text-primary-foreground">50+ Experts</Badge>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center p-4 lg:p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-card-border shadow-sm transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100 + 300}ms` }}
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <stat.icon className="h-6 w-6 text-primary mb-2" />
                  <span className="text-2xl lg:text-3xl font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

function NetworkAnimation() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Network nodes */}
      {[
        { cx: 150, cy: 200, delay: 0 },
        { cx: 300, cy: 350, delay: 0.2 },
        { cx: 450, cy: 150, delay: 0.4 },
        { cx: 600, cy: 400, delay: 0.6 },
        { cx: 750, cy: 250, delay: 0.8 },
        { cx: 900, cy: 450, delay: 1 },
        { cx: 1050, cy: 300, delay: 1.2 },
        { cx: 200, cy: 500, delay: 0.3 },
        { cx: 500, cy: 550, delay: 0.5 },
        { cx: 800, cy: 600, delay: 0.7 },
        { cx: 1000, cy: 150, delay: 0.9 },
      ].map((node, i) => (
        <g key={i}>
          <circle
            cx={node.cx}
            cy={node.cy}
            r="8"
            fill="hsl(var(--primary))"
            className="animate-float"
            style={{ animationDelay: `${node.delay}s` }}
          />
          <circle
            cx={node.cx}
            cy={node.cy}
            r="20"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            opacity="0.3"
            className="animate-float"
            style={{ animationDelay: `${node.delay}s` }}
          />
        </g>
      ))}

      {/* Connection lines */}
      {[
        { x1: 150, y1: 200, x2: 300, y2: 350 },
        { x1: 300, y1: 350, x2: 450, y2: 150 },
        { x1: 450, y1: 150, x2: 600, y2: 400 },
        { x1: 600, y1: 400, x2: 750, y2: 250 },
        { x1: 750, y1: 250, x2: 900, y2: 450 },
        { x1: 900, y1: 450, x2: 1050, y2: 300 },
        { x1: 150, y1: 200, x2: 200, y2: 500 },
        { x1: 300, y1: 350, x2: 500, y2: 550 },
        { x1: 600, y1: 400, x2: 500, y2: 550 },
        { x1: 750, y1: 250, x2: 800, y2: 600 },
        { x1: 900, y1: 450, x2: 800, y2: 600 },
        { x1: 1050, y1: 300, x2: 1000, y2: 150 },
        { x1: 450, y1: 150, x2: 1000, y2: 150 },
      ].map((line, i) => (
        <line
          key={i}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="hsl(var(--primary))"
          strokeWidth="1"
          className="network-line"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </svg>
  );
}
