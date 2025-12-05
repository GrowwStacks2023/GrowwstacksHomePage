import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Link2, 
  Zap, 
  Bot, 
  Globe, 
  Trophy,
  Award,
  Workflow
} from 'lucide-react';

const reasons = [
  {
    icon: Link2,
    title: 'Direct connectivity with our Core Team',
    description: 'Perks of having a small team',
  },
  {
    icon: Zap,
    title: 'Fastest Development in the Industry',
    description: 'Small Teams work faster',
  },
  {
    icon: Bot,
    title: 'Leveraging latest AI technologies',
    description: 'Deliver solutions 40% faster',
  },
  {
    icon: Globe,
    title: 'Experience in building 2000+ custom automations',
    description: 'Clients from USA, UK, Canada, Ukraine, Spain, etc',
  },
  {
    icon: Trophy,
    title: 'Community Leaders',
    description: 'At Make.com and Zapier',
  },
];

export function WhyUsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="why-us"
      className="py-20 lg:py-28 bg-background overflow-hidden"
      data-testid="section-why-us"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Visual */}
          <div
            ref={ref}
            className={`relative flex items-center justify-center transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Large logos and shapes */}
            <div className="relative w-full max-w-md aspect-square">
              {/* Background shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-xl" />
              <div className="absolute bottom-10 left-10 w-40 h-40 bg-orange-500/10 rounded-full blur-xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 rounded-full blur-2xl" />

              {/* Make.com badge */}
              <div className="absolute top-8 left-8 p-6 rounded-2xl bg-card border border-card-border shadow-lg animate-float">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-purple-500/10">
                    <Award className="h-8 w-8 text-purple-500" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Make.com</p>
                    <p className="text-sm text-muted-foreground">Platinum Partner</p>
                  </div>
                </div>
              </div>

              {/* Zapier badge */}
              <div 
                className="absolute bottom-8 right-8 p-6 rounded-2xl bg-card border border-card-border shadow-lg animate-float"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-orange-500/10">
                    <Workflow className="h-8 w-8 text-orange-500" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Zapier</p>
                    <p className="text-sm text-muted-foreground">Certified Expert</p>
                  </div>
                </div>
              </div>

              {/* Center diamond shape */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/20 rotate-45 rounded-2xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/30 rotate-45 rounded-xl" />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-10">
              Why Us?
            </h2>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <Card
                  key={reason.title}
                  className={`relative overflow-hidden transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                  data-testid={`card-why-us-${index}`}
                >
                  {/* Left accent bar inside card with proper styling */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                  
                  <CardContent className="flex items-center gap-4 p-4 lg:p-5 pl-5">
                    <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10">
                      <reason.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{reason.title}</p>
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
