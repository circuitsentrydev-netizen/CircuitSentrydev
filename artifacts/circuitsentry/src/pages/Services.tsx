import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, ShieldAlert, Lightbulb, BatteryCharging, Home, Building2, Sun } from "lucide-react";

const SERVICES_LIST = [
  { id: "residential", name: "Residential Wiring", price: "Starts at R1,500", icon: Home, desc: "Complete home rewiring, extensions, and renovations. Ensure your family's safety with compliant modern wiring." },
  { id: "commercial", name: "Commercial Wiring", price: "Starts at R3,500", icon: Building2, desc: "Heavy-duty 3-phase installations, office fit-outs, and commercial property maintenance." },
  { id: "panel", name: "Panel Upgrades", price: "Starts at R2,500", icon: BatteryCharging, desc: "DB board upgrades to handle modern loads. Essential for older homes or expanding businesses." },
  { id: "lighting", name: "Lighting Installation", price: "Starts at R800", icon: Lightbulb, desc: "Interior, exterior, and security lighting design and setup. Energy-efficient LED conversions." },
  { id: "safety", name: "Safety Inspections", price: "Starts at R600", icon: ShieldAlert, desc: "Thorough fault-finding, CoC (Certificate of Compliance) inspections, and preventative diagnostics." },
  { id: "emergency", name: "Emergency Repairs", price: "Starts at R1,200", icon: Zap, desc: "Rapid response to power failures, tripping breakers, and dangerous sparking." },
  { id: "solar", name: "Solar & Inverter Setup", price: "Starts at R8,000", icon: Sun, desc: "Beat loadshedding with professional hybrid inverter, battery, and solar panel integrations." },
];

export default function Services() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Our Expertise</h1>
          <p className="text-lg text-muted-foreground">
            From basic residential fixes to complex commercial systems, CircuitSentry provides top-tier electrical solutions across the board.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/50 hover:border-primary/40 rounded-2xl p-6 flex flex-col group transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{service.name}</h3>
              <p className="text-muted-foreground text-sm flex-grow mb-6">{service.desc}</p>
              
              <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                <span className="font-medium text-primary bg-primary/10 px-3 py-1 rounded-md text-sm">
                  {service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 glass-panel rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Ready to get started?</h3>
            <p className="text-muted-foreground">Use our smart calculator to get a specialized quote based on your exact needs.</p>
          </div>
          <Link href="/quote">
            <Button size="lg" className="bg-[#2563EB] text-black font-extrabold uppercase tracking-wide">
              Calculate Cost
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
