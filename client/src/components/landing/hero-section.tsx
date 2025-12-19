import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Brain,
  Database,
  Bot,
  Network,
  Sparkles,
  TrendingUp,
  Settings,
  BarChart3,
  MessageSquare,
  Shield,
  Layers,
  Server,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
    <>
      <style>{`
        @keyframes float-orb-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.05);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.95);
          }
        }

        @keyframes float-orb-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-40px, 30px) scale(1.08);
          }
          66% {
            transform: translate(25px, -25px) scale(0.92);
          }
        }

        @keyframes float-orb-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(35px, 35px) scale(0.95);
          }
          66% {
            transform: translate(-30px, -20px) scale(1.05);
          }
        }

        @keyframes float-orb-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-25px, -35px) scale(1.03);
          }
          66% {
            transform: translate(40px, 15px) scale(0.97);
          }
        }

        @keyframes float-orb-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(20px, 40px) scale(0.93);
          }
          66% {
            transform: translate(-35px, -30px) scale(1.07);
          }
        }

        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-50px) translateX(20px) scale(1.2);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-100px) translateX(-15px) scale(0.8);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-50px) translateX(30px) scale(1.1);
            opacity: 0.5;
          }
        }

        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(80px, 80px);
          }
        }

        @keyframes animate-pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        @keyframes animate-float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        @keyframes animate-float-delayed {
          0%, 100% {
            transform: translateY(0) translateX(-50%) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) translateX(-50%) rotate(-2deg);
          }
        }

        @keyframes animate-gradient-x {
          0%, 100% {
            background-position: 0% 50%;
            background-size: 200% 200%;
          }
          50% {
            background-position: 100% 50%;
            background-size: 200% 200%;
          }
        }

        .animate-pulse-slow {
          animation: animate-pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-float-slow {
          animation: animate-float-slow 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: animate-float-delayed 5s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        .animate-gradient-x {
          animation: animate-gradient-x 8s ease infinite;
        }
      `}</style>

      <section
        ref={sectionRef}
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0"
        data-testid="section-hero"
      >
        {/* Enhanced Premium Background */}
        <EnhancedPremiumBackground
          mousePosition={mousePosition}
          mounted={mounted}
        />

        {/* Floating Particles */}
        <FloatingParticles mounted={mounted} />

        <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div
            ref={ref}
            className="max-w-3xl mx-auto text-center lg:text-left lg:max-w-none lg:mx-0"
          >
            {/* Left Side - Text Content */}
            <div
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              {/* Premium Partner Badge with glow */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/40 mb-8 shadow-lg shadow-primary/20 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <Zap className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Platinum Partners with Make.com
                </span>
                <Sparkles className="h-3 w-3 text-primary/70 animate-pulse" />
              </div>

              {/* Main Headline with gradient text */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 leading-[1.1] relative">
                <span className="block text-foreground mb-2">
                  We Transform Your
                </span>
                <span className="block text-foreground mb-2">
                  Business with
                </span>
                <span className="block">
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent animate-gradient-x">
                    AI
                  </span>
                  <span className="text-foreground"> & Automation</span>
                </span>
                {/* Decorative element */}
                <div className="absolute -left-4 top-1/2 w-1 h-20 bg-gradient-to-b from-primary/0 via-primary to-primary/0 rounded-full" />
              </h1>

              {/* Subheadline with better spacing */}
              <p className="text-lg lg:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
                Connecting businesses with intelligent automation through
                expertise, innovation, and results. We believe every company
                deserves operational excellence.
              </p>

              {/* CTA Buttons with premium styling */}
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="gap-2 px-8 py-6 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 relative overflow-hidden group"
                    data-testid="button-get-started"
                  >
                    <span className="relative z-10">Get Started</span>
                    <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 text-base font-semibold border-2 hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 hover:scale-105"
                    data-testid="button-view-results"
                  >
                    View Results
                    <TrendingUp className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {/* Premium Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 lg:gap-8">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 hover:scale-105">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="block font-bold text-foreground text-lg">
                      2000+
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      Automations
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 hover:scale-105">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="block font-bold text-foreground text-lg">
                      500+
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      Happy Clients
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Floating Tech Cards in Background White Spaces */}
        <FloatingTechCards mounted={mounted} />
      </section>
    </>
  );
}

function FloatingParticles({ mounted }: { mounted: boolean }) {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 20,
    size: 2 + Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full bg-primary/20 transition-opacity duration-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float-particle ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function EnhancedPremiumBackground({
  mousePosition,
  mounted,
}: {
  mousePosition: { x: number; y: number };
  mounted: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

      {/* Interactive mouse gradient */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-1000 ${
          mounted ? "opacity-40" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, hsl(var(--primary) / 0.15) 0%, transparent 100%)`,
          transition: "background 0.5s ease",
        }}
      />

      {/* Animated orbs with glow */}
      {[
        {
          size: 700,
          top: "-20%",
          left: "-15%",
          opacity: 0.15,
          duration: 25,
          color: "primary",
        },
        {
          size: 600,
          top: "30%",
          right: "-20%",
          opacity: 0.12,
          duration: 30,
          color: "primary",
        },
        {
          size: 500,
          bottom: "-15%",
          left: "20%",
          opacity: 0.1,
          duration: 35,
          color: "primary",
        },
        {
          size: 550,
          top: "50%",
          left: "5%",
          opacity: 0.08,
          duration: 28,
          color: "primary",
        },
        {
          size: 650,
          top: "5%",
          right: "10%",
          opacity: 0.11,
          duration: 32,
          color: "primary",
        },
      ].map((orb, i) => (
        <div
          key={i}
          className={`absolute rounded-full transition-opacity duration-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            background: `radial-gradient(circle, hsl(var(--${orb.color}) / ${orb.opacity}) 0%, transparent 70%)`,
            filter: "blur(80px)",
            animation: `float-orb-${i + 1} ${orb.duration}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}

      {/* Animated grid */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-1000 ${
          mounted ? "opacity-[0.03]" : "opacity-0"
        }`}
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary)) 1.5px, transparent 1.5px),
            linear-gradient(90deg, hsl(var(--primary)) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "80px 80px",
          animation: "grid-move 30s linear infinite",
        }}
      />

      {/* Glowing dots */}
      <svg
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          mounted ? "opacity-40" : "opacity-0"
        }`}
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="dotGradient">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop
              offset="100%"
              stopColor="hsl(var(--primary))"
              stopOpacity="0.3"
            />
          </radialGradient>
        </defs>
        {Array.from({ length: 25 }).map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 1200}
            cy={Math.random() * 800}
            r={Math.random() * 4 + 2}
            fill="url(#dotGradient)"
            filter="url(#glow)"
            className="animate-pulse-slow"
            style={{
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </svg>

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

function FloatingTechCards({ mounted }: { mounted: boolean }) {
  const [activeCard, setActiveCard] = useState(0);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  // Cards positioned unevenly in white spaces - more natural/random placement
  const cards = [
    {
      icon: Bot,
      label: "AI Agents",
      color: "from-violet-500 to-purple-600",
      x: "1%",
      y: "11%",
    },
    {
      icon: Database,
      label: "Data Flow",
      color: "from-cyan-500 to-blue-600",
      x: "86%",
      y: "8%",
    },
    {
      icon: Settings,
      label: "Automation",
      color: "from-amber-500 to-orange-600",
      x: "1%",
      y: "52%",
    },
    {
      icon: BarChart3,
      label: "Analytics",
      color: "from-emerald-500 to-green-600",
      x: "50%",
      y: "10%",
    },
    {
      icon: MessageSquare,
      label: "Chatbots",
      color: "from-rose-500 to-pink-600",
      x: "35%",
      y: "82%",
    },
    {
      icon: Shield,
      label: "Security",
      color: "from-indigo-500 to-blue-600",
      x: "89%",
      y: "55%",
    },
    {
      icon: Layers,
      label: "RAG Agents",
      color: "from-teal-500 to-cyan-600",
      x: "18%",
      y: "92%",
    },
    {
      icon: Server,
      label: "MCP Server",
      color: "from-slate-500 to-gray-600",
      x: "72%",
      y: "88%",
    },
  ];

  // Pop cards in one by one
  useEffect(() => {
    if (mounted) {
      cards.forEach((_, index) => {
        setTimeout(
          () => {
            setVisibleCards((prev) => [...prev, index]);
          },
          400 + index * 200,
        );
      });
    }
  }, [mounted]);

  // Cycle through highlighting cards
  useEffect(() => {
    if (visibleCards.length === cards.length) {
      const interval = setInterval(() => {
        setActiveCard((prev) => (prev + 1) % cards.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [visibleCards.length, cards.length]);

  return (
    <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden hidden lg:block">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        const isVisible = visibleCards.includes(index);
        const isActive = activeCard === index;

        return (
          <div
            key={index}
            className={`absolute transition-all duration-700 ease-out ${
              isVisible
                ? isActive
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-40 scale-100 translate-y-0"
                : "opacity-0 scale-50 translate-y-4"
            }`}
            style={{
              left: card.x,
              top: card.y,
              transitionDelay: `${index * 50}ms`,
            }}
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl backdrop-blur-md transition-all duration-500 ${
                isActive
                  ? "bg-card border-2 border-primary scale-110 shadow-2xl shadow-primary/40"
                  : "bg-card/60 border border-border/30 scale-100 shadow-lg"
              }`}
              style={{
                animation: isVisible
                  ? `float-gentle-${index % 3} ${12 + index * 2}s ease-in-out infinite`
                  : "none",
              }}
            >
              <div
                className={`p-2.5 rounded-xl bg-gradient-to-br ${card.color} transition-all duration-300 ${isActive ? "shadow-lg" : "shadow-sm opacity-70"}`}
              >
                <IconComponent
                  className={`h-5 w-5 text-white transition-transform duration-300 ${isActive ? "scale-110" : ""}`}
                />
              </div>
              <span
                className={`text-sm font-semibold transition-all duration-300 ${isActive ? "text-foreground" : "text-foreground/50"}`}
              >
                {card.label}
              </span>
              {isActive && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-lg shadow-primary/50" />
              )}
            </div>
          </div>
        );
      })}

      <style>{`
        @keyframes float-gentle-0 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(8px, -12px); }
        }
        @keyframes float-gentle-1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-10px, 8px); }
        }
        @keyframes float-gentle-2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(6px, 10px); }
        }
      `}</style>
    </div>
  );
}

