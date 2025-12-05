import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Check, Cpu, Bot, Mic, Brain, Sparkles, Code2, FileText, GitBranch, TestTube, GraduationCap } from 'lucide-react';

const aiSolutions = [
  {
    icon: Bot,
    title: 'Agentic AI Systems',
    description: 'Autonomous agents that execute complex multi-step workflows',
  },
  {
    icon: Mic,
    title: 'Voice AI Integration',
    description: 'Conversational AI (Vapi, Bland AI, ElevenLabs)',
  },
  {
    icon: Brain,
    title: 'Custom LLM Applications',
    description: 'OpenAI, Anthropic Claude, Google Gemini',
  },
  {
    icon: Sparkles,
    title: 'Intelligent Automation',
    description: 'AI-powered decision-making',
  },
  {
    icon: Cpu,
    title: 'RAG & Knowledge Systems',
    description: 'Vector databases and semantic search',
  },
];

const aiDelivery = [
  {
    icon: Code2,
    title: 'AI-Assisted Development',
    description: 'Automated code generation, testing',
  },
  {
    icon: FileText,
    title: 'Intelligent Documentation',
    description: 'AI creates user stories, specs',
  },
  {
    icon: GitBranch,
    title: 'Smart Code Review',
    description: 'Real-time suggestions, optimization',
  },
  {
    icon: TestTube,
    title: 'Automated Testing',
    description: 'AI reduces manual testing by 60%',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description: 'AI improves with every project',
  },
];

export function AIFirstDelivery() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="ai-first"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-ai-first"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span className="relative inline-block">
              AI-First Delivery
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-primary rounded-full" />
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">Our Competitive Advantage</p>
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left Column - AI Solutions */}
          <div
            className={`p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              AI Solutions We Build
            </h3>
            <div className="space-y-4">
              {aiSolutions.map((item, index) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                  data-testid={`ai-solution-${index}`}
                >
                  <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-foreground">{item.title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - AI-Powered Delivery */}
          <div
            className={`p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-amber-500/5 to-amber-500/10 border border-amber-500/20 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-500/10">
                <Sparkles className="h-6 w-6 text-amber-500" />
              </div>
              AI-Powered Delivery
            </h3>
            <div className="space-y-4">
              {aiDelivery.map((item, index) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                  data-testid={`ai-delivery-${index}`}
                >
                  <div className="flex-shrink-0 p-2 rounded-lg bg-amber-500/10">
                    <item.icon className="h-5 w-5 text-amber-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Check className="h-4 w-4 text-amber-500" />
                      <span className="font-semibold text-foreground">{item.title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div
          className={`grid md:grid-cols-2 gap-4 lg:gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-lg font-semibold text-foreground">
              <span className="text-primary">Result:</span> Enterprise-grade AI solutions
              delivered in weeks, not months
            </p>
          </div>
          <div className="p-6 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-lg font-semibold text-foreground">
              <span className="text-amber-500">Result:</span> 40-50% faster implementation
              with 30% higher accuracy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
