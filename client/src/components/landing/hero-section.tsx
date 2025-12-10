import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  MessageSquare,
  Brain,
  Workflow,
  Database,
  Bot,
  Sparkles,
  Code,
  Cpu,
  Network,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const trustBadges = [
  { icon: CheckCircle, value: "2000+", label: "Automations Delivered" },
  { icon: Users, value: "500+", label: "Happy Clients" },
];

const aiTechnologies = [
  {
    icon: MessageSquare,
    label: "AI Chatbots",
    subtitle: "Conversational Intelligence",
    features: ["Natural Language", "Context Aware", "24/7 Support"],
    gradient: "from-blue-500 via-cyan-500 to-blue-600",
  },
  {
    icon: Brain,
    label: "Agentic AI",
    subtitle: "Autonomous Systems",
    features: ["Self-Learning", "Decision Making", "Task Automation"],
    gradient: "from-purple-500 via-pink-500 to-purple-600",
  },
  {
    icon: Database,
    label: "RAG Systems",
    subtitle: "Knowledge Retrieval",
    features: ["Context-Aware", "Real-time Data", "Accurate Answers"],
    gradient: "from-green-500 via-emerald-500 to-green-600",
  },
  {
    icon: Network,
    label: "MCP Integration",
    subtitle: "Multi-Channel Protocols",
    features: ["Universal Connect", "API Bridge", "Seamless Flow"],
    gradient: "from-orange-500 via-red-500 to-orange-600",
  },
  {
    icon: Bot,
    label: "Voice AI",
    subtitle: "Natural Speech",
    features: ["Voice Recognition", "Sentiment Analysis", "Natural TTS"],
    gradient: "from-indigo-500 via-blue-500 to-indigo-600",
  },
  {
    icon: Code,
    label: "Workflow AI",
    subtitle: "Process Optimization",
    features: ["Smart Routes", "Auto-Scale", "Efficiency Boost"],
    gradient: "from-amber-500 via-yellow-500 to-amber-600",
  },
];

const platformLogos = [
  "Make.com",
  "Zapier",
  "n8n",
  "HubSpot",
  "Salesforce",
  "Zendesk",
  "Monday.com",
  "Airtable",
  "Slack",
  "Microsoft",
  "Google",
  "AWS",
];

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeTab, setActiveTab] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % aiTechnologies.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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
      className="relative min-h-screen flex items-center overflow-hidden pt-24 lg:pt-0"
      data-testid="section-hero"
    >
      <EnhancedBackground mousePosition={mousePosition} />

      {/* Animated Platform Logos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1] opacity-10">
        <LogoMarquee logos={platformLogos} />
      </div>

      {/* 3D Card Showcase */}
      <div className="absolute inset-0 pointer-events-none z-[1] hidden xl:block">
        <TechCards technologies={aiTechnologies} activeIndex={activeTab} />
      </div>

      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div
          ref={ref}
          className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/30 mb-8 backdrop-blur-md shadow-lg shadow-primary/10">
            <div className="relative">
              <Zap className="h-4 w-4 text-primary animate-pulse" />
              <div className="absolute inset-0 h-4 w-4 text-primary animate-ping opacity-75" />
            </div>
            <span className="text-sm font-semibold text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Platinum Partners with Make.com
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 leading-tight">
            <span className="block text-foreground mb-2">Enterprise-Grade</span>
            <span className="block relative inline-block mb-2">
              <span className="relative z-10 bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent animate-text-gradient">
                Agentic AI Platform
              </span>
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-primary/10 blur-2xl -z-10 animate-pulse-slow" />
            </span>
            <span className="block text-foreground/90">
              That Thinks, Acts & Resolves
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-6 leading-relaxed">
            Transform CX & EX with intelligent automation powered by
            <span className="text-foreground font-semibold">
              {" "}
              15+ cutting-edge LLMs
            </span>
          </p>

          {/* Technology Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-4xl mx-auto">
            {aiTechnologies.map((tech, index) => (
              <button
                key={tech.label}
                onClick={() => setActiveTab(index)}
                className={`group flex items-center gap-2 px-4 py-2.5 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                  index === activeTab
                    ? "bg-primary/20 border-primary shadow-lg shadow-primary/20 scale-105"
                    : "bg-background/40 border-border/50 hover:border-primary/30 hover:bg-background/60"
                }`}
              >
                <tech.icon
                  className={`h-4 w-4 transition-colors ${
                    index === activeTab
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-primary"
                  }`}
                />
                <span
                  className={`text-sm font-medium transition-colors ${
                    index === activeTab
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {tech.label}
                </span>
              </button>
            ))}
          </div>

          {/* Active Technology Details */}
          <div className="mb-8 min-h-[60px] flex items-center justify-center">
            <div className="max-w-2xl mx-auto transition-all duration-500">
              {aiTechnologies[activeTab] && (
                <div className="flex flex-col items-center gap-3 animate-fade-in">
                  <p className="text-lg font-semibold text-foreground">
                    {aiTechnologies[activeTab].subtitle}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {aiTechnologies[activeTab].features.map((feature, idx) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 text-sm rounded-full bg-primary/10 border border-primary/20 text-primary backdrop-blur-sm"
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Key Value Props */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            {[
              { icon: Cpu, text: "15+ LLMs", desc: "Multi-model architecture" },
              {
                icon: MessageSquare,
                text: "Voice & Chat",
                desc: "Omnichannel support",
              },
              {
                icon: Workflow,
                text: "150+ Integrations",
                desc: "Enterprise-ready",
              },
            ].map((feature, index) => (
              <div
                key={feature.text}
                className={`group relative flex flex-col items-center justify-center gap-2 p-5 rounded-xl bg-gradient-to-b from-background/80 to-background/40 backdrop-blur-sm border border-border/50 transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${(index + 3) * 100}ms` }}
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <feature.icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <div className="text-center relative z-10">
                  <div className="text-base font-bold text-foreground">
                    {feature.text}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {feature.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/contact">
              <Button
                size="lg"
                className="group relative text-lg px-10 py-7 gap-2 overflow-hidden shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300"
                data-testid="button-get-started"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book a Demo
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </Link>
            <Link href="/case-studies">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-7 gap-2 bg-background/50 backdrop-blur-md border-2 hover:bg-background/80 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                data-testid="button-view-results"
              >
                View Success Stories
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 pb-4">
            {trustBadges.map((badge, index) => (
              <div
                key={badge.label}
                className={`group flex items-center gap-3 px-4 py-2 rounded-lg bg-background/50 backdrop-blur-sm border border-border/30 transition-all duration-500 hover:border-primary/50 hover:bg-background/70 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${(index + 6) * 150}ms` }}
              >
                <badge.icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-xl text-foreground">
                      {badge.value}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {badge.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Process Video Showcase */}
          <div 
            className={`mt-12 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <p className="text-sm text-muted-foreground mb-4 text-center">
              See how we transform your business
            </p>
            <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-background/90 to-background/70 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/10">
              {/* Video Container with Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-2xl blur-xl opacity-50" />
              
              <div className="relative aspect-video bg-background/80 flex items-center justify-center">
                {/* Placeholder - Replace with actual video */}
                <video 
                  className="w-full h-full object-cover"
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  poster=""
                  data-testid="video-process"
                >
                  {/* Add your video source here */}
                  {/* <source src="/path-to-your-video.mp4" type="video/mp4" /> */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
                    <div className="relative">
                      <div className="absolute inset-0 animate-ping">
                        <Sparkles className="h-16 w-16 text-primary/30" />
                      </div>
                      <Sparkles className="h-16 w-16 text-primary" />
                    </div>
                    <p className="mt-4 text-lg font-medium text-foreground">Process Video Coming Soon</p>
                    <p className="text-sm text-muted-foreground mt-1">From project pickup to successful delivery</p>
                  </div>
                </video>
                
                {/* Overlay for when video isn't loaded */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10 pointer-events-none">
                  <div className="relative">
                    <div className="absolute inset-0 animate-ping opacity-50">
                      <Sparkles className="h-16 w-16 text-primary/30" />
                    </div>
                    <Sparkles className="h-16 w-16 text-primary" />
                  </div>
                  <p className="mt-4 text-lg font-medium text-foreground">Process Video Coming Soon</p>
                  <p className="text-sm text-muted-foreground mt-1">From project pickup to successful delivery</p>
                </div>
              </div>
              
              {/* Video Info Bar */}
              <div className="relative bg-background/90 backdrop-blur-sm border-t border-border/30 px-6 py-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Workflow className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Our Automation Journey</p>
                      <p className="text-sm text-muted-foreground">Discovery to Deployment</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      Requirements Analysis
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      Custom Development
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      Seamless Delivery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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

      {/* Animated mesh gradient */}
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

function LogoMarquee({ logos }: { logos: string[] }) {
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="absolute top-[15%] left-0 right-0">
      <div
        className="flex gap-16 animate-marquee"
        style={{ animationDuration: "40s" }}
      >
        {duplicatedLogos.map((logo, index) => (
          <span
            key={index}
            className="text-2xl font-bold text-primary whitespace-nowrap select-none"
          >
            {logo}
          </span>
        ))}
      </div>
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
  const positions = [
    { top: "12%", left: "5%", rotate: -8, scale: 0.9 },
    { top: "20%", right: "8%", rotate: 6, scale: 0.95 },
    { top: "45%", left: "3%", rotate: -5, scale: 0.85 },
    { top: "55%", right: "5%", rotate: 8, scale: 0.9 },
    { bottom: "15%", left: "10%", rotate: -10, scale: 0.88 },
    { bottom: "18%", right: "12%", rotate: 5, scale: 0.92 },
  ];

  return (
    <>
      {technologies.map((tech, index) => {
        const position = positions[index % positions.length];
        const isActive = index === activeIndex;

        const { rotate, scale, ...positionStyles } = position;
        
        return (
          <div
            key={tech.label}
            className={`absolute group transition-all duration-700 ${
              isActive ? "z-10" : "z-0"
            }`}
            style={{
              ...positionStyles,
              transform: `
                rotate(${rotate}deg) 
                scale(${isActive ? 1 : scale})
                translateZ(${isActive ? "50px" : "0"})
              `,
              opacity: isActive ? 1 : 0.3,
            }}
          >
            <div
              className={`relative p-6 rounded-2xl backdrop-blur-xl border transition-all duration-700 ${
                isActive
                  ? "bg-background/90 border-primary/50 shadow-2xl shadow-primary/30"
                  : "bg-background/40 border-border/30 shadow-lg"
              }`}
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
              />

              <div className="relative flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${tech.gradient} shadow-lg ${
                    isActive ? "animate-pulse" : ""
                  }`}
                >
                  <tech.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg text-foreground mb-1">
                    {tech.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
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
