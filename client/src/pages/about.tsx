import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { 
  ArrowRight, Users, Award, Target, Heart, Lightbulb, 
  Shield, Rocket, Globe, CheckCircle2, Sparkles, Building
} from 'lucide-react';
import { useState, useEffect } from 'react';
import goldPartnerImage1 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(2)_1765282021845.jpg';
import goldPartnerImage2 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(1)_1765282656495.jpg';

const heroImages = [
  { src: goldPartnerImage1, alt: 'Growwstacks team celebrating Make.com Platinum Partner certification' },
  { src: goldPartnerImage2, alt: 'Growwstacks full team celebration for Platinum Partner achievement' },
];

const stats = [
  { value: '2000+', label: 'Projects Completed' },
  { value: '50+', label: 'Expert Team Members' },
  { value: '6+', label: 'Years of Experience' },
  { value: '40+', label: 'Countries Served' },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We stay ahead of the curve, constantly exploring and implementing the latest AI and automation technologies.',
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Every solution we build is measured by its impact on your business outcomes and ROI.',
  },
  {
    icon: Shield,
    title: 'Reliability',
    description: 'We build systems that work 24/7, with enterprise-grade security and uptime guarantees.',
  },
  {
    icon: Heart,
    title: 'Partnership',
    description: 'We view every client relationship as a long-term partnership, not just a project.',
  },
];

const partnerships = [
  { name: 'Make.com', status: 'Platinum Partner', description: 'Certified expertise in workflow automation' },
  { name: 'Monday.com', status: 'Master Partner', description: 'Project management integration specialists' },
  { name: 'Zapier', status: 'Certified Expert', description: 'Quick automation implementation' },
  { name: 'n8n', status: 'Integration Partner', description: 'Self-hosted workflow solutions' },
];

const leadership = [
  { name: 'Leadership Team', role: 'Strategic Direction', description: '25+ years combined automation experience' },
  { name: 'AI Engineering', role: 'Technical Innovation', description: 'Specialists in RAG, voice AI, and agents' },
  { name: 'Client Success', role: 'Project Delivery', description: '98% client satisfaction rate' },
  { name: 'Integration Team', role: 'Platform Expertise', description: 'Certified across 20+ platforms' },
];

function AboutImageCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-card border border-border">
        <div className="relative aspect-[16/10]">
          {heroImages.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              data-testid={`img-about-carousel-${index}`}
            />
          ))}
        </div>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? 'bg-primary w-6'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              data-testid={`button-about-slide-${index}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-lg p-4 border border-border hidden lg:flex items-center gap-3">
        <Award className="w-8 h-8 text-primary" />
        <div>
          <p className="font-semibold text-foreground text-sm">Make.com</p>
          <p className="text-xs text-muted-foreground">Platinum Partner</p>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20" data-testid="page-about">
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <Badge variant="outline" className="mb-4">
                  <Building className="w-3 h-3 mr-1" />
                  About Us
                </Badge>
                <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="heading-about">
                  Transforming Businesses Through Intelligent Automation
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Growwstacks is a leading AI and automation agency dedicated to helping businesses 
                  streamline operations, reduce costs, and accelerate growth through intelligent technology solutions.
                </p>
                <p className="text-muted-foreground mb-8">
                  Founded with a vision to make advanced automation accessible to businesses of all sizes, 
                  we have grown into a team of 50+ experts who have delivered 2000+ successful projects 
                  across 40+ countries. As Make.com Platinum Partners and certified experts in multiple platforms, 
                  we bring unmatched expertise to every engagement.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact">
                    <Button size="lg" data-testid="button-about-contact">
                      Work With Us
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/careers">
                    <Button size="lg" variant="outline" data-testid="button-about-careers">
                      Join Our Team
                    </Button>
                  </Link>
                </div>
              </div>
              <AboutImageCarousel />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
              {stats.map((stat) => (
                <Card key={stat.label} className="text-center p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>

            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  The principles that guide every project and decision at Growwstacks
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value) => (
                  <Card key={value.title} className="text-center p-6" data-testid={`card-value-${value.title.toLowerCase().replace(' ', '-')}`}>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Team</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  50+ experts across AI engineering, automation development, and client success
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {leadership.map((team) => (
                  <Card key={team.name} className="p-6" data-testid={`card-team-${team.role.toLowerCase().replace(' ', '-')}`}>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold mb-1">{team.name}</h3>
                    <div className="text-sm text-primary mb-2">{team.role}</div>
                    <p className="text-sm text-muted-foreground">{team.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Partner Certifications</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Recognized expertise across leading automation platforms
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {partnerships.map((partner) => (
                  <Card key={partner.name} className="p-6 text-center" data-testid={`card-partner-${partner.name.toLowerCase().replace('.', '')}`}>
                    <Badge className="mb-4">{partner.status}</Badge>
                    <h3 className="font-bold mb-2">{partner.name}</h3>
                    <p className="text-sm text-muted-foreground">{partner.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Card className="inline-block p-8 bg-primary/5 border-primary/20">
                <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl">
                  Join 2000+ businesses that trust Growwstacks for their AI and automation needs.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" data-testid="button-about-cta-contact">
                      Get Started Today
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/case-studies">
                    <Button size="lg" variant="outline" data-testid="button-about-case-studies">
                      View Our Work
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
