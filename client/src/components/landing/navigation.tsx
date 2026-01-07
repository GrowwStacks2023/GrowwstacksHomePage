import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/", isPage: true },
  { label: "Services", href: "/services", isPage: true },
  { label: "Frameworks", href: "/frameworks", isPage: true },
  { label: "Case Studies", href: "/case-studies", isPage: true },
  { label: "About", href: "/about", isPage: true },
  { label: "Careers", href: "/careers", isPage: true },
  { label: "Contact", href: "/contact", isPage: true },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const lastFocusableRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen && firstMenuItemRef.current) {
      requestAnimationFrame(() => firstMenuItemRef.current?.focus());
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMobileMenuOpen) return;

      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === "Tab") {
        const first = firstMenuItemRef.current;
        const last = lastFocusableRef.current;
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md border-b"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 lg:h-24">
            {/* LOGO */}
            <Link href="/" aria-label="Growwstacks home">
              <img
                src="YOUR_IMAGEKIT_CDN_URL"
                alt="Growwstacks logo"
                className="h-10 lg:h-14 w-[160px] lg:w-[220px] object-contain"
              />
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Link href="/contact" className="hidden sm:flex">
                <Button>Book Consultation</Button>
              </Link>

              <Button
                ref={menuButtonRef}
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={handleMenuToggle}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </nav>

        {/* MOBILE MENU */}
        {isMobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            className="lg:hidden fixed top-16 left-0 right-0 bg-background shadow-lg z-50"
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  ref={index === 0 ? firstMenuItemRef : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-base font-medium rounded-md hover:bg-accent"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-4">
                <Link href="/contact">
                  <Button ref={lastFocusableRef} className="w-full">
                    Book Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <div id="main-content" className="sr-only" tabIndex={-1} />
    </>
  );
}
