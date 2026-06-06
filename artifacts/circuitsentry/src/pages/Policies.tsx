import { FileText, RotateCcw, Shield, Mail } from "lucide-react";

const sections = [
  {
    id: "terms",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    title: "Terms of Service",
    items: [
      {
        heading: "Services",
        text: "CircuitSentry provides professional software development (websites, custom systems) and electronic/mobile device repair services.",
      },
      {
        heading: "Project Scope",
        text: "Software projects are guided by an agreed scope. Changes to the scope may result in altered timelines and updated pricing.",
      },
      {
        heading: "Data & Backups",
        text: "Customers must back up all data on devices before repairs and maintain backups of hosting environments during software integration. CircuitSentry is not liable for any data loss.",
      },
      {
        heading: "Liability",
        text: "CircuitSentry is not liable for any indirect or consequential damages arising from our software, website, or repair services.",
      },
      {
        heading: "Governing Law",
        text: "These terms are governed by the laws of the Republic of South Africa.",
      },
    ],
  },
  {
    id: "refund",
    icon: RotateCcw,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/30",
    title: "Refund & Cancellation Policy",
    items: [
      {
        heading: "Software Project Termination Fee",
        text: "If a software project is cancelled or terminated mid-development by the client, a project termination fee of R740 will be charged, alongside billing for any milestones already completed. Upfront deposits are non-refundable once development or research begins.",
      },
      {
        heading: "Digital Deliverables",
        text: "No refunds are issued once final software deployment, source code transfer, or website launching has occurred.",
      },
      {
        heading: "Repair Cancellations",
        text: "You can cancel a repair booking for a full refund before we receive the device. Once diagnostics begin, the basic diagnostic fee is non-refundable.",
      },
      {
        heading: "1-Week Repair Warranty",
        text: "We offer a 1-week workmanship warranty on parts replaced and repairs conducted. This excludes subsequent accidental damage, liquid damage, software tampering, or third-party repairs.",
      },
      {
        heading: "Refund Processing",
        text: "Approved refunds are processed via Paystack back to the original payment method within 5 to 10 business days.",
      },
    ],
  },
  {
    id: "privacy",
    icon: Shield,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/30",
    title: "Privacy Policy (POPIA Compliant)",
    items: [
      {
        heading: "Data Collection",
        text: "We collect necessary personal details (name, contact info, device specs, or system credentials) strictly to deliver your services and process payments.",
      },
      {
        heading: "Payment Security",
        text: "All online payments are handled securely via Paystack. CircuitSentry does not store or have access to your credit card or banking details.",
      },
      {
        heading: "Data Sharing",
        text: "We do not sell or rent your information. Data is only shared with trusted partners (like couriers or secure hosting platforms) necessary to fulfill your service.",
      },
      {
        heading: "Contact Us",
        text: "For any privacy or data queries, contact us at circuitsentrydev@gmail.com.",
        email: "circuitsentrydev@gmail.com",
      },
    ],
  },
];

export default function Policies() {
  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-5 border border-primary/20">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">Policies & Terms</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            CircuitSentry's terms, refund policy, and privacy guidelines — effective for all services provided.
          </p>
          <p className="text-xs text-muted-foreground mt-4">Last updated: June 2025 &nbsp;·&nbsp; Governed by the laws of the Republic of South Africa</p>
        </div>

        <nav className="flex flex-wrap gap-2 justify-center mb-12">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all hover:opacity-90 ${s.bg} ${s.color}`}
            >
              {s.title}
            </a>
          ))}
        </nav>

        <div className="space-y-10">
          {sections.map((section, si) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className={`rounded-2xl border p-6 scroll-mt-28 ${section.bg}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-background/60 flex items-center justify-center border border-border/50 flex-shrink-0">
                    <Icon className={`w-5 h-5 ${section.color}`} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Section {si + 1}</span>
                    <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
                  </div>
                </div>

                <div className="space-y-5">
                  {section.items.map((item, i) => (
                    <div key={i} className="bg-background/40 rounded-xl p-4 border border-border/30">
                      <h3 className={`text-sm font-bold mb-1.5 ${section.color}`}>{item.heading}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.email
                          ? item.text.replace(item.email, "").trim().replace(/at\s*$/, "at ").concat("")
                          : item.text}
                        {item.email && (
                          <>
                            {" "}
                            <a href={`mailto:${item.email}`} className="text-primary underline font-medium">
                              {item.email}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-border/50 bg-card/40 p-6 text-center">
          <Mail className="w-7 h-7 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-bold text-foreground mb-1">Questions about these policies?</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Reach out to us directly and we'll respond as soon as possible.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="mailto:circuitsentrydev@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
            >
              <Mail className="w-4 h-4" />
              circuitsentrydev@gmail.com
            </a>
            <a
              href="https://wa.me/27680459825"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-500/20 transition-colors"
            >
              WhatsApp: 068 045 9825
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}
