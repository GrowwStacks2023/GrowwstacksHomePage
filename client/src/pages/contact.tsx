import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ContactSection } from '@/components/landing/contact-section';
import { AIStoreCTA } from '@/components/landing/ai-store-cta';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { MessageSquare, Mail, Phone, MapPin, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'admin@growwstacks.com',
    href: 'mailto:admin@growwstacks.com',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91-971 333 9155',
    href: 'tel:+919713339155',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bhopal, India',
    href: null,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon-Fri: 9AM - 6PM IST',
    href: null,
  },
];

function ContactHero() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className="pt-24 lg:pt-32 pb-16 lg:pb-20 hero-gradient"
      data-testid="section-contact-hero"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4">
            <MessageSquare className="w-3 h-3 mr-1" />
            Get in Touch
          </Badge>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            Let's Build Something{' '}
            <span className="gradient-text">Amazing Together</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to automate your business? Our team of experts is here to help you design 
            the perfect automation solution tailored to your needs.
          </p>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {contactInfo.map((info) => (
            <Card key={info.label} className="text-center" data-testid={`card-contact-${info.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{info.label}</h3>
                {info.href ? (
                  <a 
                    href={info.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{info.value}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <AIStoreCTA />
    </>
  );
}
