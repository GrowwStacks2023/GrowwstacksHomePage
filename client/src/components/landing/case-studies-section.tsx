import { Link } from 'wouter';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Clock, 
  DollarSign,
  Users,
  ArrowRight,
  Quote
} from 'lucide-react';
import caseStudyPhoto1 from '@assets/stock_images/professional_busines_d8e26518.jpg';
import caseStudyPhoto2 from '@assets/stock_images/professional_busines_6f7acab8.jpg';
import caseStudyPhoto3 from '@assets/stock_images/professional_busines_d0c76156.jpg';

const caseStudies = [
  {
    id: 1,
    company: 'TechScale Solutions',
    industry: 'SaaS',
    logo: 'T',
    logoColor: 'bg-blue-500',
    challenge: 'Manual lead qualification taking 40+ hours/week with inconsistent follow-up',
    solution: 'Deployed AI Voice Agents + Lead Gen Framework with CRM integration',
    results: [
      { icon: TrendingUp, value: '340%', label: 'More Qualified Leads' },
      { icon: Clock, value: '35hrs', label: 'Saved Weekly' },
      { icon: DollarSign, value: '$180K', label: 'Revenue Increase' },
    ],
    testimonial: 'Growwstacks transformed our sales pipeline. The AI agents qualify leads 24/7 and our team focuses only on closing deals.',
    author: 'Sarah Chen',
    role: 'VP of Sales',
    photo: caseStudyPhoto1,
  },
  {
    id: 2,
    company: 'MediCare Plus',
    industry: 'Healthcare',
    logo: 'M',
    logoColor: 'bg-red-500',
    challenge: 'Patient appointment scheduling causing 200+ missed calls daily',
    solution: 'Implemented Voice AI for appointment booking with EHR integration',
    results: [
      { icon: Users, value: '98%', label: 'Call Answer Rate' },
      { icon: Clock, value: '< 30s', label: 'Avg Wait Time' },
      { icon: TrendingUp, value: '45%', label: 'More Appointments' },
    ],
    testimonial: 'Our patients love the instant scheduling. No more hold times, no more missed appointments.',
    author: 'Dr. Michael Roberts',
    role: 'Practice Director',
    photo: caseStudyPhoto2,
  },
  {
    id: 3,
    company: 'PropTech Global',
    industry: 'Real Estate',
    logo: 'P',
    logoColor: 'bg-green-500',
    challenge: 'Agents spending 60% of time on repetitive inquiry responses',
    solution: 'Deployed AI Chatbot with RAG for property database + Social Media Automation',
    results: [
      { icon: Clock, value: '70%', label: 'Time Saved' },
      { icon: TrendingUp, value: '5x', label: 'Lead Volume' },
      { icon: DollarSign, value: '28%', label: 'Cost Reduction' },
    ],
    testimonial: 'The chatbot handles 80% of inquiries autonomously. Our agents now focus on high-value client relationships.',
    author: 'James Morrison',
    role: 'Operations Head',
    photo: caseStudyPhoto3,
  },
];

export function CaseStudiesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="case-studies"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-case-studies"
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
            Success Stories
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Real Results, Real Clients
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See how businesses like yours achieved transformational results 
            with our AI-powered automation solutions.
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <Card
              key={study.id}
              className={`overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
              data-testid={`card-case-study-${study.id}`}
            >
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-3">
                  {/* Left - Company & Challenge */}
                  <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl ${study.logoColor} flex items-center justify-center text-white font-bold text-lg`}>
                        {study.logo}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{study.company}</h3>
                        <Badge variant="secondary" className="text-xs">{study.industry}</Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                          Challenge
                        </p>
                        <p className="text-sm text-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                          Solution
                        </p>
                        <p className="text-sm text-foreground">{study.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Middle - Results */}
                  <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border bg-muted/20">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                      Results
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      {study.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="text-center">
                          <result.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
                          <p className="text-xl lg:text-2xl font-bold text-foreground">{result.value}</p>
                          <p className="text-xs text-muted-foreground">{result.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right - Testimonial */}
                  <div className="p-6 lg:p-8 flex flex-col justify-between">
                    <div>
                      <Quote className="h-6 w-6 text-primary/30 mb-3" />
                      <p className="text-sm text-muted-foreground italic mb-4">
                        "{study.testimonial}"
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <img 
                        src={study.photo} 
                        alt={study.author}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-foreground text-sm">{study.author}</p>
                        <p className="text-xs text-muted-foreground">{study.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <Link href="/case-studies">
            <Button variant="outline" size="lg" data-testid="button-view-all-case-studies">
              View All Case Studies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" data-testid="button-case-studies-cta">
              Get Similar Results
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
