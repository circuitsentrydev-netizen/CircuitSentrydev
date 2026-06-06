import { Link } from "wouter";
import { Zap, Mail, Phone, MapPin, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Zap className="w-6 h-6 text-primary" />
              <span className="font-display font-bold text-xl tracking-wide text-foreground">
                Circuit<span className="text-primary">Sentry</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              South Africa's premier electrical services and diagnostics company. Reliable, safe, and professional power solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold mb-6 text-foreground">Navigation</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/quote" className="hover:text-primary transition-colors">Cost Calculator</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/payment" className="hover:text-primary transition-colors">Make a Payment</Link></li>
              <li><Link href="/policies" className="hover:text-primary transition-colors">Policies & Terms</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h4 className="font-display font-bold mb-6 text-foreground">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+27680459825" className="hover:text-primary transition-colors">068 045 9825</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span>contact@circuitsentry.co.za</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>South Africa (Nationwide Network)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CircuitSentry. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/policies" className="flex items-center gap-1.5 text-xs text-muted-foreground/70 hover:text-primary transition-colors">
              <FileText className="w-3 h-3" /> Terms & Privacy
            </Link>
            <Link href="/admin/login" className="text-xs text-muted-foreground/50 hover:text-primary transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
