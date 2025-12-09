import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';
import heroImage1 from '@assets/stock_images/professional_busines_a5f38627.jpg';
import heroImage2 from '@assets/stock_images/professional_busines_8c098ec7.jpg';
import heroImage3 from '@assets/stock_images/professional_busines_00943900.jpg';

const heroImages = [
  { src: heroImage1, alt: 'Business team collaborating on automation strategy' },
  { src: heroImage2, alt: 'Professionals discussing AI solutions' },
  { src: heroImage3, alt: 'Team meeting for business process optimization' },
];

const trustBadges = [
  { icon: CheckCircle, value: '2000+', label: 'Automations Delivered' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
];

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-24 lg:pt-0"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <NetworkAnimation />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            ref={ref}
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Platinum Partners with Make.com
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-left">
              <span className="text-foreground">Transform Your</span>
              <br />
              <span className="text-foreground">Business with </span>
              <span className="text-primary">AI</span>
              <br />
              <span className="text-foreground">Automation.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 text-left">
              Connecting businesses with intelligent automation through 
              expertise, innovation, and results. We believe every company 
              deserves operational excellence.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 gap-2"
                  data-testid="button-get-started"
                >
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 gap-2 bg-background/50 backdrop-blur-sm"
                  data-testid="button-view-results"
                >
                  View Results
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              {trustBadges.map((badge, index) => (
                <div
                  key={badge.label}
                  className={`flex items-center gap-3 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                >
                  <badge.icon className="h-5 w-5 text-primary" />
                  <div>
                    <span className="font-bold text-foreground">{badge.value}</span>
                    <span className="text-muted-foreground ml-1">{badge.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-card border border-border">
                <div className="relative aspect-[4/3]">
                  {heroImages.map((image, index) => (
                    <img
                      key={index}
                      src={image.src}
                      alt={image.alt}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}
                </div>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'bg-primary w-6'
                          : 'bg-white/50 hover:bg-white/80'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                      data-testid={`button-hero-slide-${index}`}
                    />
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-lg p-4 border border-border hidden lg:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">6+ Years</p>
                  <p className="text-xs text-muted-foreground">Industry Experience</p>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-card rounded-xl shadow-lg p-4 border border-border hidden lg:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">AI-First</p>
                  <p className="text-xs text-muted-foreground">Development Approach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
