import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useState, useEffect } from "react";
import { Award } from "lucide-react";
import goldPartnerImage1 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(2)_1765282021845.jpg';
import goldPartnerImage2 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(1)_1765282656495.jpg';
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
  { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'GitHub', icon: SiGithub, color: '#181717' },
  { name: 'Intercom', icon: SiIntercom, color: '#1F8DED' },
  { name: 'Zendesk', icon: SiZendesk, color: '#03363D' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Mailchimp', icon: SiMailchimp, color: '#FFE01B' },
  { name: 'Asana', icon: SiAsana, color: '#F06A6A' },
  { name: 'Trello', icon: SiTrello, color: '#0052CC' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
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

const heroImages = [
  { src: goldPartnerImage1, alt: 'Growwstacks team celebrating Make.com Platinum Partner certification' },
  { src: goldPartnerImage2, alt: 'Growwstacks full team celebration for Platinum Partner achievement' },
];

const partners = [
  {
    name: "Make.com",
    title: "Platinum Partner",
    logo: "https://images.ctfassets.net/un655fb9wln6/5Et4pXlJwwGFm8EftPqbcN/cc7a97ff39ec9989706ca7c8cf3168de/make-logo-squeezed.png",
    logoAlt: "Make.com Logo",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    hoverColor: "hover:border-purple-500/50",
    transparentBg: true,
  },
  {
    name: "Monday.com",
    title: "Master Partner",
    // Using Monday.com's logo
    logo: "https://dapulse-res.cloudinary.com/image/upload/f_auto,q_auto/remote_mondaycom_static/img/monday-logo-x2.png",
    logoAlt: "Monday.com Logo",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    hoverColor: "hover:border-pink-500/50",
    darkMode: false,
  },
  {
    name: "Zapier",
    title: "Certified Expert",
    // Using Zapier's logo
    logo: "https://cdn.zapier.com/zapier/images/logos/zapier-logo.png",
    logoAlt: "Zapier Logo",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    hoverColor: "hover:border-orange-500/50",
    darkMode: false,
  },
  {
    name: "n8n",
    title: "Integration Partner",
    // Using n8n's logo from their GitHub
    logo: "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    logoAlt: "n8n Logo",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    hoverColor: "hover:border-emerald-500/50",
    darkMode: false,
  },
];

function ToolLogoItem({ tool }: { tool: typeof tools[0] }) {
  const IconComponent = tool.icon;
  
  return (
    <div 
      className="flex items-center justify-center mx-6 md:mx-8 flex-shrink-0"
    >
      {IconComponent ? (
        <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
          <IconComponent 
            className="h-6 w-6 md:h-7 md:w-7" 
            style={{ color: tool.color }}
            aria-hidden="true"
          />
          <span className="text-sm md:text-base font-medium text-foreground hidden sm:block">
            {tool.name}
          </span>
        </div>
      ) : (
        <div 
          className="flex items-center gap-2 px-3 py-1.5 rounded-md opacity-70 hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: tool.color }}
        >
          <span className={`text-sm md:text-base font-semibold ${tool.textColor || 'text-foreground'}`}>
            {tool.name}
          </span>
        </div>
      )}
    </div>
  );
}

function ToolsMarqueeTrack({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  const animationClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';
  
  return (
    <div 
      className={`flex ${animationClass}`}
      aria-hidden="true"
    >
      {tools.map((tool, index) => (
        <ToolLogoItem key={`${tool.name}-${index}`} tool={tool} />
      ))}
    </div>
  );
}

function PartnerImageCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="relative rounded-2xl overflow-hidden shadow-xl bg-card border border-border">
        <div className="relative aspect-[16/10]">
          {heroImages.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              data-testid={`img-partner-carousel-${index}`}
            />
          ))}
        </div>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? 'bg-primary w-6'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              data-testid={`button-partner-slide-${index}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-4 -right-4 bg-card rounded-xl shadow-lg p-3 border border-border hidden md:flex items-center gap-2">
        <Award className="w-6 h-6 text-primary" />
        <div>
          <p className="font-semibold text-foreground text-sm">Make.com</p>
          <p className="text-xs text-muted-foreground">Platinum Partner</p>
        </div>
      </div>
    </div>
  );
}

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
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Certified Partners & Experts
          </h2>
          <p className="text-muted-foreground">
            Trusted by leading automation platforms worldwide
          </p>
        </div>

        {/* Two Column Layout: Gallery + Partner Cards */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Image Gallery */}
          <div className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}>
            <PartnerImageCarousel />
          </div>

          {/* Partner Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className={`group flex flex-col items-center p-5 lg:p-6 rounded-xl bg-card border border-card-border shadow-sm card-hover-lift transition-all duration-500 ${partner.hoverColor} ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`badge-${partner.name.toLowerCase().replace(/\./g, "")}`}
              >
                {/* Logo Container with fixed white background for dark mode visibility */}
                <div
                  className="relative w-full h-14 mb-3 flex items-center justify-center p-2 rounded-lg bg-white group-hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                {/* Partner Name */}
                <span className="text-base font-bold text-foreground text-center">
                  {partner.name}
                </span>

                {/* Partner Title/Badge */}
                <span
                  className={`text-sm text-center mt-1 font-medium ${partner.color}`}
                >
                  {partner.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scrolling Tools Marquee */}
        <div className="mt-16">
          <p className="text-center text-muted-foreground mb-6">
            We integrate with 100+ tools and platforms to automate your workflows
          </p>
          
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            {/* Gradient Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[hsl(var(--section-light-gray))] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[hsl(var(--section-light-gray))] to-transparent z-10 pointer-events-none" />

            {/* First Row - scrolling left */}
            <div 
              className="flex overflow-hidden py-3"
              role="marquee"
              aria-label="Integration partners scrolling left"
            >
              <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
                <ToolsMarqueeTrack direction="left" />
                <ToolsMarqueeTrack direction="left" />
              </div>
            </div>

            {/* Second Row - scrolling right */}
            <div 
              className="flex overflow-hidden py-3"
              role="marquee"
              aria-label="Integration partners scrolling right"
            >
              <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
                <ToolsMarqueeTrack direction="right" />
                <ToolsMarqueeTrack direction="right" />
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            And <span className="font-semibold text-primary">100+ more</span> integrations available
          </p>
        </div>
      </div>
    </section>
  );
}
