import { Link, useLocation } from "wouter";
import { Zap, Menu, X, ShieldCheck, CreditCard } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/contact", label: "Contact" },
  { href: "/payment", label: "Pay Now" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-background/80 backdrop-blur-lg border-border/50 shadow-lg" : "bg-transparent py-2"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
            <Zap className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide">
            Circuit<span className="text-primary">Sentry</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative py-2",
                location === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
              {location === link.href && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary rounded-t-full shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
              )}
            </Link>
          ))}

          {/* Admin Portal Link */}
          <Link href="/admin/login">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "flex items-center gap-1.5 text-xs font-semibold border border-border/50 hover:border-primary/50 hover:text-primary transition-all",
                location.startsWith("/admin") ? "text-primary border-primary/50 bg-primary/5" : "text-muted-foreground"
              )}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </Button>
          </Link>

          <a href="tel:+27680459825" className="ml-2">
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">
              Call Now
            </Button>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-panel border-t-0 p-4 flex flex-col gap-3 animate-in slide-in-from-top-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "p-4 rounded-xl font-medium transition-colors",
                location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setMobileMenuOpen(false)}
            className="p-4 rounded-xl font-medium transition-colors text-muted-foreground hover:bg-secondary flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            Admin Portal
          </Link>
          <a href="tel:+27680459825" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full mt-2">Call 068 045 9825</Button>
          </a>
        </div>
      )}
    </header>
  );
}
