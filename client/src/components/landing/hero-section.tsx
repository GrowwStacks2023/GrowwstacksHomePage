import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';

const trustBadges = [
  { icon: CheckCircle, value: '2000+', label: 'Automations Delivered' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
];

const crawlerTexts = [
  ['Agentic AI', 'Workflow Automation', 'Process Optimization', 'AI Integration', 'Smart Workflows'],
  ['AI Chatbots', 'MCP Solutions', 'Voice AI Agents', 'RAG Systems', 'Conversational AI'],
  ['Make.com', 'Zapier', 'n8n', 'Monday.com', 'HubSpot', 'Salesforce', 'Slack'],
];

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 lg:pt-0"
      data-testid="section-hero"
    >
      <AnimatedBackground />

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-[20%] left-0 right-0">
          <TextCrawler texts={crawlerTexts[0]} direction="left" speed={40} opacity={0.06} />
        </div>
        <div className="absolute top-[45%] left-0 right-0">
          <TextCrawler texts={crawlerTexts[1]} direction="right" speed={35} opacity={0.05} />
        </div>
        <div className="absolute top-[70%] left-0 right-0">
          <TextCrawler texts={crawlerTexts[2]} direction="left" speed={45} opacity={0.04} />
        </div>
      </div>

      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 backdrop-blur-sm">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Platinum Partners with Make.com
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Transform Your</span>
            <br />
            <span className="text-foreground">Business with </span>
            <span className="text-primary">AI</span>
            <br />
            <span className="text-foreground">Automation.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Connecting businesses with intelligent automation through 
            expertise, innovation, and results. We believe every company 
            deserves operational excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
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

          <div className="flex flex-wrap items-center justify-center gap-8">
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
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-[3]" />
    </section>
  );
}

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="hero-animated-gradient absolute inset-0" />
      
      <div className="floating-orb orb-1" />
      <div className="floating-orb orb-2" />
      <div className="floating-orb orb-3" />
      <div className="floating-orb orb-4" />
      <div className="floating-orb orb-5" />
      
      <div className="absolute inset-0 hero-grid-pattern opacity-[0.03]" />
      
      <svg
        className="absolute inset-0 w-full h-full opacity-10 dark:opacity-5"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        {[
          { cx: 150, cy: 200, delay: 0 },
          { cx: 350, cy: 400, delay: 0.3 },
          { cx: 550, cy: 150, delay: 0.6 },
          { cx: 750, cy: 350, delay: 0.9 },
          { cx: 950, cy: 250, delay: 1.2 },
          { cx: 1100, cy: 450, delay: 1.5 },
          { cx: 250, cy: 600, delay: 0.4 },
          { cx: 650, cy: 550, delay: 0.8 },
          { cx: 850, cy: 650, delay: 1.1 },
        ].map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill="hsl(var(--primary))"
              className="animate-pulse-slow"
              style={{ animationDelay: `${node.delay}s` }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="12"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="0.5"
              opacity="0.5"
              className="animate-pulse-slow"
              style={{ animationDelay: `${node.delay}s` }}
            />
          </g>
        ))}

        {[
          { x1: 150, y1: 200, x2: 350, y2: 400 },
          { x1: 350, y1: 400, x2: 550, y2: 150 },
          { x1: 550, y1: 150, x2: 750, y2: 350 },
          { x1: 750, y1: 350, x2: 950, y2: 250 },
          { x1: 950, y1: 250, x2: 1100, y2: 450 },
          { x1: 250, y1: 600, x2: 350, y2: 400 },
          { x1: 650, y1: 550, x2: 750, y2: 350 },
          { x1: 850, y1: 650, x2: 950, y2: 250 },
        ].map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            opacity="0.3"
          />
        ))}
      </svg>
    </div>
  );
}

function TextCrawler({ 
  texts, 
  direction, 
  speed, 
  opacity 
}: { 
  texts: string[]; 
  direction: 'left' | 'right'; 
  speed: number; 
  opacity: number;
}) {
  const duplicatedTexts = [...texts, ...texts, ...texts, ...texts];
  
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <div 
        className={`flex gap-12 ${direction === 'right' ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ 
          animationDuration: `${speed}s`,
          opacity 
        }}
      >
        {duplicatedTexts.map((text, index) => (
          <span 
            key={index}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary select-none"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
