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
  SiGithub,
  SiJira,
  SiDropbox,
  SiZoom,
  SiCalendly,
  SiClickup,
  SiLinear,
  SiWebflow,
  SiWordpress,
  SiMeta,
  SiGoogledrive,
  SiGooglesheets,
  SiDiscord,
  SiTelegram,
  SiWhatsapp,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiRedis,
  SiElasticsearch,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiDigitalocean,
  SiCloudflare,
  SiSentry,
  SiDatadog,
  SiGrafana,
  SiJenkins,
  SiGitlab,
  SiBitbucket,
  SiConfluence,
  SiMiro,
  SiCanva,
  SiAdobe,
  SiQuickbooks,
  SiXero,
  SiSendgrid,
  SiTiktok,
  SiAnthropic,
  SiGooglemeet,
  SiLinkedin,
  SiInstagram,
  SiPaypal,
  SiSquare,
  SiGoogleanalytics,
  SiMixpanel
} from 'react-icons/si';

// Custom SVG icons for brands without react-icons
function MakeIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-4.5H7.5L13 6.5v4.5h3.5L11 17.5z"/>
    </svg>
  );
}

function N8nIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  );
}

function MondayIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="6" cy="12" r="3" fill="#FF3D57"/>
      <circle cx="12" cy="12" r="3" fill="#FFCB00"/>
      <circle cx="18" cy="12" r="3" fill="#00D647"/>
    </svg>
  );
}

const tools = [
  { name: 'Make', icon: MakeIcon, color: '#6C63FF', isCustom: true },
  { name: 'Zapier', icon: SiZapier, color: '#FF4F00' },
  { name: 'Slack', icon: SiSlack, color: '#4A154B' },
  { name: 'HubSpot', icon: SiHubspot, color: '#FF7A59' },
  { name: 'Salesforce', icon: SiSalesforce, color: '#00A1E0' },
  { name: 'Airtable', icon: SiAirtable, color: '#18BFFF' },
  { name: 'n8n', icon: N8nIcon, color: '#EA4B71', isCustom: true },
  { name: 'Monday', icon: MondayIcon, color: '#FF3D57', isCustom: true },
  { name: 'Notion', icon: SiNotion, color: '#000000' },
  { name: 'Shopify', icon: SiShopify, color: '#96BF48' },
  { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
  { name: 'Twilio', icon: SiTwilio, color: '#F22F46' },
  { name: 'OpenAI', icon: SiOpenai, color: '#412991' },
  { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'GitHub', icon: SiGithub, color: '#181717' },
  { name: 'Mailchimp', icon: SiMailchimp, color: '#FFE01B' },
  { name: 'Asana', icon: SiAsana, color: '#F06A6A' },
  { name: 'Trello', icon: SiTrello, color: '#0052CC' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Zendesk', icon: SiZendesk, color: '#03363D' },
  { name: 'Intercom', icon: SiIntercom, color: '#1F8DED' },
  { name: 'Jira', icon: SiJira, color: '#0052CC' },
  { name: 'Dropbox', icon: SiDropbox, color: '#0061FF' },
  { name: 'Zoom', icon: SiZoom, color: '#2D8CFF' },
  { name: 'Calendly', icon: SiCalendly, color: '#006BFF' },
  { name: 'ClickUp', icon: SiClickup, color: '#7B68EE' },
  { name: 'Linear', icon: SiLinear, color: '#5E6AD2' },
  { name: 'Webflow', icon: SiWebflow, color: '#4353FF' },
  { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
  { name: 'Meta', icon: SiMeta, color: '#0081FB' },
  { name: 'Google Drive', icon: SiGoogledrive, color: '#4285F4' },
  { name: 'Sheets', icon: SiGooglesheets, color: '#34A853' },
  { name: 'Discord', icon: SiDiscord, color: '#5865F2' },
  { name: 'Telegram', icon: SiTelegram, color: '#26A5E4' },
  { name: 'WhatsApp', icon: SiWhatsapp, color: '#25D366' },
  { name: 'AWS', icon: SiAmazonwebservices, color: '#FF9900' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
  { name: 'Redis', icon: SiRedis, color: '#DC382D' },
  { name: 'Elasticsearch', icon: SiElasticsearch, color: '#005571' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Supabase', icon: SiSupabase, color: '#3FCF8E' },
  { name: 'Vercel', icon: SiVercel, color: '#000000' },
  { name: 'Netlify', icon: SiNetlify, color: '#00C7B7' },
  { name: 'Heroku', icon: SiHeroku, color: '#430098' },
  { name: 'DigitalOcean', icon: SiDigitalocean, color: '#0080FF' },
  { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020' },
];

function LogoItem({ tool }: { tool: typeof tools[0] }) {
  const IconComponent = tool.icon;
  
  return (
    <div 
      className="flex items-center justify-center mx-6 md:mx-10 flex-shrink-0"
      data-testid={`logo-${tool.name.toLowerCase()}`}
    >
      <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
        <IconComponent 
          className="h-7 w-7 md:h-9 md:w-9" 
          style={{ color: tool.color }}
          aria-hidden="true"
        />
        <span className="text-base md:text-lg font-semibold text-foreground hidden sm:block">
          {tool.name}
        </span>
      </div>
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
