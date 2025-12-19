import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Database, 
  Link2, 
  Brain,
  FileSearch,
  Layers,
  Plug,
  Server,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';

import ragImage from '@assets/generated_images/rag_knowledge_database_visualization.png';
import mcpImage from '@assets/generated_images/mcp_protocol_connectivity_visualization.png';

const ragFeatures = [
  {
    icon: Database,
    title: 'Knowledge Base Integration',
    description: 'Connect your documents, PDFs, wikis, and databases for AI to reference',
  },
  {
    icon: FileSearch,
    title: 'Semantic Search',
    description: 'AI understands context and meaning, not just keywords',
  },
  {
    icon: Brain,
    title: 'Contextual Responses',
    description: 'Answers grounded in your actual business data and documentation',
  },
  {
    icon: Shield,
    title: 'Data Privacy',
    description: 'Your data stays secure with enterprise-grade encryption',
  },
];

const mcpFeatures = [
  {
    icon: Plug,
    title: 'Universal Connectivity',
    description: 'Connect AI to any tool, API, or data source through standardized protocols',
  },
  {
    icon: Layers,
    title: 'Multi-Tool Orchestration',
    description: 'AI agents coordinate across multiple systems seamlessly',
  },
  {
    icon: Server,
    title: 'Real-Time Data Access',
    description: 'Always up-to-date information from live business systems',
  },
  {
    icon: Zap,
    title: 'Action Execution',
    description: 'AI doesn\'t just analyze - it takes actions in your tools',
  },
];

const useCases = [
  {
    title: 'Customer Support Bot',
    description: 'RAG-powered chatbot that answers questions using your product docs, FAQs, and ticket history',
    tags: ['RAG', 'Chatbot', 'Knowledge Base'],
  },
  {
    title: 'Sales Intelligence Agent',
    description: 'MCP-connected agent that pulls CRM data, enriches leads, and updates records automatically',
    tags: ['MCP', 'CRM', 'Agentic AI'],
  },
  {
    title: 'Document Q&A System',
    description: 'Ask questions about contracts, policies, or reports and get cited answers',
    tags: ['RAG', 'Document AI', 'Search'],
  },
  {
    title: 'Workflow Automation',
    description: 'AI agent that orchestrates tasks across Slack, Email, CRM, and project tools',
    tags: ['MCP', 'Integration', 'Agentic AI'],
  },
];

export function RagMcpSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="rag-mcp"
      className="py-20 lg:py-28 section-mint"
      data-testid="section-rag-mcp"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1">
            <Brain className="h-3 w-3 mr-1" />
            Advanced AI Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            RAG & MCP Integration
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Supercharge your AI with Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP) 
            for intelligent, context-aware automation.
          </p>
        </div>

        {/* Two Column Features */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* RAG Column */}
          <Card
            className={`overflow-hidden transition-all duration-700 bg-card dark:bg-slate-900/80 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Background image header */}
            <div className="relative h-32 overflow-hidden">
              <img 
                src={ragImage} 
                alt="RAG visualization"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card dark:from-slate-900/80 via-transparent to-transparent" />
            </div>
            <div className="p-6 lg:p-8 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
                  <Database className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    RAG (Retrieval-Augmented Generation)
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    AI powered by your business knowledge
                  </p>
                </div>
              </div>
            </div>
            <CardContent className="p-6 lg:p-8">
              <div className="space-y-4">
                {ragFeatures.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 p-2 rounded-lg bg-blue-500/10 h-fit">
                      <feature.icon className="h-4 w-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{feature.title}</p>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* MCP Column */}
          <Card
            className={`overflow-hidden transition-all duration-700 bg-card dark:bg-slate-900/80 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Background image header */}
            <div className="relative h-32 overflow-hidden">
              <img 
                src={mcpImage} 
                alt="MCP visualization"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card dark:from-slate-900/80 via-transparent to-transparent" />
            </div>
            <div className="p-6 lg:p-8 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30">
                  <Link2 className="h-6 w-6 text-purple-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    MCP (Model Context Protocol)
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    AI connected to your entire stack
                  </p>
                </div>
              </div>
            </div>
            <CardContent className="p-6 lg:p-8">
              <div className="space-y-4">
                {mcpFeatures.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 p-2 rounded-lg bg-purple-500/10 h-fit">
                      <feature.icon className="h-4 w-4 text-purple-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{feature.title}</p>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Use Cases */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-8">
            What You Can Build
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map((useCase, index) => (
              <Card key={index} className="card-hover-lift">
                <CardContent className="p-5">
                  <h4 className="font-semibold text-foreground mb-2">{useCase.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {useCase.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
