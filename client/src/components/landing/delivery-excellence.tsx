import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  FileSearch, 
  Lightbulb, 
  Code2, 
  Rocket, 
  Headphones,
  ArrowRight
} from 'lucide-react';

const processSteps = [
  {
    step: 1,
    icon: MessageSquare,
    title: 'Discovery Call',
    description: 'We understand your business needs, challenges, and automation goals',
    color: 'bg-blue-500',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
  },
  {
    step: 2,
    icon: FileSearch,
    title: 'Process Analysis',
    description: 'Deep dive into your current workflows to identify automation opportunities',
    color: 'bg-purple-500',
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
  },
  {
    step: 3,
    icon: Lightbulb,
    title: 'Solution Design',
    description: 'Create a tailored automation strategy and architecture blueprint',
    color: 'bg-orange-500',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-500',
  },
  {
    step: 4,
    icon: Code2,
    title: 'Development & Build',
    description: 'Build and configure your automation workflows with best practices',
    color: 'bg-emerald-500',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
  },
  {
    step: 5,
    icon: Rocket,
    title: 'Testing & Deployment',
    description: 'Rigorous testing and smooth deployment to production',
    color: 'bg-pink-500',
    iconBg: 'bg-pink-500/10',
    iconColor: 'text-pink-500',
  },
  {
    step: 6,
    icon: Headphones,
    title: 'Ongoing Support',
    description: 'Continuous monitoring, optimization, and dedicated support',
    color: 'bg-primary',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
];

export function DeliveryExcellence() {
  const { ref, isVisible } = useScrollAnimation();
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);

  useEffect(() => {
    if (isVisible) {
      processSteps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleSteps(prev => [...prev, index]);
        }, 400 + index * 300);
      });
    }
  }, [isVisible]);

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

        {/* Two Column Layout: Video + Process Steps */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Video Section */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <Card className="overflow-hidden">
              <div className="aspect-video">
                <video
                  src="https://ik.imagekit.io/ui4mpbzoy/Video%20Project%20Process%20edited.mp4"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  data-testid="video-delivery-process"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </Card>
            <p className="text-sm text-muted-foreground text-center mt-4">
              Watch how we deliver excellence in every project
            </p>
          </div>

          {/* Process Steps */}
          <div>
            <div className="space-y-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.step}
                  className={`flex items-start gap-4 group transition-all duration-500 ${
                    visibleSteps.includes(index) 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-10'
                  }`}
                  data-testid={`process-step-${step.step}`}
                >
                  {/* Step Number & Line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center text-white font-bold text-sm transform transition-transform duration-300 ${
                      visibleSteps.includes(index) ? 'scale-100' : 'scale-0'
                    }`}>
                      {step.step}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className={`w-0.5 h-12 bg-border mt-2 transition-all duration-300 ${
                        visibleSteps.includes(index) ? 'opacity-100' : 'opacity-0'
                      }`} />
                    )}
                  </div>

                  {/* Content */}
                  <Card className="flex-1 p-4 card-hover-lift">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${step.iconBg} flex-shrink-0`}>
                        <step.icon className={`h-5 w-5 ${step.iconColor}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
