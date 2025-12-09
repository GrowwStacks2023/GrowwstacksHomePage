import { Link } from 'wouter';
import { ChevronRight, Heart, Twitter } from 'lucide-react';
import { SiYoutube, SiLinkedin } from 'react-icons/si';

const footerLinks = {
  company: [
    { label: 'About Us', href: '/about', isPage: true },
    { label: 'Careers', href: '/careers', isPage: true },
    { label: 'Case Studies', href: '/case-studies', isPage: true },
    { label: 'Contact', href: '/contact', isPage: true },
  ],
  services: [
    { label: 'AI Solutions', href: '/services', isPage: true },
    { label: 'Automation Frameworks', href: '/frameworks', isPage: true },
    { label: 'Make.com Automation', href: '/services', isPage: true },
    { label: 'Voice AI Agents', href: '/services', isPage: true },
    { label: 'CRM Integration', href: '/services', isPage: true },
  ],
  resources: [
    { label: 'Services', href: '/services', isPage: true },
    { label: 'Frameworks', href: '/frameworks', isPage: true },
    { label: 'Case Studies', href: '/case-studies', isPage: true },
    { label: 'About', href: '/about', isPage: true },
  ],
  contact: [
    { label: 'contact@growwstacks.com', href: 'mailto:contact@growwstacks.com', isPage: false },
    { label: '+91-971 333 9155', href: 'tel:+919713339155', isPage: false },
  ],
};

const socialLinks = [
  { icon: SiYoutube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: SiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-1 mb-4 group"
              data-testid="link-footer-logo"
            >
              <span className="text-xl font-bold text-foreground">
                Growwstacks
              </span>
              <span className="flex text-primary group-hover:translate-x-1 transition-transform">
                <ChevronRight className="h-5 w-5 -mr-2" />
                <ChevronRight className="h-5 w-5" />
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              Automating Success, One Business at a Time
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background border border-border hover:border-primary/30 hover:bg-primary/10 transition-colors"
                  aria-label={social.label}
                  data-testid={`link-footer-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {link.isPage ? (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  {link.isPage ? (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/[\s.]+/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/[\s.]+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  {link.isPage ? (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-resource-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-resource-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.includes('@') ? 'email' : 'phone'}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; 2025 Growwstacks. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-privacy-policy"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-terms-of-service"
              >
                Terms of Service
              </a>
            </div>

            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> in Bhopal, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
