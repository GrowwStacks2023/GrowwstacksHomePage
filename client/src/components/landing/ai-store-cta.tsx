import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Bot, Sparkles, Cpu } from 'lucide-react';

const features = [
  '50+ Pre-built AI Solutions',
  'Ready to deploy or customize for your business',
  'Powered by OpenAI, Anthropic, and custom AI models',
];

export function AIStoreCTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="ai-store"
      className="py-20 lg:py-28 section-mint"
      data-testid="section-ai-store"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">New</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Need Some Inspiration?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Checkout our AI Store
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3"
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="flex-shrink-0 p-1 rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              className="text-lg px-8 py-6 gap-2"
              data-testid="button-visit-ai-store"
            >
              Visit AI Store
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Right - AI Store Preview */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Mock AI Store Interface */}
            <div className="relative bg-card rounded-2xl border border-card-border shadow-xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-4 p-4 border-b border-border bg-muted/30">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="px-4 py-1.5 rounded-lg bg-background text-sm text-muted-foreground">
                    ai-store.growwstacks.com
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Bot className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold text-foreground">AI Solutions Store</span>
                </div>

                {/* Mock Cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: 'Lead Qualifier', icon: '🎯', color: 'bg-blue-500/10' },
                    { title: 'Email Writer', icon: '✉️', color: 'bg-purple-500/10' },
                    { title: 'Data Analyzer', icon: '📊', color: 'bg-green-500/10' },
                    { title: 'Chatbot Builder', icon: '🤖', color: 'bg-orange-500/10' },
                  ].map((card, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-xl ${card.color} border border-transparent hover:border-primary/20 transition-colors cursor-pointer`}
                    >
                      <div className="text-2xl mb-2">
                        <Cpu className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">{card.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">Ready to deploy</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <span className="text-sm text-muted-foreground">
                    Browse 50+ AI solutions
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
