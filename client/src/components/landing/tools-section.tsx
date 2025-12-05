import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  SiSlack, 
  SiHubspot, 
  SiSalesforce, 
  SiAirtable, 
  SiNotion,
  SiZapier,
  SiShopify,
  SiStripe,
  SiTwilio,
  SiMailchimp,
  SiAsana,
  SiTrello,
  SiOpenai,
  SiGooglecloud,
  SiFigma,
  SiZendesk,
  SiIntercom,
  SiMongodb,
  SiPostgresql,
  SiGithub
} from 'react-icons/si';

const tools = [
  { name: 'Make', icon: null, color: '#6C63FF', textColor: 'text-white' },
  { name: 'Zapier', icon: SiZapier, color: '#FF4F00' },
  { name: 'Slack', icon: SiSlack, color: '#4A154B' },
  { name: 'HubSpot', icon: SiHubspot, color: '#FF7A59' },
  { name: 'Salesforce', icon: SiSalesforce, color: '#00A1E0' },
  { name: 'Airtable', icon: SiAirtable, color: '#18BFFF' },
  { name: 'n8n', icon: null, color: '#EA4B71', textColor: 'text-white' },
  { name: 'Monday', icon: null, color: '#FF3D57', textColor: 'text-white' },
  { name: 'Notion', icon: SiNotion, color: '#000000' },
  { name: 'Shopify', icon: SiShopify, color: '#96BF48' },
  { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
  { name: 'Twilio', icon: SiTwilio, color: '#F22F46' },
  { name: 'OpenAI', icon: SiOpenai, color: '#412991' },
  { name: 'Google', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'GitHub', icon: SiGithub, color: '#181717' },
  { name: 'Mailchimp', icon: SiMailchimp, color: '#FFE01B' },
  { name: 'Asana', icon: SiAsana, color: '#F06A6A' },
  { name: 'Trello', icon: SiTrello, color: '#0052CC' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Zendesk', icon: SiZendesk, color: '#03363D' },
  { name: 'Intercom', icon: SiIntercom, color: '#1F8DED' },
];

function LogoItem({ tool }: { tool: typeof tools[0] }) {
  const IconComponent = tool.icon;
  
  return (
    <div 
      className="flex items-center justify-center mx-8 md:mx-12 flex-shrink-0"
      data-testid={`logo-${tool.name.toLowerCase()}`}
    >
      {IconComponent ? (
        <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
          <IconComponent 
            className="h-8 w-8 md:h-10 md:w-10" 
            style={{ color: tool.color }}
            aria-hidden="true"
          />
          <span className="text-lg md:text-xl font-semibold text-foreground hidden sm:block">
            {tool.name}
          </span>
        </div>
      ) : (
        <div 
          className="flex items-center gap-2 px-4 py-2 rounded-lg opacity-60 hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: tool.color }}
        >
          <span className={`text-lg md:text-xl font-bold ${tool.textColor || 'text-foreground'}`}>
            {tool.name}
          </span>
        </div>
      )}
    </div>
  );
}

function MarqueeTrack({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  const animationClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';
  
  return (
    <div 
      className={`flex ${animationClass}`}
      aria-hidden="true"
    >
      {tools.map((tool, index) => (
        <LogoItem key={`${tool.name}-${index}`} tool={tool} />
      ))}
    </div>
  );
}

export function ToolsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="tools"
      className="py-16 lg:py-20 bg-background overflow-hidden"
      data-testid="section-tools"
    >
      {/* Header */}
      <div
        ref={ref}
        className={`text-center mb-12 px-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We integrate with 100+ tools and platforms to automate your workflows
        </p>
      </div>

      {/* Marquee Container */}
      <div 
        className={`relative transition-all duration-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '200ms' }}
      >
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* First Row - scrolling left */}
        <div 
          className="flex overflow-hidden py-4 group"
          role="marquee"
          aria-label="Integration partners scrolling left"
        >
          <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
            <MarqueeTrack direction="left" />
            <MarqueeTrack direction="left" />
          </div>
        </div>

        {/* Second Row - scrolling right (reversed tools) */}
        <div 
          className="flex overflow-hidden py-4 group"
          role="marquee"
          aria-label="Integration partners scrolling right"
        >
          <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
            <MarqueeTrack direction="right" />
            <MarqueeTrack direction="right" />
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div
        className={`text-center mt-8 px-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ transitionDelay: '300ms' }}
      >
        <p className="text-sm text-muted-foreground">
          And <span className="font-semibold text-primary">100+ more</span> integrations available
        </p>
      </div>
    </section>
  );
}
