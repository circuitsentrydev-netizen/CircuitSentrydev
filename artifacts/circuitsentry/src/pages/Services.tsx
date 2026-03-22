import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Code2, Globe, LayoutDashboard, Smartphone, Unlock, Church, GraduationCap, Building2, Star } from "lucide-react";

const SERVICES_LIST = [
  {
    id: "software",
    name: "Software Development",
    price: "Custom Quote",
    icon: Code2,
    desc: "Custom software solutions built for your business — from web apps and APIs to automation tools. Scalable, modern, and built to grow with you.",
    image: `${import.meta.env.BASE_URL}images/dev-coding.png`,
  },
  {
    id: "webdesign",
    name: "Web Design",
    price: "From R3,500",
    icon: Globe,
    desc: "Professional, mobile-friendly websites that look great and convert visitors into clients. We design for churches, schools, businesses, and individuals.",
    image: `${import.meta.env.BASE_URL}images/web-dev.png`,
  },
  {
    id: "platforms",
    name: "Digital Platforms",
    price: "Custom Quote",
    icon: LayoutDashboard,
    desc: "Management platforms, booking systems, school portals, church management systems, and more. Purpose-built for institutions that need structure and efficiency.",
    image: `${import.meta.env.BASE_URL}images/dev-platform.png`,
  },
  {
    id: "cellphones",
    name: "Cellphone Repairs",
    price: "From R150",
    icon: Smartphone,
    desc: "Professional cellphone repairs — broken screens, batteries, charging ports, software issues, and more. Fast turnaround, quality parts.",
    image: null,
    gallery: [
      `${import.meta.env.BASE_URL}images/repair1.jpg`,
      `${import.meta.env.BASE_URL}images/repair2.jpg`,
      `${import.meta.env.BASE_URL}images/repair3.jpg`,
    ],
  },
  {
    id: "unlock",
    name: "Unlock PJOY Phones",
    price: "From R200",
    icon: Unlock,
    desc: "Specialist unlocking service for PJOY locked phones. Quick, reliable, and done right the first time. Bring your device in or contact us on WhatsApp.",
    image: null,
  },
];

const CLIENTS = [
  { icon: Church, label: "Churches", desc: "Management systems, websites, and digital tools for congregations of all sizes." },
  { icon: GraduationCap, label: "Schools", desc: "School portals, fee management, communication platforms, and websites." },
  { icon: Building2, label: "Institutions & Businesses", desc: "Custom platforms and web presence for any organization or enterprise." },
];

export default function Services() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            From custom software and web design to cellphone repairs and phone unlocking — CircuitSentry delivers reliable tech solutions for individuals, churches, schools, and businesses.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {SERVICES_LIST.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/50 hover:border-primary/40 rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Gallery for cellphone repairs */}
              {service.gallery && (
                <div className="grid grid-cols-3 h-48">
                  {service.gallery.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Cellphone repair ${idx + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  ))}
                </div>
              )}

              {/* Single image */}
              {service.image && !service.gallery && (
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                </div>
              )}

              <div className="p-6 flex flex-col flex-grow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{service.name}</h3>
                <p className="text-muted-foreground text-sm flex-grow mb-6">{service.desc}</p>

                <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                  <span className="font-medium text-primary bg-primary/10 px-3 py-1 rounded-md text-sm">
                    {service.price}
                  </span>
                  <a
                    href="https://wa.me/27680459825"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    WhatsApp →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Meet the Team */}
        <div className="mb-20">
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-80 md:h-auto overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/owner1.jpg`}
                  alt="CircuitSentry founder"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/60 hidden md:block" />
              </div>
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-primary fill-primary/50" />
                  <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Us</span>
                </div>
                <h2 className="text-3xl font-display font-bold text-white mb-4">Built by Passionate Tech Professionals</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  CircuitSentry was founded with one goal: to make professional tech services accessible to everyone in South Africa — from individuals needing a phone repaired, to churches and schools needing digital platforms.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <a href="https://wa.me/27680459825" target="_blank" rel="noreferrer">
                    <Button size="sm" className="bg-[#25D366] text-white hover:bg-[#20bd5a]">Chat on WhatsApp</Button>
                  </a>
                  <Link href="/contact">
                    <Button size="sm" variant="outline">Send a Message</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Who We Serve */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-white mb-3">Who We Serve</h2>
            <p className="text-muted-foreground">We build tech solutions for a wide range of organizations across South Africa.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {CLIENTS.map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border/50 rounded-2xl p-8 text-center hover:border-primary/40 transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <client.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{client.label}</h3>
                <p className="text-muted-foreground text-sm">{client.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="glass-panel rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Need something built?</h3>
            <p className="text-muted-foreground">Get an estimate or chat directly with us on WhatsApp.</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link href="/quote">
              <Button size="lg" className="bg-[#2563EB] text-black font-extrabold uppercase tracking-wide">
                Get Estimate
              </Button>
            </Link>
            <a href="https://wa.me/27680459825" target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline">
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
