import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Award, Shield, Zap, Workflow } from 'lucide-react';

const partners = [
  {
    name: 'Make.com',
    title: 'Platinum Partner',
    icon: Award,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    name: 'Monday.com',
    title: 'Master Partner',
    icon: Shield,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
  },
  {
    name: 'Zapier',
    title: 'Certified Expert',
    icon: Zap,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
  },
  {
    name: 'n8n',
    title: 'Integration Partner',
    icon: Workflow,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
  },
];

export function PartnerBadges() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="partners"
      className="py-16 lg:py-20 section-light-gray"
      data-testid="section-partners"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Certified Partners & Experts
          </h2>
          <p className="text-muted-foreground">
            Trusted by leading automation platforms worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={`flex flex-col items-center p-6 lg:p-8 rounded-xl bg-card border border-card-border shadow-sm card-hover-lift transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`badge-${partner.name.toLowerCase().replace(/\./g, '')}`}
            >
              <div className={`p-4 rounded-full ${partner.bgColor} mb-4`}>
                <partner.icon className={`h-8 w-8 ${partner.color}`} />
              </div>
              <span className="text-lg font-bold text-foreground text-center">
                {partner.name}
              </span>
              <span className="text-sm text-muted-foreground text-center mt-1">
                {partner.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
