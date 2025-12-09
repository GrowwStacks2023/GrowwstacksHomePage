import { useState } from 'react';
import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { 
  ArrowRight, TrendingUp, Clock, DollarSign, Users,
  Building, ShoppingCart, Stethoscope, Briefcase, Plane,
  GraduationCap, Filter, Sparkles
} from 'lucide-react';

const industries = [
  { id: 'all', label: 'All Industries', icon: Building },
  { id: 'ecommerce', label: 'E-commerce', icon: ShoppingCart },
  { id: 'healthcare', label: 'Healthcare', icon: Stethoscope },
  { id: 'saas', label: 'SaaS', icon: Briefcase },
  { id: 'hospitality', label: 'Hospitality', icon: Plane },
  { id: 'education', label: 'Education', icon: GraduationCap },
];

const caseStudies = [
  {
    id: 1,
    title: 'Amazon FBA Shipment Automation',
    industry: 'ecommerce',
    client: 'Global E-commerce Retailer',
    challenge: 'Managing 5000+ SKUs across multiple Amazon marketplaces with manual shipment creation taking 40+ hours weekly.',
    solution: 'Implemented SP-API integration with Make.com for automated FBA shipment creation, inventory sync, and real-time tracking.',
    technologies: ['Make.com', 'Amazon SP-API', 'Airtable', 'Slack'],
    results: [
      { metric: '95%', label: 'Time Reduction' },
      { metric: '$180K', label: 'Annual Savings' },
      { metric: '99.9%', label: 'Accuracy Rate' },
    ],
    testimonial: 'Growwstacks transformed our Amazon operations. What took 40 hours now happens automatically.',
  },
  {
    id: 2,
    title: 'Voice AI for CDL Training',
    industry: 'education',
    client: 'National CDL Training Provider',
    challenge: 'High volume of inbound calls for course inquiries causing long wait times and missed leads.',
    solution: 'Deployed VAPI-powered voice AI agent to handle inquiries, schedule appointments, and qualify leads 24/7.',
    technologies: ['VAPI', 'OpenAI', 'GoHighLevel', 'Twilio'],
    results: [
      { metric: '340%', label: 'Lead Increase' },
      { metric: '24/7', label: 'Availability' },
      { metric: '85%', label: 'First-Call Resolution' },
    ],
    testimonial: 'Our AI receptionist handles more calls than our entire team did. The ROI was immediate.',
  },
  {
    id: 3,
    title: 'Dental Practice Voice AI',
    industry: 'healthcare',
    client: 'Multi-Location Dental Group',
    challenge: 'Missed calls during peak hours leading to lost appointments and frustrated patients.',
    solution: 'Voice AI receptionist for appointment booking, insurance verification, and patient intake.',
    technologies: ['VAPI', 'ElevenLabs', 'Practice Management API', 'Make.com'],
    results: [
      { metric: '60%', label: 'More Appointments' },
      { metric: '0', label: 'Missed Calls' },
      { metric: '70%', label: 'Cost Reduction' },
    ],
    testimonial: 'Patients love the instant response. Our front desk can now focus on in-office care.',
  },
  {
    id: 4,
    title: 'Multilingual Hotel Chatbot',
    industry: 'hospitality',
    client: 'Boutique Hotel Chain',
    challenge: 'International guests needed support in multiple languages. Staff struggled with after-hours inquiries.',
    solution: 'WhatsApp and Telegram chatbot with AI-powered multilingual support and booking integration.',
    technologies: ['WhatsApp API', 'OpenAI', 'Make.com', 'Booking System API'],
    results: [
      { metric: '12', label: 'Languages Supported' },
      { metric: '45%', label: 'Direct Bookings Up' },
      { metric: '4.9/5', label: 'Guest Satisfaction' },
    ],
    testimonial: 'Guests from around the world get instant help in their language. It has been a game-changer.',
  },
  {
    id: 5,
    title: 'SaaS Lead Generation Pipeline',
    industry: 'saas',
    client: 'B2B Software Company',
    challenge: 'SDR team spending 80% of time on research and data entry instead of selling.',
    solution: 'Apollo.io integration with AI-powered lead scoring, enrichment, and automated outreach sequences.',
    technologies: ['Apollo.io', 'Make.com', 'OpenAI', 'Pipedrive', 'Lemlist'],
    results: [
      { metric: '400%', label: 'More Qualified Leads' },
      { metric: '80%', label: 'Less Manual Work' },
      { metric: '3x', label: 'Pipeline Growth' },
    ],
    testimonial: 'Our SDRs now spend time closing deals, not researching prospects. Sales velocity tripled.',
  },
  {
    id: 6,
    title: 'E-commerce Voice Order System',
    industry: 'ecommerce',
    client: 'Direct-to-Consumer Brand',
    challenge: 'Older customer demographic preferred phone orders but call center costs were prohibitive.',
    solution: 'Voice AI agent for product information, order taking, and order status updates.',
    technologies: ['VAPI', 'Shopify API', 'OpenAI', 'Make.com'],
    results: [
      { metric: '35%', label: 'Phone Order Revenue' },
      { metric: '90%', label: 'Cost Reduction' },
      { metric: '92%', label: 'Customer Satisfaction' },
    ],
    testimonial: 'We can serve phone customers profitably now. The AI sounds so natural, customers prefer it.',
  },
  {
    id: 7,
    title: 'Financial Planning CRM Automation',
    industry: 'saas',
    client: 'Wealth Management Firm',
    challenge: 'Advisors overwhelmed with administrative tasks, compliance documentation, and client follow-ups.',
    solution: 'Complete CRM automation with document processing, compliance tracking, and client communication.',
    technologies: ['Pipedrive', 'Make.com', 'DocuSign', 'OpenAI', 'Slack'],
    results: [
      { metric: '15hrs', label: 'Weekly Time Saved' },
      { metric: '100%', label: 'Compliance Rate' },
      { metric: '40%', label: 'Client Growth' },
    ],
    testimonial: 'I focus on relationships now, not paperwork. The automation handles everything else.',
  },
  {
    id: 8,
    title: 'RAG Knowledge Base for Support',
    industry: 'saas',
    client: 'Enterprise Software Provider',
    challenge: 'Support team answering same questions repeatedly. Knowledge scattered across wikis and docs.',
    solution: 'RAG-powered knowledge base with semantic search and AI-generated accurate responses.',
    technologies: ['Pinecone', 'OpenAI', 'LangChain', 'Intercom', 'Make.com'],
    results: [
      { metric: '70%', label: 'Ticket Deflection' },
      { metric: '<1s', label: 'Response Time' },
      { metric: '95%', label: 'Answer Accuracy' },
    ],
    testimonial: 'Support costs dropped dramatically. Customers get instant, accurate answers 24/7.',
  },
];

export default function CaseStudiesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const filteredStudies = selectedIndustry === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.industry === selectedIndustry);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20" data-testid="page-case-studies">
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <Badge variant="outline" className="mb-4">
                <TrendingUp className="w-3 h-3 mr-1" />
                Success Stories
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="heading-case-studies">
                Real Results for Real Businesses
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore how we have helped 2000+ businesses transform their operations 
                with AI and automation solutions.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {industries.map((industry) => (
                <Button
                  key={industry.id}
                  variant={selectedIndustry === industry.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedIndustry(industry.id)}
                  className="toggle-elevate"
                  data-testid={`filter-industry-${industry.id}`}
                >
                  <industry.icon className="w-4 h-4 mr-1" />
                  {industry.label}
                </Button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredStudies.map((study) => (
                <Card key={study.id} className="hover-elevate" data-testid={`card-case-study-${study.id}`}>
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <Badge variant="secondary">
                        {industries.find(i => i.id === study.industry)?.label}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{study.title}</CardTitle>
                    <CardDescription>{study.client}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm mb-1">Challenge</h4>
                      <p className="text-sm text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Solution</h4>
                      <p className="text-sm text-muted-foreground">{study.solution}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {study.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {study.results.map((result) => (
                        <div key={result.label} className="text-center p-2 bg-primary/5 rounded-md">
                          <div className="text-lg font-bold text-primary">{result.metric}</div>
                          <div className="text-xs text-muted-foreground">{result.label}</div>
                        </div>
                      ))}
                    </div>

                    <blockquote className="border-l-2 border-primary pl-4 italic text-sm text-muted-foreground">
                      "{study.testimonial}"
                    </blockquote>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Card className="inline-block p-8 bg-primary/5 border-primary/20">
                <h3 className="text-2xl font-bold mb-4">Ready to Become Our Next Success Story?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl">
                  Join 2000+ businesses that have transformed their operations with Growwstacks.
                </p>
                <Link href="/contact">
                  <Button size="lg" data-testid="button-case-studies-contact">
                    Start Your Transformation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
