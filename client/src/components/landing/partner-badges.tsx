import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useState, useEffect } from "react";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import goldPartnerImage1 from "@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(2)_1765282021845.jpg";
import goldPartnerImage2 from "@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(1)_1765282656495.jpg";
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
} from "react-icons/si";

const tools = [
  { name: "Make", icon: null, color: "#6C63FF", textColor: "text-white" },
  { name: "Zapier", icon: SiZapier, color: "#FF4F00" },
  { name: "Slack", icon: SiSlack, color: "#4A154B" },
  { name: "HubSpot", icon: SiHubspot, color: "#FF7A59" },
  { name: "Salesforce", icon: SiSalesforce, color: "#00A1E0" },
  { name: "Airtable", icon: SiAirtable, color: "#18BFFF" },
  { name: "n8n", icon: null, color: "#EA4B71", textColor: "text-white" },
  { name: "Monday", icon: null, color: "#FF3D57", textColor: "text-white" },
  { name: "Notion", icon: SiNotion, color: "#000000" },
  { name: "Shopify", icon: SiShopify, color: "#96BF48" },
  { name: "Stripe", icon: SiStripe, color: "#635BFF" },
  { name: "Twilio", icon: SiTwilio, color: "#F22F46" },
  { name: "OpenAI", icon: SiOpenai, color: "#412991" },
  { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "Intercom", icon: SiIntercom, color: "#1F8DED" },
  { name: "Zendesk", icon: SiZendesk, color: "#03363D" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Mailchimp", icon: SiMailchimp, color: "#FFE01B" },
  { name: "Asana", icon: SiAsana, color: "#F06A6A" },
  { name: "Trello", icon: SiTrello, color: "#0052CC" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Jira", icon: SiJira, color: "#0052CC" },
  { name: "Dropbox", icon: SiDropbox, color: "#0061FF" },
  { name: "Zoom", icon: SiZoom, color: "#2D8CFF" },
  { name: "Calendly", icon: SiCalendly, color: "#006BFF" },
  { name: "ClickUp", icon: SiClickup, color: "#7B68EE" },
  { name: "Linear", icon: SiLinear, color: "#5E6AD2" },
  { name: "Webflow", icon: SiWebflow, color: "#4353FF" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B" },
  { name: "Meta", icon: SiMeta, color: "#0081FB" },
  { name: "Google Drive", icon: SiGoogledrive, color: "#4285F4" },
  { name: "Sheets", icon: SiGooglesheets, color: "#34A853" },
  { name: "Discord", icon: SiDiscord, color: "#5865F2" },
  { name: "Telegram", icon: SiTelegram, color: "#26A5E4" },
  { name: "WhatsApp", icon: SiWhatsapp, color: "#25D366" },
  { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Elasticsearch", icon: SiElasticsearch, color: "#005571" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
  { name: "Vercel", icon: SiVercel, color: "#000000" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
  { name: "Heroku", icon: SiHeroku, color: "#430098" },
  { name: "DigitalOcean", icon: SiDigitalocean, color: "#0080FF" },
  { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
];

const heroImages = [
  {
    src: goldPartnerImage1,
    alt: "Growwstacks team celebrating Make.com Platinum Partner certification",
  },
  {
    src: goldPartnerImage2,
    alt: "Growwstacks full team celebration for Platinum Partner achievement",
  },
];

const partners = [
  {
    name: "Make.com",
    title: "Platinum Partner",
    logo: "https://www.make.com/en/wp-content/uploads/2024/11/make-logo.svg",
    logoAlt: "Make.com Logo",
    color: "text-purple-600",
    bgColor: "bg-gradient-to-br from-purple-50 to-purple-100/50",
    borderColor: "border-purple-200",
    hoverColor: "hover:border-purple-400 hover:shadow-purple-200",
    icon: Sparkles,
    iconColor: "text-purple-600",
  },
  {
    name: "Monday.com",
    title: "Master Partner",
    logo: "https://dapulse-res.cloudinary.com/image/upload/f_auto,q_auto/remote_mondaycom_static/img/monday-logo-x2.png",
    logoAlt: "Monday.com Logo",
    color: "text-pink-600",
    bgColor: "bg-gradient-to-br from-pink-50 to-pink-100/50",
    borderColor: "border-pink-200",
    hoverColor: "hover:border-pink-400 hover:shadow-pink-200",
    icon: Award,
    iconColor: "text-pink-600",
  },
  {
    name: "Zapier",
    title: "Certified Expert",
    logo: "https://cdn.zapier.com/zapier/images/logos/zapier-logo.png",
    logoAlt: "Zapier Logo",
    color: "text-orange-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-orange-100/50",
    borderColor: "border-orange-200",
    hoverColor: "hover:border-orange-400 hover:shadow-orange-200",
    icon: CheckCircle2,
    iconColor: "text-orange-600",
  },
  {
    name: "n8n",
    title: "Integration Partner",
    logo: "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    logoAlt: "n8n Logo",
    color: "text-rose-600",
    bgColor: "bg-gradient-to-br from-rose-50 to-rose-100/50",
    borderColor: "border-rose-200",
    hoverColor: "hover:border-rose-400 hover:shadow-rose-200",
    icon: CheckCircle2,
    iconColor: "text-rose-600",
  },
];

function ToolLogoItem({ tool }: { tool: (typeof tools)[0] }) {
  const IconComponent = tool.icon;

  return (
    <div className="flex items-center justify-center mx-6 md:mx-8 flex-shrink-0">
      {IconComponent ? (
        <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-all duration-300 group">
          <IconComponent
            className="h-7 w-7 md:h-8 md:w-8 group-hover:scale-110 transition-transform duration-300"
            style={{ color: tool.color }}
            aria-hidden="true"
          />
          <span className="text-sm md:text-base font-medium text-foreground hidden sm:block">
            {tool.name}
          </span>
        </div>
      ) : (
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-lg opacity-60 hover:opacity-100 transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: tool.color }}
        >
          <span
            className={`text-sm md:text-base font-bold ${tool.textColor || "text-foreground"}`}
          >
            {tool.name}
          </span>
        </div>
      )}
    </div>
  );
}

function ToolsMarqueeTrack({
  direction = "left",
}: {
  direction?: "left" | "right";
}) {
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className={`flex ${animationClass}`} aria-hidden="true">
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
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-full">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-card border-2 border-border h-full">
        <div className="relative aspect-[4/3] lg:aspect-[16/10]">
          {heroImages.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
              data-testid={`img-partner-carousel-${index}`}
            />
          ))}

          {/* Overlay gradient for better badge visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? "bg-white w-8 shadow-lg"
                  : "bg-white/60 w-2 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
              data-testid={`button-partner-slide-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-5 -right-5 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl shadow-2xl p-4 border-2 border-white hidden lg:flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-lg">
          <Award className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-sm">Make.com</p>
          <p className="text-xs text-purple-100 font-medium">
            Platinum Partner
          </p>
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
      className="py-20 lg:py-28 section-light-gray relative overflow-hidden"
      data-testid="section-partners"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Certified Excellence
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted Automation Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Officially certified by the world's leading automation platforms
          </p>
        </div>

        {/* Main Content: Image Gallery + Partner Cards */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20">
          {/* Image Gallery - Left Side */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <PartnerImageCarousel />
          </div>

          {/* Partner Cards Grid - Right Side */}
          <div className="grid grid-cols-2 gap-5 lg:gap-6">
            {partners.map((partner, index) => {
              const IconComponent = partner.icon;
              return (
                <div
                  key={partner.name}
                  className={`group relative flex flex-col items-center p-6 lg:p-7 rounded-2xl bg-card border-2 ${partner.borderColor} shadow-lg hover:shadow-2xl transition-all duration-500 ${partner.hoverColor} ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                  data-testid={`badge-${partner.name.toLowerCase().replace(/\./g, "")}`}
                >
                  {/* Gradient background on hover */}
                  <div
                    className={`absolute inset-0 ${partner.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
                  />

                  {/* Icon Badge */}
                  <div className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg border-2 border-border group-hover:scale-110 transition-transform duration-300">
                    {IconComponent && (
                      <IconComponent
                        className={`w-4 h-4 ${partner.iconColor}`}
                      />
                    )}
                  </div>

                  {/* Logo Container */}
                  <div className="relative w-full h-16 mb-4 flex items-center justify-center p-3 rounded-xl bg-white shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                    <img
                      src={partner.logo}
                      alt={partner.logoAlt}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to text if image fails
                        const container = e.currentTarget.parentElement;
                        if (container) {
                          container.innerHTML = `<span class="text-lg font-bold text-foreground">${partner.name}</span>`;
                        }
                      }}
                    />
                  </div>

                  {/* Partner Name */}
                  <h3 className="text-base lg:text-lg font-bold text-foreground text-center mb-1">
                    {partner.name}
                  </h3>

                  {/* Partner Title/Badge */}
                  <span
                    className={`text-sm text-center font-semibold ${partner.color} px-3 py-1 rounded-full bg-white/50`}
                  >
                    {partner.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scrolling Tools Marquee Section */}
        <div className="mt-24">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-foreground mb-3">
              100+ Platform Integrations
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Seamlessly connect your favorite tools and automate workflows
              across your entire tech stack
            </p>
          </div>

          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            {/* Gradient Masks - Adjusted for better visibility */}
            <div className="absolute left-0 top-0 bottom-0 w-32 md:w-40 bg-gradient-to-r from-[hsl(var(--section-light-gray))] via-[hsl(var(--section-light-gray))] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 md:w-40 bg-gradient-to-l from-[hsl(var(--section-light-gray))] via-[hsl(var(--section-light-gray))] to-transparent z-10 pointer-events-none" />

            {/* Scrolling tracks with better spacing */}
            <div
              className="flex overflow-hidden py-4 mb-2"
              role="marquee"
              aria-label="Integration partners scrolling left"
            >
              <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
                <ToolsMarqueeTrack direction="left" />
                <ToolsMarqueeTrack direction="left" />
              </div>
            </div>

            <div
              className="flex overflow-hidden py-4"
              role="marquee"
              aria-label="Integration partners scrolling right"
            >
              <div className="flex motion-reduce:animate-none motion-reduce:justify-center">
                <ToolsMarqueeTrack direction="right" />
                <ToolsMarqueeTrack direction="right" />
              </div>
            </div>
          </div>

          {/* Bottom CTA text */}
          <div className="text-center mt-10">
            <p className="text-muted-foreground">
              Don't see your tool?{" "}
              <span className="font-bold text-primary">
                We integrate with 100+ more platforms
              </span>{" "}
              — custom integrations available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
