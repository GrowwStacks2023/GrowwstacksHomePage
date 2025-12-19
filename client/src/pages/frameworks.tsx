import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { 
  Target, Share2, Headphones, Database, ArrowRight, 
  CheckCircle2, Sparkles, Zap, TrendingUp, Users,
  MessageSquare, BarChart3, Globe, Clock
} from 'lucide-react';

const frameworks = [
  {
    id: 'lead-gen',
    title: 'AI-Powered Lead Generation Framework',
    description: 'Multi-channel lead capture and qualification system powered by AI',
    icon: Target,
    color: 'bg-blue-500',
    stats: [
      { label: 'Lead Quality Increase', value: '340%' },
      { label: 'Response Time', value: '<5 min' },
      { label: 'Conversion Rate', value: '+65%' },
    ],
    features: [
      'Multi-channel lead capture (Apollo.io, LinkedIn, Web forms)',
      'Intelligent lead scoring and qualification',
      'Automated follow-up sequences',
      'CRM integration and data enrichment',
      'Real-time lead routing and assignment',
      'AI-powered lead nurturing campaigns',
    ],
    techStack: ['Make.com', 'Apollo.io', 'OpenAI', 'Pipedrive', 'Slack'],
  },
  {
    id: 'social-media',
    title: 'Social Media Automation Framework',
    description: 'Comprehensive social media management and engagement automation',
    icon: Share2,
    color: 'bg-purple-500',
    stats: [
      { label: 'Content Output', value: '10x' },
      { label: 'Engagement Rate', value: '+180%' },
      { label: 'Time Saved', value: '20hrs/week' },
    ],
    features: [
      'AI-powered content scheduling and distribution',
      'Multi-platform engagement automation',
      'Sentiment analysis and response routing',
      'Comprehensive analytics and reporting',
      'Influencer identification and outreach',
      'Brand monitoring and alerts',
    ],
    techStack: ['Make.com', 'Buffer', 'OpenAI', 'Airtable', 'Zapier'],
  },
  {
    id: 'voice-ai',
    title: 'Voice AI Customer Service Framework',
    description: '24/7 intelligent voice agent for customer support and sales',
    icon: Headphones,
    color: 'bg-green-500',
    stats: [
      { label: 'Call Resolution', value: '85%' },
      { label: 'Availability', value: '24/7' },
      { label: 'Cost Reduction', value: '70%' },
    ],
    features: [
      'Advanced IVR and call routing setup',
      'Natural language understanding and processing',
      'Seamless CRM integration',
      'Real-time transcription and analytics',
      'Escalation management and human handoff',
      'Multi-language support',
    ],
    techStack: ['VAPI', 'ElevenLabs', 'OpenAI', 'Twilio', 'GoHighLevel'],
  },
  {
    id: 'rag-knowledge',
    title: 'RAG-Powered Knowledge Management',
    description: 'Enterprise knowledge base with AI-powered retrieval and generation',
    icon: Database,
    color: 'bg-orange-500',
    stats: [
      { label: 'Query Accuracy', value: '95%' },
      { label: 'Search Speed', value: '<1 sec' },
      { label: 'Knowledge Coverage', value: '100%' },
    ],
    features: [
      'Automated document ingestion pipeline',
      'Vector database setup and optimization',
      'Semantic search implementation',
      'Context-aware response generation',
      'Multi-format document support',
      'Continuous learning and updates',
    ],
    techStack: ['Pinecone', 'OpenAI', 'LangChain', 'Make.com', 'Supabase'],
  },
];

export default function FrameworksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20" data-testid="page-frameworks">
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="outline" className="mb-4">
                <Zap className="w-3 h-3 mr-1" />
                Proprietary Frameworks
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="heading-frameworks">
                Growwstacks Automation Frameworks
              </h1>
              <p className="text-xl text-muted-foreground">
                Battle-tested automation frameworks developed from 2000+ successful implementations. 
                Ready to deploy and customize for your business.
              </p>
            </div>

            <div className="space-y-20">
              {frameworks.map((framework, index) => (
                <div 
                  key={framework.id}
                  className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center`}
                  data-testid={`section-framework-${framework.id}`}
                >
                  <div className="flex-1 w-full">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-lg ${framework.color} flex items-center justify-center`}>
                        <framework.icon className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-2xl lg:text-3xl font-bold">{framework.title}</h2>
                    </div>
                    <p className="text-lg text-muted-foreground mb-6">{framework.description}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {framework.stats.map((stat) => (
                        <div key={stat.label} className="text-center p-3 bg-card rounded-lg border">
                          <div className="text-2xl font-bold text-primary">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {framework.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 w-full">
                    <Card className="p-6">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary" />
                        Key Features
                      </h3>
                      <ul className="space-y-3">
                        {framework.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Card className="inline-block p-8 bg-primary/5 border-primary/20">
                <h3 className="text-2xl font-bold mb-4">Deploy a Framework for Your Business</h3>
                <p className="text-muted-foreground mb-6 max-w-xl">
                  Our frameworks are customizable to your specific needs and can be deployed within weeks.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" data-testid="button-frameworks-contact">
                      Schedule a Demo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/case-studies">
                    <Button size="lg" variant="outline" data-testid="button-frameworks-case-studies">
                      See Results
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
