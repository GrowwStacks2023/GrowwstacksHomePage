import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Briefcase, 
  Users,
  Heart,
  Zap,
  Globe,
  TrendingUp,
  Coffee,
  Laptop,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import officeImage from '@assets/stock_images/modern_tech_office_w_b16a9995.jpg';
import teamMeetingImage from '@assets/stock_images/team_meeting_discuss_f37406b0.jpg';
import collaborationImage from '@assets/stock_images/diverse_business_tea_166366bd.jpg';

const jobOpenings = [
  {
    id: 1,
    title: 'Senior Automation Engineer',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '4+ years',
    description: 'Build and deploy enterprise-grade automation solutions using Make.com, Zapier, and custom integrations.',
    skills: ['Make.com', 'Zapier', 'APIs', 'JavaScript', 'Python'],
  },
  {
    id: 2,
    title: 'AI Solutions Architect',
    department: 'AI & Innovation',
    location: 'Remote',
    type: 'Full-time',
    experience: '5+ years',
    description: 'Design and implement AI-powered automation solutions including chatbots, voice agents, and RAG systems.',
    skills: ['OpenAI', 'LangChain', 'RAG', 'Voice AI', 'Python'],
  },
  {
    id: 3,
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Remote / India',
    type: 'Full-time',
    experience: '3+ years',
    description: 'Create beautiful, responsive interfaces for our automation dashboards and client applications.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
  },
  {
    id: 4,
    title: 'Business Development Manager',
    department: 'Sales',
    location: 'Remote / US',
    type: 'Full-time',
    experience: '3+ years',
    description: 'Drive growth by building relationships with enterprise clients seeking automation solutions.',
    skills: ['B2B Sales', 'SaaS', 'Automation', 'CRM'],
  },
  {
    id: 5,
    title: 'Technical Project Manager',
    department: 'Operations',
    location: 'Remote',
    type: 'Full-time',
    experience: '4+ years',
    description: 'Lead complex automation projects from discovery to deployment, ensuring client success.',
    skills: ['Project Management', 'Agile', 'Technical Background', 'Client Communication'],
  },
  {
    id: 6,
    title: 'Customer Success Manager',
    department: 'Customer Success',
    location: 'Remote',
    type: 'Full-time',
    experience: '2+ years',
    description: 'Ensure our clients achieve maximum value from their automation investments.',
    skills: ['Customer Success', 'Automation', 'Training', 'Relationship Building'],
  },
];

const benefits = [
  { icon: Globe, title: 'Remote-First', description: 'Work from anywhere in the world' },
  { icon: TrendingUp, title: 'Growth', description: 'Clear career progression paths' },
  { icon: GraduationCap, title: 'Learning', description: 'Training budget for certifications' },
  { icon: Coffee, title: 'Flexibility', description: 'Flexible working hours' },
  { icon: Laptop, title: 'Equipment', description: 'Latest tools and hardware' },
  { icon: Heart, title: 'Health', description: 'Comprehensive health coverage' },
];

const values = [
  { icon: Zap, title: 'Innovation First', description: 'We embrace AI and automation to solve real problems' },
  { icon: Users, title: 'Client Success', description: 'Our clients\' success is our success' },
  { icon: Heart, title: 'Team Culture', description: 'Collaborative, supportive, and fun environment' },
  { icon: TrendingUp, title: 'Continuous Growth', description: 'Always learning, always improving' },
];

export default function CareersPage() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: jobsRef, isVisible: jobsVisible } = useScrollAnimation();
  const { ref: cultureRef, isVisible: cultureVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2" data-testid="link-back-home">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">Growwstacks</span>
            <span className="text-muted-foreground">Careers</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-28 overflow-hidden"
        data-testid="section-careers-hero"
      >
        <div className="absolute inset-0">
          <img 
            src={officeImage} 
            alt="Growwstacks office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        
        <div 
          ref={heroRef}
          className={`relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Badge variant="outline" className="mb-4 bg-primary/20 border-primary/40 text-white">
            Join Our Team
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Build the Future of<br />
            <span className="text-primary">Business Automation</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mb-8">
            Join 50+ talented professionals transforming how businesses operate. 
            We're looking for passionate people who want to make an impact.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2" data-testid="button-view-openings">
              View Open Positions
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white backdrop-blur-sm">
              Learn About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 lg:py-20 section-light-gray" data-testid="section-values">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Work at Growwstacks?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're building something special, and we want you to be part of it
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section with Photos */}
      <section 
        ref={cultureRef}
        className="py-16 lg:py-20 bg-background"
        data-testid="section-culture"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-700 ${
              cultureVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <Badge variant="outline" className="mb-4">Our Culture</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                A Team That Feels Like Family
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                At Growwstacks, we believe great work happens when people feel valued 
                and supported. Our remote-first culture means you can work from anywhere, 
                while our regular virtual events keep us connected.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We celebrate wins together, learn from challenges, and always have 
                each other's backs. Whether you're in India, the US, or anywhere else, 
                you're part of the Growwstacks family.
              </p>
              
              {/* Benefits Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-center gap-2">
                    <benefit.icon className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground">{benefit.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`grid grid-cols-2 gap-4 transition-all duration-700 ${
              cultureVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={teamMeetingImage} 
                    alt="Team meeting" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={collaborationImage} 
                    alt="Team collaboration" 
                    className="w-full h-32 object-cover"
                  />
                </div>
              </div>
              <div className="pt-8">
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={officeImage} 
                    alt="Office environment" 
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section 
        ref={jobsRef}
        className="py-16 lg:py-20 section-light-gray"
        data-testid="section-job-openings"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-700 ${
            jobsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Badge variant="outline" className="mb-4">Open Positions</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Current Openings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find your next opportunity and grow with us
            </p>
          </div>

          <div className="space-y-4">
            {jobOpenings.map((job, index) => (
              <Card 
                key={job.id}
                className={`card-hover-lift transition-all duration-500 ${
                  jobsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-job-${job.id}`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                        <Badge variant="secondary">{job.department}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.experience}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button data-testid={`button-apply-${job.id}`}>
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Don't see a role that fits? We're always looking for talented people.
            </p>
            <Button variant="outline" size="lg" data-testid="button-send-resume">
              Send Your Resume
            </Button>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Make an Impact?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Join us in transforming how businesses operate through the power 
            of automation and AI.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-primary"
              data-testid="button-explore-roles"
            >
              Explore Roles
            </Button>
            <Link href="/">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/50 text-white bg-transparent"
              >
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-8 bg-background border-t border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Growwstacks - Business Process Automation
          </p>
          <Link href="/">
            <Button variant="ghost" size="sm">Back to Homepage</Button>
          </Link>
        </div>
      </footer>
    </div>
  );
}
