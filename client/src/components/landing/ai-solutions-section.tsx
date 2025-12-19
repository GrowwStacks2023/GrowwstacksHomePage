import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  Phone, 
  MessageSquare, 
  Brain,
  Zap,
  Clock,
  Users,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

import agenticAiImage from '@assets/generated_images/purple_ai_brain_neural_network.png';
import voiceAiImage from '@assets/generated_images/blue_voice_ai_sound_waves.png';
import chatbotImage from '@assets/generated_images/green_ai_chatbot_bubbles.png';

const aiSolutions = [
  {
    title: 'Agentic AI',
    icon: Brain,
    iconBg: 'bg-purple-500/10 dark:bg-purple-500/20',
    iconBorder: 'border-purple-500/30',
    iconColor: 'text-purple-500',
    accentColor: 'bg-purple-500',
    gradientBg: 'bg-gradient-to-r from-purple-600 via-violet-500 to-purple-400',
    backgroundImage: agenticAiImage,
    badge: 'Advanced',
    badgeBg: 'bg-purple-500/20 dark:bg-purple-500/30',
    badgeText: 'text-purple-600 dark:text-purple-300',
    description: 'Autonomous AI agents that think, plan, and execute complex business tasks without constant human supervision.',
    features: [
      'Multi-step task completion',
      'Self-correcting workflows',
      'Tool & API orchestration',
      'Decision-making capabilities',
    ],
    useCases: ['Research automation', 'Data processing', 'Report generation'],
  },
  {
    title: 'Voice AI Agents',
    icon: Phone,
    iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
    iconBorder: 'border-blue-500/30',
    iconColor: 'text-blue-500',
    accentColor: 'bg-blue-500',
    gradientBg: 'bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400',
    backgroundImage: voiceAiImage,
    badge: 'Popular',
    badgeBg: 'bg-blue-500/20 dark:bg-blue-500/30',
    badgeText: 'text-blue-600 dark:text-blue-300',
    description: 'Human-like voice agents that handle calls 24/7 - from customer support to appointment booking and lead qualification.',
    features: [
      'Natural conversation flow',
      'Real-time call handling',
      'Multi-language support',
      'CRM integration',
    ],
    useCases: ['Inbound support', 'Outbound sales', 'Appointment scheduling'],
  },
  {
    title: 'AI Chatbots',
    icon: MessageSquare,
    iconBg: 'bg-green-500/10 dark:bg-green-500/20',
    iconBorder: 'border-green-500/30',
    iconColor: 'text-green-500',
    accentColor: 'bg-green-500',
    gradientBg: 'bg-gradient-to-r from-green-600 via-emerald-500 to-green-400',
    backgroundImage: chatbotImage,
    badge: 'Essential',
    badgeBg: 'bg-green-500/20 dark:bg-green-500/30',
    badgeText: 'text-green-600 dark:text-green-300',
    description: 'Intelligent conversational agents for websites, apps, and messaging platforms that understand context and intent.',
    features: [
      'Context-aware responses',
      'Lead capture & qualification',
      'Knowledge base integration',
      'Seamless handoff to humans',
    ],
    useCases: ['Customer support', 'FAQ automation', 'Sales assistance'],
  },
];

const stats = [
  { icon: Clock, value: '24/7', label: 'Availability' },
  { icon: Zap, value: '< 1s', label: 'Response Time' },
  { icon: Users, value: '1000+', label: 'Concurrent Sessions' },
  { icon: TrendingUp, value: '40%', label: 'Cost Reduction' },
];

export function AISolutionsSection() {
  const { ref, isVisible } = useScrollAnimation();

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="ai-solutions"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-ai-solutions"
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
            <Bot className="h-3 w-3 mr-1" />
            AI-Powered Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Next-Gen AI Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transform your business operations with our cutting-edge AI solutions. 
            From autonomous agents to intelligent voice systems, we build AI that works for you.
          </p>
        </div>

        {/* Stats Bar */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-primary/5 border border-primary/10"
            >
              <stat.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* AI Solutions Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {aiSolutions.map((solution, index) => (
            <Card
              key={solution.title}
              className={`relative overflow-hidden card-hover-lift transition-all duration-500 bg-card dark:bg-slate-900/80 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
              data-testid={`card-ai-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Background image header */}
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={solution.backgroundImage} 
                  alt={`${solution.title} background`}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-card dark:from-slate-900/80 via-transparent to-transparent" />
                
                {/* Badge positioned on image */}
                <Badge 
                  variant="secondary" 
                  className={`absolute top-3 right-3 text-xs ${solution.badgeBg} ${solution.badgeText} border-0 backdrop-blur-sm`}
                >
                  {solution.badge}
                </Badge>
              </div>
              
              <CardHeader className="pb-4 pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2.5 rounded-xl border ${solution.iconBg} ${solution.iconBorder}`}>
                    <solution.icon className={`h-5 w-5 ${solution.iconColor}`} />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground">
                  {solution.description}
                </p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                    Key Features
                  </p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className={`h-1.5 w-1.5 rounded-full ${solution.accentColor}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-2">
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                    Use Cases
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {solution.useCases.map((useCase, useCaseIndex) => (
                      <Badge key={useCaseIndex} variant="outline" className="text-xs">
                        {useCase}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <Button size="lg" onClick={scrollToContact} data-testid="button-ai-solutions-cta">
            Build Your AI Solution
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
