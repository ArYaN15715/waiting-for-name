import { Button } from "@/components/ui/button";
import { CALL_LINK, WHATSAPP_LINK } from "@/data/properties";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Approach", href: "#approach" },
  { label: "Properties", href: "#properties" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/90 backdrop-blur-md border-b border-border shadow-subtle"
            : "bg-card border-b border-border"
        }`}
        data-ocid="header"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex flex-col leading-tight text-left"
              data-ocid="brand.link"
            >
              <span className="font-display text-lg font-700 tracking-wide text-foreground group-hover:text-primary transition-colors duration-200">
                Vasundhara
              </span>
              <span className="font-body text-xs font-500 tracking-widest uppercase text-muted-foreground leading-none gold-underline pb-0.5">
                Properties
              </span>
            </button>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-6"
              data-ocid="nav.desktop"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="font-body text-sm font-500 text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-250" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={CALL_LINK}
                className="flex items-center gap-1.5 text-sm font-body font-500 text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-ocid="header.call_button"
              >
                <Phone className="w-3.5 h-3.5" />
                7572905655
              </a>
              <Button
                asChild
                size="sm"
                className="gold-gradient text-charcoal font-display font-600 text-xs tracking-wide shadow-gold-sm hover:shadow-gold-md transition-smooth border-0"
                data-ocid="header.whatsapp_button"
              >
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu_toggle"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div
            className="md:hidden bg-card border-t border-border px-4 pt-4 pb-5 flex flex-col gap-4"
            data-ocid="nav.mobile_menu"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                  setMenuOpen(false);
                }}
                className="font-body text-sm font-500 text-muted-foreground hover:text-foreground gold-left-border transition-colors duration-200 py-1"
                data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2 border-t border-border">
              <a
                href={CALL_LINK}
                className="flex-1 text-center border border-border rounded px-3 py-2 text-sm font-body font-500 text-foreground hover:border-primary transition-smooth"
                data-ocid="nav.mobile.call_button"
              >
                Call Now
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center gold-gradient rounded px-3 py-2 text-sm font-display font-600 text-charcoal"
                data-ocid="nav.mobile.whatsapp_button"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content — extra bottom padding on mobile for sticky CTA bar */}
      <main className="flex-1 pb-14 md:pb-0">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border" data-ocid="footer">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="font-display text-base font-700 text-foreground">
                Vasundhara Properties
              </span>
              <span className="font-body text-xs text-muted-foreground">
                Professional Property Services · Vadodara
              </span>
            </div>

            <div className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <p className="font-body text-xs text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors duration-200"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
