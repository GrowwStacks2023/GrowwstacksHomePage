import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Clock,
  Play,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0"
      data-testid="section-hero"
    >
      <EnhancedBackground mousePosition={mousePosition} />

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

          {/* Right Side - Process Video with Floating Badges */}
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

            {/* Main Video Container - Placeholder for How We Work Video */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-gradient-to-br from-primary/5 via-background to-primary/10">
              <div className="aspect-[4/3] relative flex items-center justify-center">
                {/* Video Placeholder - Replace with actual video */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
                
                {/* Animated workflow visualization */}
                <div className="relative z-10 text-center p-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 mb-6 group cursor-pointer hover:bg-primary/30 transition-all">
                    <Play className="h-8 w-8 text-primary ml-1" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">How We Work</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    From project pickup to delivery - see our complete automation workflow
                  </p>
                  
                  {/* Workflow Steps Preview */}
                  <div className="flex items-center justify-center gap-2 mt-6">
                    {['Discovery', 'Design', 'Build', 'Test', 'Deploy'].map((step, i) => (
                      <div key={step} className="flex items-center">
                        <div className="px-3 py-1 rounded-full bg-primary/10 text-xs font-medium text-primary">
                          {step}
                        </div>
                        {i < 4 && <ArrowRight className="h-3 w-3 text-muted-foreground mx-1" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-16 h-16 border border-primary/20 rounded-lg opacity-50" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border border-primary/20 rounded-full opacity-50" />
                <div className="absolute top-1/4 right-8 w-8 h-8 bg-primary/10 rounded-md opacity-50" />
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
