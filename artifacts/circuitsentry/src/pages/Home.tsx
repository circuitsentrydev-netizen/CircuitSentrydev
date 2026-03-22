import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shield, Zap, Wrench, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/15 via-background to-background z-0" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full z-0 pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary w-fit text-sm font-medium">
              <Zap className="w-4 h-4 fill-primary/50" />
              Trusted Electrical Services in SA
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-tight text-white">
              Power You Can <br />
              <span className="text-gradient-primary">Trust & Rely On</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              CircuitSentry delivers premium electrical diagnostics, installations, and emergency repairs across South Africa. Safe, compliant, and professional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link href="/quote">
                <Button size="lg" className="w-full sm:w-auto group">
                  Calculate Quote
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="tel:+27680459825">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Emergency: 068 045 9825
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block h-[600px] glow-effect rounded-2xl"
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
              alt="CircuitSentry Professional Wiring"
              className="w-full h-full object-cover rounded-2xl border border-white/5 shadow-2xl"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 glass-panel p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Certified</p>
                <p className="font-display font-bold text-lg text-white">Master Electricians</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Our Core Expertise</h2>
            <p className="text-muted-foreground">Comprehensive electrical solutions tailored for residential and commercial environments.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Safety Inspections", desc: "Full diagnostic and compliance checks for your property's electrical grid." },
              { icon: Zap, title: "Wiring & Upgrades", desc: "Modernize your DB boards and complete wiring for new or existing structures." },
              { icon: Wrench, title: "Emergency Repairs", desc: "Fast-response fault finding and repairs available when you need them most." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-colors shadow-lg shadow-black/20"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="link" className="text-lg">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-12 lg:p-16 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
            <h2 className="text-4xl font-display font-bold mb-6 text-white relative z-10">Need a Project Estimate?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10">
              Use our smart calculator to get an instant cost range for your electrical needs, then chat directly with our team on WhatsApp.
            </p>
            <Link href="/quote" className="relative z-10">
              <Button size="lg" className="bg-[#2563EB] text-black font-extrabold hover:bg-blue-600 px-10 h-14 text-lg">
                Start Cost Calculator
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
