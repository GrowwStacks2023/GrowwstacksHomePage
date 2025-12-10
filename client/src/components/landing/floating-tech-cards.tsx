import { useState, useEffect } from "react";
import {
  MessageSquare,
  Brain,
  Database,
  Bot,
  Code,
  Network,
  Cpu,
  Workflow,
  Sparkles,
  Layers,
} from "lucide-react";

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
  {
    icon: Cpu,
    label: "ML Models",
    subtitle: "Custom Training",
    gradient: "from-rose-500 via-pink-500 to-rose-600",
  },
  {
    icon: Workflow,
    label: "Automation",
    subtitle: "End-to-End Flows",
    gradient: "from-teal-500 via-cyan-500 to-teal-600",
  },
  {
    icon: Sparkles,
    label: "GPT Integration",
    subtitle: "Language Models",
    gradient: "from-violet-500 via-purple-500 to-violet-600",
  },
  {
    icon: Layers,
    label: "Data Pipelines",
    subtitle: "ETL Processing",
    gradient: "from-sky-500 via-blue-500 to-sky-600",
  },
];

// Uneven positions scattered across the page - both left and right sides
const cardPositions = [
  // Left side - scattered unevenly
  { top: "8%", left: "15px", rotateVal: -12, scaleVal: 0.82 },
  { top: "18%", left: "45px", rotateVal: 7, scaleVal: 0.78 },
  { top: "32%", left: "20px", rotateVal: -5, scaleVal: 0.85 },
  { top: "48%", left: "55px", rotateVal: 9, scaleVal: 0.75 },
  { top: "62%", left: "25px", rotateVal: -8, scaleVal: 0.8 },
  { top: "76%", left: "40px", rotateVal: 6, scaleVal: 0.77 },
  { top: "88%", left: "18px", rotateVal: -10, scaleVal: 0.83 },
  // Right side - scattered unevenly
  { top: "5%", right: "25px", rotateVal: 10, scaleVal: 0.8 },
  { top: "15%", right: "50px", rotateVal: -6, scaleVal: 0.76 },
  { top: "28%", right: "20px", rotateVal: 8, scaleVal: 0.84 },
  { top: "42%", right: "45px", rotateVal: -9, scaleVal: 0.78 },
  { top: "55%", right: "30px", rotateVal: 7, scaleVal: 0.81 },
  { top: "68%", right: "55px", rotateVal: -7, scaleVal: 0.75 },
  { top: "80%", right: "22px", rotateVal: 11, scaleVal: 0.79 },
  { top: "92%", right: "40px", rotateVal: -5, scaleVal: 0.82 },
];

export function FloatingTechCards() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % aiTechnologies.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Create multiple instances of cards throughout the page
  const allCards = [
    ...aiTechnologies,
    ...aiTechnologies.slice(0, 5), // Add 5 more for total of 15 cards
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] hidden xl:block overflow-hidden">
      {allCards.map((tech, index) => {
        const position = cardPositions[index % cardPositions.length];
        const isActive = index % aiTechnologies.length === activeCardIndex;
        const { rotateVal, scaleVal, ...positionStyles } = position;
        const isLeftSide = 'left' in position;

        return (
          <div
            key={`${tech.label}-${index}`}
            className={`absolute group transition-all duration-1000 ${
              isActive ? "z-10" : "z-0"
            }`}
            style={{
              ...positionStyles,
              transform: `
                rotate(${rotateVal}deg) 
                scale(${isActive ? 0.95 : scaleVal})
              `,
              opacity: isActive ? 0.75 : 0.2,
            }}
          >
            {/* Trail/fade effect - multiple shadows behind the card */}
            <div 
              className="absolute inset-0 rounded-xl bg-card/15 border border-border/5"
              style={{
                transform: `translate(${isLeftSide ? '-10px' : '10px'}, 5px)`,
                opacity: 0.25,
              }}
            />
            <div 
              className="absolute inset-0 rounded-xl bg-card/10 border border-border/5"
              style={{
                transform: `translate(${isLeftSide ? '-20px' : '20px'}, 10px)`,
                opacity: 0.12,
              }}
            />
            
            {/* Main card */}
            <div
              className={`relative p-3 rounded-xl backdrop-blur-sm border transition-all duration-1000 ${
                isActive
                  ? "bg-card/70 border-primary/25 shadow-lg shadow-primary/10"
                  : "bg-card/30 border-border/15 shadow-sm"
              }`}
            >
              <div className="relative flex items-center gap-2.5">
                <div
                  className={`p-2 rounded-lg bg-gradient-to-br ${tech.gradient} shadow-sm ${
                    isActive ? "animate-pulse" : ""
                  }`}
                  style={{ opacity: isActive ? 0.9 : 0.5 }}
                >
                  <tech.icon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-xs text-foreground/70">
                    {tech.label}
                  </div>
                  <div className="text-[10px] text-muted-foreground/60">
                    {tech.subtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
