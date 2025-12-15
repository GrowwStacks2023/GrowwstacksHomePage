import { useState, useEffect, useRef } from "react";
import {
  Database,
  MessageSquare,
  Mic,
  Workflow,
  BarChart3,
} from "lucide-react";

const agentSlides = [
  {
    id: "rag",
    title: "RAG Agents",
    description: "Intelligent data retrieval & context-aware responses",
    icon: Database,
    gradient: "from-violet-500 to-purple-600",
    bgGlow: "bg-violet-500/20",
    ringColor: "border-violet-400/30",
    orbitColor: "bg-violet-400",
  },
  {
    id: "chatbot",
    title: "AI Chatbots",
    description: "24/7 customer engagement with human-like conversations",
    icon: MessageSquare,
    gradient: "from-cyan-500 to-blue-600",
    bgGlow: "bg-cyan-500/20",
    ringColor: "border-cyan-400/30",
    orbitColor: "bg-cyan-400",
  },
  {
    id: "voice",
    title: "Voice AI Agents",
    description: "Natural speech recognition & voice-powered automation",
    icon: Mic,
    gradient: "from-rose-500 to-pink-600",
    bgGlow: "bg-rose-500/20",
    ringColor: "border-rose-400/30",
    orbitColor: "bg-rose-400",
  },
  {
    id: "workflow",
    title: "Workflow Agents",
    description: "End-to-end process automation & orchestration",
    icon: Workflow,
    gradient: "from-amber-500 to-orange-600",
    bgGlow: "bg-amber-500/20",
    ringColor: "border-amber-400/30",
    orbitColor: "bg-amber-400",
  },
  {
    id: "data",
    title: "Data Agents",
    description: "Real-time analytics & intelligent insights",
    icon: BarChart3,
    gradient: "from-emerald-500 to-green-600",
    bgGlow: "bg-emerald-500/20",
    ringColor: "border-emerald-400/30",
    orbitColor: "bg-emerald-400",
  },
];

export function AIAgentsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % agentSlides.length);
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
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const activeSlide = agentSlides[activeIndex];
  const IconComponent = activeSlide.icon;

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-white/10"
      data-testid="ai-agents-showcase"
    >
      <style>{`
        @keyframes pulse-ring {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.1;
          }
        }
        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(60px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(60px) rotate(-360deg);
          }
        }
        @keyframes orbit-reverse {
          0% {
            transform: rotate(360deg) translateX(80px) rotate(-360deg);
          }
          100% {
            transform: rotate(0deg) translateX(80px) rotate(0deg);
          }
        }
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-200px) scale(0.5);
            opacity: 0;
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        @keyframes data-bar {
          0%, 100% {
            height: 20%;
          }
          50% {
            height: 80%;
          }
        }
        @keyframes typing-dot {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(-4px);
          }
        }
        @keyframes sound-wave {
          0%, 100% {
            height: 8px;
          }
          50% {
            height: 24px;
          }
        }
        @keyframes process-flow {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        @keyframes chart-grow {
          0% {
            transform: scaleY(0);
          }
          100% {
            transform: scaleY(1);
          }
        }
      `}</style>
      {/* Mouse-follow spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 200px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255,255,255,0.05), transparent)`,
        }}
      />
      {/* Background glow for active slide */}
      <div
        className={`absolute inset-0 ${activeSlide.bgGlow} blur-3xl transition-all duration-700`}
        style={{
          opacity: 0.4,
        }}
      />
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 rounded-full ${activeSlide.orbitColor}`}
            style={{
              left: `${10 + Math.random() * 80}%`,
              bottom: "-10px",
              animation: `float-up ${6 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 bg-[#23252f00]">
        {/* Pulsing rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`absolute w-40 h-40 rounded-full border-2 ${activeSlide.ringColor}`}
            style={{ animation: "pulse-ring 3s ease-in-out infinite" }}
          />
          <div
            className={`absolute w-56 h-56 rounded-full border ${activeSlide.ringColor}`}
            style={{ animation: "pulse-ring 3s ease-in-out infinite 0.5s" }}
          />
          <div
            className={`absolute w-72 h-72 rounded-full border ${activeSlide.ringColor}`}
            style={{ animation: "pulse-ring 3s ease-in-out infinite 1s", opacity: 0.2 }}
          />
        </div>

        {/* Orbiting elements */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`absolute w-3 h-3 rounded-full ${activeSlide.orbitColor}`}
            style={{ animation: "orbit 8s linear infinite" }}
          />
          <div
            className={`absolute w-2 h-2 rounded-full ${activeSlide.orbitColor} opacity-60`}
            style={{ animation: "orbit-reverse 12s linear infinite" }}
          />
          <div
            className={`absolute w-2.5 h-2.5 rounded-full ${activeSlide.orbitColor} opacity-40`}
            style={{ animation: "orbit 15s linear infinite", animationDelay: "-5s" }}
          />
        </div>

        {/* Icon container with shimmer */}
        <div className="relative mb-6">
          <div
            className={`relative p-6 rounded-2xl bg-gradient-to-br ${activeSlide.gradient} shadow-2xl transition-all duration-500`}
            style={{
              boxShadow: `0 0 60px rgba(0,0,0,0.3), 0 0 100px ${activeSlide.bgGlow}`,
            }}
          >
            {/* Shimmer overlay */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                backgroundSize: "200% 100%",
                animation: "shimmer 3s linear infinite",
              }}
            />
            <IconComponent className="relative z-10 w-12 h-12 text-white" />
          </div>

          {/* Micro-animation for each agent type */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-1">
            {activeSlide.id === "rag" && (
              <>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-violet-400 rounded-full"
                    style={{
                      animation: `data-bar 1.5s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                      height: "12px",
                    }}
                  />
                ))}
              </>
            )}
            {activeSlide.id === "chatbot" && (
              <div className="flex gap-1 px-2 py-1 bg-cyan-900/50 rounded-full">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                    style={{
                      animation: `typing-dot 1.2s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            )}
            {activeSlide.id === "voice" && (
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-1 bg-rose-400 rounded-full"
                    style={{
                      animation: `sound-wave 0.8s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`,
                      height: "8px",
                    }}
                  />
                ))}
              </div>
            )}
            {activeSlide.id === "workflow" && (
              <div className="w-16 h-1 bg-amber-900/50 rounded-full overflow-hidden">
                <div
                  className="h-full w-4 bg-amber-400 rounded-full"
                  style={{ animation: "process-flow 2s ease-in-out infinite" }}
                />
              </div>
            )}
            {activeSlide.id === "data" && (
              <div className="flex items-end gap-0.5 h-4">
                {[0.6, 1, 0.4, 0.8, 0.5].map((height, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-emerald-400 rounded-sm origin-bottom"
                    style={{
                      height: `${height * 16}px`,
                      animation: `chart-grow 0.5s ease-out forwards`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Text content */}
        <div className="text-center transition-all duration-500">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {activeSlide.title}
          </h3>
          <p className="text-sm md:text-base text-gray-300 max-w-xs mx-auto">
            {activeSlide.description}
          </p>
        </div>

        {/* Navigation dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {agentSlides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? `w-6 bg-gradient-to-r ${slide.gradient}`
                  : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to ${slide.title}`}
              data-testid={`nav-dot-${slide.id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
