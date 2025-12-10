import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Clock,
  MessageSquare,
  Brain,
  Database,
  Bot,
  Code,
  Network,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import goldPartnerImage1 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(2)_1765282021845.jpg';
import goldPartnerImage2 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(1)_1765282656495.jpg';

const heroImages = [
  { src: goldPartnerImage1, alt: 'Growwstacks team celebrating Make.com Platinum Partner certification' },
  { src: goldPartnerImage2, alt: 'Growwstacks full team celebration for Platinum Partner achievement' },
];

const aiTechnologies = [
  {
    icon: MessageSquare,
    label: "AI Chatbots",
    subtitle: "Conversational Intelligence",
    gradient: "from-blue-500 via-cyan-500 to-blue-600",
  },
  {
    icon: Brain,
    label: "Agentic AI",
    subtitle: "Autonomous Systems",
    gradient: "from-purple-500 via-pink-500 to-purple-600",
  },
  {
    icon: Database,
    label: "RAG Systems",
    subtitle: "Knowledge Retrieval",
    gradient: "from-green-500 via-emerald-500 to-green-600",
  },
  {
    icon: Network,
    label: "MCP Integration",
    subtitle: "Multi-Channel Protocols",
    gradient: "from-orange-500 via-red-500 to-orange-600",
  },
  {
    icon: Bot,
    label: "Voice AI",
    subtitle: "Natural Speech",
    gradient: "from-indigo-500 via-blue-500 to-indigo-600",
  },
  {
    icon: Code,
    label: "Workflow AI",
    subtitle: "Process Optimization",
    gradient: "from-amber-500 via-yellow-500 to-amber-600",
  },
];

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % aiTechnologies.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0"
      data-testid="section-hero"
    >
      <EnhancedBackground mousePosition={mousePosition} />

      {/* Floating Tech Cards */}
      <div className="absolute inset-0 pointer-events-none z-[1] hidden xl:block">
        <TechCards technologies={aiTechnologies} activeIndex={activeCardIndex} />
      </div>

      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left Side - Text Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Partner Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                Platinum Partners with Make.com
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight text-foreground">
              Transform Your
              <br />
              Business with{" "}
              <span className="text-primary">AI</span>
              <br />
              Automation.
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Connecting businesses with intelligent automation through
              expertise, innovation, and results. We believe every company
              deserves operational excellence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="gap-2 px-8"
                  data-testid="button-get-started"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8"
                  data-testid="button-view-results"
                >
                  View Results
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-foreground">
                  <span className="font-bold">2000+</span>{" "}
                  <span className="text-muted-foreground">Automations Delivered</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-foreground">
                  <span className="font-bold">500+</span>{" "}
                  <span className="text-muted-foreground">Happy Clients</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Image/Video with Floating Badges */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* AI-First Badge - Top Right */}
            <div className="absolute -top-4 -right-4 lg:top-0 lg:-right-8 z-20">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-card-border shadow-lg backdrop-blur-sm">
                <div className="p-2 rounded-full bg-primary/10">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">AI-First</p>
                  <p className="text-xs text-muted-foreground">Development Approach</p>
                </div>
              </div>
            </div>

            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              <div className="aspect-[4/3] relative">
                {heroImages.map((image, index) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 6+ Years Badge - Bottom Center */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-card border border-card-border shadow-lg backdrop-blur-sm">
                <div className="p-2 rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">6+ Years</p>
                  <p className="text-xs text-muted-foreground">Industry Experience</p>
                </div>
              </div>
            </div>

            {/* Image Navigation Dots */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-10">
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
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent pointer-events-none z-[3]" />
    </section>
  );
}

function EnhancedBackground({
  mousePosition,
}: {
  mousePosition: { x: number; y: number };
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

      {/* Mouse-following gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, hsl(var(--primary) / 0.15) 0%, transparent 50%)`,
          transition: "background 0.3s ease",
        }}
      />

      {/* Enhanced floating orbs with glassmorphism */}
      {[
        { size: 600, top: "-15%", left: "-10%", opacity: 0.15, delay: 0 },
        { size: 500, top: "30%", right: "-15%", opacity: 0.12, delay: 2 },
        { size: 450, bottom: "-10%", left: "20%", opacity: 0.1, delay: 4 },
        { size: 400, top: "50%", left: "10%", opacity: 0.08, delay: 1 },
        { size: 550, top: "10%", right: "15%", opacity: 0.11, delay: 3 },
      ].map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            background: `radial-gradient(circle, hsl(var(--primary) / ${orb.opacity}) 0%, transparent 70%)`,
            filter: "blur(60px)",
            animation: `float-${i + 1} ${20 + i * 3}s ease-in-out infinite`,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          animation: "grid-move 20s linear infinite",
        }}
      />

      {/* Decorative circles - Top left */}
      <div className="absolute top-20 left-10 opacity-20">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="80" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="40" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      {/* Decorative circles - Bottom right */}
      <div className="absolute bottom-20 right-10 opacity-20">
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
          <circle cx="75" cy="75" r="60" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="75" cy="75" r="45" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="75" cy="75" r="30" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      {/* Particle system */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {Array.from({ length: 20 }).map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 1200}
            cy={Math.random() * 800}
            r={Math.random() * 3 + 1}
            fill="hsl(var(--primary))"
            filter="url(#glow)"
            opacity={Math.random() * 0.5 + 0.3}
            className="animate-pulse-slow"
            style={{ animationDelay: `${Math.random() * 2}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

function TechCards({
  technologies,
  activeIndex,
}: {
  technologies: typeof aiTechnologies;
  activeIndex: number;
}) {
  // Position cards on both sides - left and right edges as background decoration
  const positions = [
    // Left side - 3 cards stacked vertically
    { top: "22%", left: "20px", rotateVal: -8, scaleVal: 0.88 },
    { top: "48%", left: "35px", rotateVal: 6, scaleVal: 0.85 },
    { top: "74%", left: "15px", rotateVal: -5, scaleVal: 0.82 },
    // Right side - 3 cards stacked vertically  
    { top: "18%", right: "20px", rotateVal: 8, scaleVal: 0.88 },
    { top: "46%", right: "30px", rotateVal: -6, scaleVal: 0.85 },
    { top: "72%", right: "25px", rotateVal: 5, scaleVal: 0.82 },
  ];

  return (
    <>
      {technologies.map((tech, index) => {
        const position = positions[index % positions.length];
        const isActive = index === activeIndex;
        const { rotateVal, scaleVal, ...positionStyles } = position;
        const isLeftSide = index < 3;

        return (
          <div
            key={tech.label}
            className={`absolute group transition-all duration-700 ${
              isActive ? "z-10" : "z-0"
            }`}
            style={{
              ...positionStyles,
              transform: `
                rotate(${rotateVal}deg) 
                scale(${isActive ? 1.02 : scaleVal})
              `,
              opacity: isActive ? 0.85 : 0.25,
            }}
          >
            {/* Trail/fade effect - multiple shadows behind the card */}
            <div 
              className="absolute inset-0 rounded-xl bg-card/20 border border-border/10"
              style={{
                transform: `translate(${isLeftSide ? '-8px' : '8px'}, 4px)`,
                opacity: 0.3,
              }}
            />
            <div 
              className="absolute inset-0 rounded-xl bg-card/15 border border-border/5"
              style={{
                transform: `translate(${isLeftSide ? '-16px' : '16px'}, 8px)`,
                opacity: 0.15,
              }}
            />
            
            {/* Main card */}
            <div
              className={`relative p-4 rounded-xl backdrop-blur-sm border transition-all duration-700 ${
                isActive
                  ? "bg-card/80 border-primary/30 shadow-xl shadow-primary/10"
                  : "bg-card/40 border-border/20 shadow-md"
              }`}
            >
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${tech.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}
              />

              <div className="relative flex items-center gap-3">
                <div
                  className={`p-2.5 rounded-lg bg-gradient-to-br ${tech.gradient} shadow-md ${
                    isActive ? "animate-pulse" : ""
                  }`}
                  style={{ opacity: isActive ? 1 : 0.7 }}
                >
                  <tech.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground/80">
                    {tech.label}
                  </div>
                  <div className="text-xs text-muted-foreground/70">
                    {tech.subtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
