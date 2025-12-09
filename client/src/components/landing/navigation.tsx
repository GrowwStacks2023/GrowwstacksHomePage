import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Menu, X, ChevronRight } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home', isPage: false },
  { label: 'AI Solutions', href: '#ai-solutions', isPage: false },
  { label: 'Frameworks', href: '#frameworks', isPage: false },
  { label: 'Case Studies', href: '#case-studies', isPage: false },
  { label: 'Services', href: '#services', isPage: false },
  { label: 'Tools', href: '#tools', isPage: false },
  { label: 'Careers', href: '/careers', isPage: true },
  { label: 'Contact', href: '#contact', isPage: false },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const lastFocusableRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Focus management when menu opens
  useEffect(() => {
    if (isMobileMenuOpen && firstMenuItemRef.current) {
      // Small delay to ensure DOM is ready
      requestAnimationFrame(() => {
        firstMenuItemRef.current?.focus();
      });
    }
  }, [isMobileMenuOpen]);

  // Keyboard handling for focus trap and escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMobileMenuOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      // Focus trap logic
      if (e.key === 'Tab') {
        const firstFocusable = firstMenuItemRef.current;
        const lastFocusable = lastFocusableRef.current;

        if (!firstFocusable || !lastFocusable) return;

        if (e.shiftKey) {
          // Shift+Tab: if on first element, move to last
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          // Tab: if on last element, move to first
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const closeMenuAndScroll = useCallback((href: string) => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleMenuToggle = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    } else {
      setIsMobileMenuOpen(true);
    }
  };

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-md border-b border-border'
            : 'bg-transparent'
        }`}
        data-testid="navigation-header"
      >
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-1 group"
              data-testid="link-logo"
              aria-label="Growwstacks - Go to homepage"
            >
              <span className="text-xl lg:text-2xl font-bold text-foreground">
                Growwstacks
              </span>
              <span className="flex text-primary group-hover:translate-x-1 transition-transform" aria-hidden="true">
                <ChevronRight className="h-5 w-5 -mr-2" />
                <ChevronRight className="h-5 w-5" />
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                item.isPage ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover-elevate"
                    data-testid={`link-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover-elevate"
                    data-testid={`link-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {item.label}
                  </a>
                )
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              
              <Button
                onClick={() => scrollToSection('#contact')}
                className="hidden sm:flex"
                data-testid="button-book-consultation"
              >
                Book Consultation
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                ref={menuButtonRef}
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={handleMenuToggle}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 top-16 bg-black/50 z-40"
            onClick={() => {
              setIsMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />
        )}

        {/* Mobile Menu - Only render when open for proper accessibility */}
        {isMobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            id="mobile-menu"
            className="lg:hidden fixed top-16 left-0 right-0 bg-background/98 backdrop-blur-lg border-b border-border shadow-lg z-50 animate-in fade-in slide-in-from-top-2 duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="px-4 py-6 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navItems.map((item, index) => (
                item.isPage ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    ref={index === 0 ? firstMenuItemRef : undefined}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      closeMenuAndScroll(item.href);
                    }}
                    className="block px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {item.label}
                  </a>
                )
              ))}
              <div className="pt-4">
                <Button
                  ref={lastFocusableRef}
                  onClick={() => closeMenuAndScroll('#contact')}
                  className="w-full"
                  data-testid="button-mobile-book-consultation"
                >
                  Book Consultation
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hidden anchor for skip link */}
      <div id="main-content" className="sr-only" tabIndex={-1}>Main content starts here</div>
    </>
  );
}
