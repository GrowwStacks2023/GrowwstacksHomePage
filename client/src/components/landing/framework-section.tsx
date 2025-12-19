import { Link } from 'wouter';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Share2, 
  Mail, 
  Target,
  MessageCircle,
  Calendar,
  BarChart3,
  Repeat,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SiLinkedin, SiFacebook, SiInstagram } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';

const leadGenPlatforms = [
  { name: 'LinkedIn', icon: SiLinkedin, color: 'text-[#0A66C2]' },
  { name: 'Apollo', logoUrl: 'https://play-lh.googleusercontent.com/WZA5KX51hz8MHYucAmbCNBlJGu0hFfVOQD6Zge-nOxZlZh-73qQBZ-GRLcfCzfFeYVA' },
  { name: 'HubSpot', logoUrl: 'https://1000logos.net/wp-content/uploads/2022/12/HubSpot-Emblem.png' },
  { name: 'Salesforce', logoUrl: 'https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-logo.jpg' },
];

const socialPlatforms = [
  { name: 'LinkedIn', icon: SiLinkedin, color: 'text-[#0A66C2]' },
  { name: 'Twitter', icon: FaXTwitter, color: 'text-foreground' },
  { name: 'Instagram', icon: SiInstagram, color: 'text-[#E4405F]' },
  { name: 'Facebook', icon: SiFacebook, color: 'text-[#1877F2]' },
];

const frameworks = [
  {
    id: 'lead-gen',
    title: 'Lead Generation Framework',
    subtitle: 'End-to-end automated lead acquisition',
    icon: Target,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    accentColor: 'bg-blue-500',
    platforms: leadGenPlatforms,
    stages: [
      {
        icon: Users,
        title: 'Prospect Discovery',
        description: 'AI-powered lead sourcing from LinkedIn, Apollo, and databases',
      },
      {
        icon: Mail,
        title: 'Multi-Channel Outreach',
        description: 'Automated email sequences, LinkedIn messages, and cold calls',
      },
      {
        icon: MessageCircle,
        title: 'Engagement & Nurturing',
        description: 'Smart follow-ups and conversational AI for qualification',
      },
      {
        icon: Calendar,
        title: 'Meeting Booking',
        description: 'Automated calendar integration and appointment setting',
      },
    ],
    results: ['3x more qualified leads', '60% faster response time', '45% higher conversion'],
  },
  {
    id: 'social-media',
    title: 'Social Media Automation',
    subtitle: 'Scale your social presence intelligently',
    icon: Share2,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    accentColor: 'bg-purple-500',
    platforms: socialPlatforms,
    stages: [
      {
        icon: BarChart3,
        title: 'Content Strategy',
        description: 'AI-driven content calendars and trend analysis',
      },
      {
        icon: Repeat,
        title: 'Cross-Platform Publishing',
        description: 'Automated posting across LinkedIn, Twitter, Instagram, Facebook',
      },
      {
        icon: MessageCircle,
        title: 'Engagement Automation',
        description: 'Smart comment responses and DM handling with AI',
      },
      {
        icon: Target,
        title: 'Lead Capture',
        description: 'Convert social engagement to CRM leads automatically',
      },
    ],
    results: ['5x content output', '80% time saved', '2x engagement rate'],
  },
];

export function FrameworkSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="frameworks"
      className="py-20 lg:py-28 section-light-gray"
      data-testid="section-frameworks"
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
            Growwstacks Frameworks
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Proven Automation Frameworks
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Battle-tested automation blueprints developed from 2000+ successful implementations. 
            Deploy proven systems instead of building from scratch.
          </p>
        </div>

        {/* Frameworks */}
        <div className="space-y-12">
          {frameworks.map((framework, frameworkIndex) => (
            <div
              key={framework.id}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${200 + frameworkIndex * 150}ms` }}
            >
              <Card className="overflow-hidden" data-testid={`card-framework-${framework.id}`}>
                {/* Framework Header */}
                <div className={`p-6 lg:p-8 border-b border-border ${framework.bgColor}`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-card shadow-sm`}>
                        <framework.icon className={`h-6 w-6 ${framework.color}`} />
                      </div>
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold text-foreground">
                          {framework.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{framework.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {/* Platform Logos */}
                      <div className="flex items-center gap-2">
                        {framework.platforms.map((platform: any, platformIndex: number) => (
                          <div
                            key={platformIndex}
                            className="flex items-center justify-center w-8 h-8 rounded-lg bg-card shadow-sm overflow-hidden"
                            title={platform.name}
                          >
                            {platform.icon ? (
                              <platform.icon className={`h-4 w-4 ${platform.color}`} />
                            ) : platform.logoUrl ? (
                              <img 
                                src={platform.logoUrl} 
                                alt={platform.name} 
                                className="w-6 h-6 object-contain"
                              />
                            ) : null}
                          </div>
                        ))}
                      </div>
                      <div className="hidden sm:flex flex-wrap gap-2">
                        {framework.results.map((result, resultIndex) => (
                          <Badge key={resultIndex} className="bg-card text-foreground border-0 shadow-sm">
                            <CheckCircle2 className="h-3 w-3 mr-1 text-primary" />
                            {result}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Mobile results */}
                  <div className="flex sm:hidden flex-wrap gap-2 mt-4">
                    {framework.results.map((result, resultIndex) => (
                      <Badge key={resultIndex} className="bg-card text-foreground border-0 shadow-sm">
                        <CheckCircle2 className="h-3 w-3 mr-1 text-primary" />
                        {result}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Framework Stages */}
                <CardContent className="p-6 lg:p-8">
                  <div className="grid md:grid-cols-4 gap-4">
                    {framework.stages.map((stage, stageIndex) => (
                      <div key={stageIndex} className="relative">
                        <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/30 h-full">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold mb-3">
                            {stageIndex + 1}
                          </div>
                          <stage.icon className={`h-5 w-5 mb-2 ${framework.color}`} />
                          <h4 className="font-semibold text-foreground text-sm mb-1">
                            {stage.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {stage.description}
                          </p>
                        </div>
                        {stageIndex < framework.stages.length - 1 && (
                          <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                            <ArrowRight className="h-4 w-4 text-muted-foreground/50" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <Link href="/frameworks">
            <Button variant="outline" size="lg" data-testid="button-view-all-frameworks">
              View All Frameworks
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
