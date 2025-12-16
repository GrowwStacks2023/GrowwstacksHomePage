import { useState, useEffect, useRef } from "react";
import {
  Brain,
  MessageSquare,
  Mic,
  Database,
  Workflow,
  Sparkles,
  Zap,
  ArrowRight,
  Bot,
  FileSearch,
  Volume2,
  Send,
} from "lucide-react";

interface AgentSlide {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  particles: string;
  description: string;
}

const agentSlides: AgentSlide[] = [
  {
    id: 0,
    title: "RAG Agents",
    subtitle: "Knowledge-Powered AI",
    icon: FileSearch,
    color: "from-violet-500 to-purple-600",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    particles: "bg-violet-400",
    description: "Retrieve & generate answers from your data",
  },
  {
    id: 1,
    title: "AI Chatbots",
    subtitle: "24/7 Customer Support",
    icon: MessageSquare,
    color: "from-cyan-500 to-blue-600",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    particles: "bg-cyan-400",
    description: "Intelligent conversations that convert",
  },
  {
    id: 2,
    title: "Voice AI Agents",
    subtitle: "Natural Speech Interface",
    icon: Mic,
    color: "from-rose-500 to-pink-600",
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    particles: "bg-rose-400",
    description: "Human-like voice interactions at scale",
  },
  {
    id: 3,
    title: "Workflow Agents",
    subtitle: "Process Automation",
    icon: Workflow,
    color: "from-amber-500 to-orange-600",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    particles: "bg-amber-400",
    description: "Automate complex business processes",
  },
  {
    id: 4,
    title: "Data Agents",
    subtitle: "Analytics & Insights",
    icon: Database,
    color: "from-emerald-500 to-green-600",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    particles: "bg-emerald-400",
    description: "Transform data into actionable insights",
  },
];

export function AIAgentsShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % agentSlides.length);
        setIsTransitioning(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);
    return () => container?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const currentSlide = agentSlides[activeSlide];
  const IconComponent = currentSlide.icon;

  return (
    <>
      <style>{`
        @keyframes float-up {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) scale(1.1);
            opacity: 1;
          }
        }

        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(80px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(80px) rotate(-360deg);
          }
        }

        @keyframes orbit-reverse {
          from {
            transform: rotate(360deg) translateX(60px) rotate(-360deg);
          }
          to {
            transform: rotate(0deg) translateX(60px) rotate(0deg);
          }
        }

        @keyframes data-flow {
          0% {
            transform: translateY(100%) scale(0);
            opacity: 0;
          }
          50% {
            transform: translateY(0%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-100%) scale(0);
            opacity: 0;
          }
        }

        @keyframes typing {
          0%, 100% { width: 0; }
          50% { width: 100%; }
        }

        @keyframes voice-wave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .orbit-particle {
          animation: orbit 8s linear infinite;
        }

        .orbit-particle-reverse {
          animation: orbit-reverse 6s linear infinite;
        }

        .voice-bar {
          animation: voice-wave 0.5s ease-in-out infinite;
        }

        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
      `}</style>

      <div
        ref={containerRef}
        className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-white/10 shadow-2xl"
      >
        {/* Dynamic background gradient based on active slide */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${currentSlide.gradient} transition-all duration-700`}
        />

        {/* Mouse follow spotlight */}
        <div
          className="absolute inset-0 opacity-30 transition-all duration-300"
          style={{
            background: `radial-gradient(circle 200px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, hsl(var(--primary) / 0.3) 0%, transparent 100%)`,
          }}
        />

        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating particles */}
        <FloatingParticlesAnimation color={currentSlide.particles} />

        {/* Main content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
          {/* Agent-specific animation */}
          <div
            className={`relative transition-all duration-500 ${
              isTransitioning ? "scale-90 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {/* Central icon with animated rings */}
            <div className="relative mb-6">
              {/* Outer pulsing ring */}
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${currentSlide.color} opacity-20`}
                style={{
                  animation: "pulse-ring 2s ease-out infinite",
                  width: "160px",
                  height: "160px",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${currentSlide.color} opacity-30`}
                style={{
                  animation: "pulse-ring 2s ease-out infinite",
                  animationDelay: "0.5s",
                  width: "160px",
                  height: "160px",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />

              {/* Icon container */}
              <div
                className={`relative w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${currentSlide.color} p-0.5 shadow-2xl`}
              >
                <div className="w-full h-full rounded-2xl bg-slate-900/90 flex items-center justify-center backdrop-blur-sm">
                  <IconComponent className="w-12 h-12 text-white" />
                </div>

                {/* Shimmer effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    style={{ animation: "shimmer 3s ease-in-out infinite" }}
                  />
                </div>
              </div>

              {/* Orbiting elements */}
              <OrbitingElements activeSlide={activeSlide} />
            </div>

            {/* Title and subtitle */}
            <div className="text-center mb-4">
              <h3
                className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${currentSlide.color} bg-clip-text text-transparent mb-2`}
              >
                {currentSlide.title}
              </h3>
              <p className="text-white/70 text-sm font-medium tracking-wide uppercase">
                {currentSlide.subtitle}
              </p>
            </div>

            {/* Agent-specific micro animation */}
            <AgentMicroAnimation
              activeSlide={activeSlide}
              color={currentSlide.color}
            />

            {/* Description */}
            <p className="text-white/50 text-sm text-center max-w-xs mx-auto mt-4">
              {currentSlide.description}
            </p>
          </div>
        </div>

        {/* Navigation dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {agentSlides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setActiveSlide(index);
                  setIsTransitioning(false);
                }, 300);
              }}
              className={`relative h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            >
              {activeSlide === index && (
                <div
                  className="absolute inset-0 rounded-full bg-white/50"
                  style={{ animation: "pulse-ring 2s ease-out infinite" }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Corner decorations */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-white/50">
            AI Agents Suite
          </span>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-white/30" />
          <span className="text-xs text-white/30">Powered by AI</span>
        </div>
      </div>
    </>
  );
}

function FloatingParticlesAnimation({ color }: { color: string }) {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${10 + Math.random() * 80}%`,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 2 + Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${color} opacity-40`}
          style={{
            left: particle.left,
            bottom: "-10%",
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float-up ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function OrbitingElements({ activeSlide }: { activeSlide: number }) {
  const orbitIcons = [
    [Database, Brain, Zap], // RAG
    [Send, Bot, MessageSquare], // Chatbot
    [Volume2, Mic, Sparkles], // Voice
    [ArrowRight, Workflow, Zap], // Workflow
    [Brain, Database, Sparkles], // Data
  ];

  const icons = orbitIcons[activeSlide];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Outer orbit */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: "160px", height: "160px" }}
      >
        {icons.map((Icon, index) => (
          <div
            key={index}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              animation: `orbit ${8 + index * 2}s linear infinite`,
              animationDelay: `${index * -2.5}s`,
            }}
          >
            <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
              <Icon className="w-3 h-3 text-white/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentMicroAnimation({
  activeSlide,
  color,
}: {
  activeSlide: number;
  color: string;
}) {
  // Different micro-animations for each agent type
  switch (activeSlide) {
    case 0: // RAG - Data retrieval animation
      return (
        <div className="flex items-center justify-center gap-1 h-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-1.5 rounded-full bg-gradient-to-t ${color}`}
              style={{
                animation: "data-flow 1.5s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
                height: `${12 + Math.random() * 16}px`,
              }}
            />
          ))}
        </div>
      );

    case 1: // Chatbot - Typing animation
      return (
        <div className="flex items-center justify-center gap-2 h-8">
          <div className="px-4 py-2 rounded-full bg-white/10 border border-white/20">
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/70"
                  style={{
                    animation: "float-up 1s ease-in-out infinite",
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 2: // Voice - Sound wave animation
      return (
        <div className="flex items-center justify-center gap-0.5 h-8">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className={`w-1 rounded-full bg-gradient-to-t ${color} voice-bar`}
              style={{
                animationDelay: `${i * 0.1}s`,
                height: "24px",
                transformOrigin: "center",
              }}
            />
          ))}
        </div>
      );

    case 3: // Workflow - Process flow animation
      return (
        <div className="flex items-center justify-center gap-2 h-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded bg-gradient-to-br ${color}`}
                style={{
                  animation: "float-up 2s ease-in-out infinite",
                  animationDelay: `${i * 0.3}s`,
                }}
              />
              {i < 2 && (
                <ArrowRight
                  className="w-3 h-3 text-white/30"
                  style={{
                    animation: "float-up 2s ease-in-out infinite",
                    animationDelay: `${i * 0.3 + 0.15}s`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      );

    case 4: // Data - Analytics animation
      return (
        <div className="flex items-end justify-center gap-1 h-8">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`w-2 rounded-t bg-gradient-to-t ${color}`}
              style={{
                animation: "voice-wave 1s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
                height: `${8 + i * 3}px`,
                transformOrigin: "bottom",
              }}
            />
          ))}
        </div>
      );

    default:
      return null;
  }
}

export default AIAgentsShowcase;
