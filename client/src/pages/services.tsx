import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { 
  Bot, Mic, MessageSquare, Database, Workflow, Zap, 
  BarChart3, ShoppingCart, FileText, Mail, Calendar, 
  ArrowRight, Sparkles, Brain, Globe, Users
} from 'lucide-react';

const serviceCategories = [
  {
    title: 'AI & Intelligent Automation',
    description: 'Cutting-edge AI solutions that transform how your business operates',
    icon: Brain,
    services: [
      { name: 'Agentic AI Development', description: 'Autonomous AI agents for complex business processes' },
      { name: 'Voice AI Agents', description: 'VAPI and ElevenLabs-powered conversational AI' },
      { name: 'Chatbot Development', description: 'WhatsApp, Telegram, Slack integrations' },
      { name: 'RAG Implementation', description: 'Custom knowledge base AI systems' },
      { name: 'MCP Integration', description: 'Advanced multi-model AI orchestration' },
      { name: 'AI Workflow Orchestration', description: 'Intelligent process automation' },
    ],
  },
  {
    title: 'Automation Platform Integration',
    description: 'Expert integration with leading automation platforms',
    icon: Workflow,
    badge: 'Make.com Platinum Partner',
    services: [
      { name: 'Make.com Automation', description: 'Complex workflow automation at scale' },
      { name: 'n8n Workflows', description: 'Self-hosted automation solutions' },
      { name: 'Zapier Integration', description: 'Quick app connections and triggers' },
      { name: 'Custom API Development', description: 'Bespoke integration solutions' },
    ],
  },
  {
    title: 'CRM & Sales Automation',
    description: 'Streamline your sales pipeline and customer relationships',
    icon: Users,
    services: [
      { name: 'GoHighLevel Setup', description: 'Complete CRM and marketing automation' },
      { name: 'Pipedrive Integration', description: 'Sales pipeline optimization' },
      { name: 'Zoho CRM Automation', description: 'Enterprise CRM workflows' },
      { name: 'HubSpot Integration', description: 'Marketing and sales alignment' },
    ],
  },
  {
    title: 'E-commerce Automation',
    description: 'Scale your online business with intelligent automation',
    icon: ShoppingCart,
    services: [
      { name: 'Amazon SP-API Integration', description: 'FBA shipment and inventory automation' },
      { name: 'Shopify Automation', description: 'Order processing and fulfillment' },
      { name: 'Multi-channel Management', description: 'Unified inventory across platforms' },
      { name: 'Order Processing', description: 'Automated order lifecycle management' },
    ],
  },
  {
    title: 'Data & Integration Services',
    description: 'Connect and synchronize your business data seamlessly',
    icon: Database,
    services: [
      { name: 'Google Sheets Automation', description: 'Spreadsheet-based workflows' },
      { name: 'Airtable Workflows', description: 'Database automation solutions' },
      { name: 'Database Integration', description: 'SQL and NoSQL connections' },
      { name: 'Real-time Data Sync', description: 'Live data synchronization' },
    ],
  },
  {
    title: 'Business Process Automation',
    description: 'Automate repetitive tasks and optimize operations',
    icon: FileText,
    services: [
      { name: 'Document Processing', description: 'AI-powered document handling' },
      { name: 'Email Marketing Automation', description: 'Personalized campaign automation' },
      { name: 'Meeting & Scheduling', description: 'Calendar and booking automation' },
      { name: 'Reporting & Analytics', description: 'Automated business intelligence' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20" data-testid="page-services">
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="outline" className="mb-4">
                <Sparkles className="w-3 h-3 mr-1" />
                Our Services
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="heading-services">
                AI-Powered Automation Services
              </h1>
              <p className="text-xl text-muted-foreground">
                Transform your business with our comprehensive suite of AI and automation solutions. 
                From intelligent chatbots to enterprise workflow automation.
              </p>
            </div>

            <div className="space-y-16">
              {serviceCategories.map((category, categoryIndex) => (
                <div key={category.title} data-testid={`section-service-category-${categoryIndex}`}>
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{category.title}</h2>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                    {category.badge && (
                      <Badge className="bg-primary text-primary-foreground">
                        {category.badge}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {category.services.map((service, serviceIndex) => (
                      <Card 
                        key={service.name} 
                        className="hover-elevate"
                        data-testid={`card-service-${categoryIndex}-${serviceIndex}`}
                      >
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>{service.description}</CardDescription>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Card className="inline-block p-8 bg-primary/5 border-primary/20">
                <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl">
                  Let's discuss how our AI and automation services can transform your business operations.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" data-testid="button-services-contact">
                      Book a Consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/case-studies">
                    <Button size="lg" variant="outline" data-testid="button-services-case-studies">
                      View Case Studies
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
