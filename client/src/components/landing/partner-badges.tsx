import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useState, useEffect } from "react";
import { Award } from "lucide-react";
import goldPartnerImage1 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(2)_1765282021845.jpg';
import goldPartnerImage2 from '@assets/Gold_Partner_Celebrations_-_GrowwStacks_2024_(1)_1765282656495.jpg';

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
                {/* Logo Container with fixed height for consistency */}
                <div
                  className={`relative w-full h-14 mb-3 flex items-center justify-center p-2 rounded-lg ${partner.bgColor} group-hover:scale-105 transition-transform duration-300`}
                >
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt}
                    className={`max-w-full max-h-full object-contain ${
                      (partner as any).transparentBg ? 'dark:invert-0' : ''
                    }`}
                    style={{
                      mixBlendMode: (partner as any).transparentBg ? 'multiply' : 'normal',
                    }}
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
      </div>
    </section>
  );
}
