import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { Target, DollarSign, Zap, Handshake, Lightbulb } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'Comprehensive Technical Expertise with Industry Insight',
    description: 'Deep understanding of both technology and business domains to deliver solutions that truly work.',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
  },
  {
    icon: DollarSign,
    title: 'Customer-centric solutions guaranteed to generate value and ROI',
    description: 'Every solution we build is focused on measurable business outcomes and return on investment.',
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-500',
  },
  {
    icon: Zap,
    title: 'Consistent Quality & Process Discipline',
    description: 'Rigorous quality standards and proven methodologies ensure reliable, scalable results every time.',
    iconBg: 'bg-yellow-500/10',
    iconColor: 'text-yellow-500',
  },
  {
    icon: Handshake,
    title: 'Partnership approach based on collaboration',
    description: 'We work alongside your team as true partners, not just vendors, to achieve shared success.',
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovation-centered solutioning',
    description: 'Leveraging cutting-edge AI and automation technologies to solve complex business challenges.',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-500',
  },
];

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="why-choose"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-why-choose"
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
            Why Businesses Love to Work with Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what makes Growwstacks the preferred automation partner
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="space-y-4 lg:space-y-6">
          {reasons.map((reason, index) => (
            <Card
              key={reason.title}
              className={`card-hover-lift transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-reason-${index}`}
            >
              <CardContent className="flex items-start gap-6 p-6 lg:p-8">
                <div className={`flex-shrink-0 p-4 rounded-xl ${reason.iconBg}`}>
                  <reason.icon className={`h-8 w-8 ${reason.iconColor}`} />
                </div>
                <div>
                  <h3 className="text-lg lg:text-xl font-bold text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
