import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Cpu, Shield, Building2, Target, Code2, Rocket } from 'lucide-react';

const excellenceItems = [
  {
    icon: Cpu,
    title: 'AI-Accelerated Development',
    iconColor: 'text-primary',
    content: [
      'AI-powered code generation reduces development time by 40-50%',
      'Automated testing and quality assurance',
      'Result: Faster delivery, fewer errors, consistent quality',
    ],
  },
  {
    icon: Shield,
    title: 'Robust Security Measures',
    iconColor: 'text-blue-500',
    content: [
      'Data access policies',
      'Role-based access controls',
      'API management',
      'CI/CD pipelines',
    ],
  },
  {
    icon: Building2,
    title: 'Architectural Best Practices',
    iconColor: 'text-purple-500',
    content: [
      'Architecture guidelines',
      'Design meets standards',
      'Best practices enforced',
    ],
  },
  {
    icon: Target,
    title: 'Deliver Value, Not Just Story Points',
    iconColor: 'text-orange-500',
    content: [
      'Think like product engineers',
      'Deliver functionality and user value',
      'Focus on business outcomes, not just tasks',
    ],
  },
  {
    icon: Code2,
    title: 'Code Quality',
    iconColor: 'text-emerald-500',
    content: [
      'Enterprise tools',
      'Two reviews required',
      'Coding standards followed',
    ],
  },
  {
    icon: Rocket,
    title: 'Delivery Excellence Framework',
    iconColor: 'text-pink-500',
    content: [
      'Reusable assets and accelerators',
      '15-20% efficiency improvement',
      'Proven methodologies for consistent results',
    ],
  },
];

export function DeliveryExcellence() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="delivery"
      className="py-20 lg:py-28 section-light-gray"
      data-testid="section-delivery"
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
            Growwstacks Delivery Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our proven framework for delivering exceptional automation solutions
          </p>
        </div>

        {/* Accordion */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <Accordion
            type="single"
            collapsible
            className="space-y-4"
            defaultValue="item-0"
          >
            {excellenceItems.map((item, index) => (
              <AccordionItem
                key={item.title}
                value={`item-${index}`}
                className="bg-card border border-card-border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
                data-testid={`accordion-item-${index}`}
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon className={`h-5 w-5 ${item.iconColor}`} />
                    </div>
                    <span className="text-lg font-semibold text-foreground text-left">
                      {item.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <ul className="space-y-3 pl-14">
                    {item.content.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
