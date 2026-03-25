import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CreditCard, Smartphone, Building2, CheckCircle2, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useSubmitPayment } from "@workspace/api-client-react";

const BANK_DETAILS = {
  accountName: "CircuitSentry",
  bank: "TymeBank",
  accountNumber: "53004551598",
  accountType: "Current / Cheque",
  branchCode: "678910",
};

const PAYMENT_METHODS = [
  {
    id: "tymebank",
    label: "TymeBank EFT",
    icon: Building2,
    color: "text-[#00D4B4]",
    bg: "bg-[#00D4B4]/10 border-[#00D4B4]/30",
    steps: [
      "Log in to your TymeBank app or online portal.",
      `Go to "Pay" → "Pay a Beneficiary".`,
      `Add new beneficiary: Account Name "${BANK_DETAILS.accountName}", Account Number ${BANK_DETAILS.accountNumber}, Branch ${BANK_DETAILS.branchCode}.`,
      "Enter the amount and use your name + service as the reference (e.g. John - Web Design).",
      "Confirm the payment and screenshot/save your proof.",
      "Submit your proof below.",
    ],
  },
  {
    id: "capitec",
    label: "Capitec Pay / Banking",
    icon: Smartphone,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    steps: [
      "Open your Capitec app and tap 'Transact'.",
      `Select "Pay" → "Pay Someone".`,
      `Enter account: ${BANK_DETAILS.accountNumber} (TymeBank, branch ${BANK_DETAILS.branchCode}).`,
      "Set amount and reference as: YourName - Service (e.g. Sipho - Phone Repair).",
      "Review, confirm, and save your payment confirmation.",
      "Submit your proof below.",
    ],
  },
  {
    id: "fnb",
    label: "FNB Online Banking / App",
    icon: Building2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    steps: [
      "Log in to FNB Online Banking or open the FNB Banking App.",
      `Go to "Payments" → "Pay".`,
      `Search for or add beneficiary: ${BANK_DETAILS.accountName}, Account ${BANK_DETAILS.accountNumber}, TymeBank.`,
      "Enter the amount and set your reference (Name - Service).",
      "Confirm with your PIN/OTP and take a screenshot.",
      "Submit your proof below.",
    ],
  },
  {
    id: "standard",
    label: "Standard Bank / Internet Banking",
    icon: Building2,
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/30",
    steps: [
      "Log in to Standard Bank Online Banking or the app.",
      `Navigate to "Transact" → "Payments".`,
      `Add beneficiary: ${BANK_DETAILS.accountName}, Account ${BANK_DETAILS.accountNumber}, TymeBank, Branch ${BANK_DETAILS.branchCode}.`,
      "Enter your amount and reference (Name - Service).",
      "Approve payment and save your receipt.",
      "Submit your proof below.",
    ],
  },
  {
    id: "nedbank",
    label: "Nedbank Online / App",
    icon: Building2,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/30",
    steps: [
      "Sign in to Nedbank Money app or Online Banking.",
      `Select "Pay" → "Beneficiaries" → "Add New".`,
      `Add ${BANK_DETAILS.accountName}: Account ${BANK_DETAILS.accountNumber}, TymeBank, Branch ${BANK_DETAILS.branchCode}.`,
      "Enter amount and your reference (Name - Service).",
      "Submit and take a screenshot of the confirmation.",
      "Submit your proof below.",
    ],
  },
  {
    id: "absa",
    label: "ABSA Online / App",
    icon: Building2,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/30",
    steps: [
      "Log in to ABSA Online Banking or the Absa Banking App.",
      `Go to "Payments" → "Pay a Recipient".`,
      `Enter: ${BANK_DETAILS.accountName}, Bank: TymeBank, Account: ${BANK_DETAILS.accountNumber}, Branch: ${BANK_DETAILS.branchCode}.`,
      "Fill in the amount and reference (Name - Service).",
      "Authorise and save your confirmation screen.",
      "Submit your proof below.",
    ],
  },
];

export default function Payment() {
  const [openMethod, setOpenMethod] = useState<string | null>("tymebank");
  const [copied, setCopied] = useState<string | null>(null);
  const [form, setForm] = useState({
    clientName: "", email: "", phone: "",
    amount: "", service: "", paymentMethod: "",
    reference: "", proofDescription: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const { mutate: submitPayment, isPending: loading } = useSubmitPayment({
    mutation: {
      onSuccess: () => setSubmitted(true),
      onError: () => setError("Something went wrong. Please try again or WhatsApp us."),
    },
  });

  function copyToClipboard(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    submitPayment({ data: { ...form, paymentMethod: form.paymentMethod || openMethod || "" } });
  }

  return (
    <main className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-5">
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">Make a Payment</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Pay securely via EFT, online banking, or Capitec Pay — all major South African banks supported.
          </p>
        </div>

        <div className="bg-card/60 border border-border rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" /> Banking Details (EFT to any SA bank)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Account Name", value: BANK_DETAILS.accountName, key: "name" },
              { label: "Bank", value: BANK_DETAILS.bank, key: "bank" },
              { label: "Account Number", value: BANK_DETAILS.accountNumber, key: "acc" },
              { label: "Account Type", value: BANK_DETAILS.accountType, key: "type" },
              { label: "Branch Code", value: BANK_DETAILS.branchCode, key: "branch" },
            ].map(({ label, value, key }) => (
              <div key={key} className="flex items-center justify-between bg-background/60 rounded-xl px-4 py-3 border border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold text-foreground">{value}</p>
                </div>
                <button onClick={() => copyToClipboard(value, key)} className="ml-3 text-muted-foreground hover:text-primary transition-colors">
                  {copied === key ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Use your <span className="text-foreground font-medium">Name + Service</span> as the payment reference (e.g. <em>John - Web Design</em>)
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-lg font-bold text-foreground mb-4">Step-by-step payment guides</h2>
          <div className="space-y-3">
            {PAYMENT_METHODS.map((method) => {
              const Icon = method.icon;
              const isOpen = openMethod === method.id;
              return (
                <div key={method.id} className={`border rounded-xl overflow-hidden transition-all ${method.bg}`}>
                  <button
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                    onClick={() => setOpenMethod(isOpen ? null : method.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${method.color}`} />
                      <span className="font-semibold text-foreground">{method.label}</span>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5">
                      <ol className="space-y-2">
                        {method.steps.map((step, i) => (
                          <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                            <span className={`flex-shrink-0 w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold ${method.color} bg-background/60`}>
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card/60 border border-border rounded-2xl p-6">
          <h2 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-400" /> Submit Payment Confirmation
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Once you've paid, fill in the form below. We'll confirm your payment within a few hours.
          </p>

          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-14 h-14 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Confirmation Received!</h3>
              <p className="text-muted-foreground">
                Thank you! We've received your payment proof and will confirm it shortly.<br />
                For urgent help, WhatsApp us on <a href="https://wa.me/27680459825" className="text-primary underline">068 045 9825</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Full Name *</label>
                  <Input placeholder="Your full name" value={form.clientName} onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))} required />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Email Address *</label>
                  <Input type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Phone Number</label>
                  <Input placeholder="068 000 0000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Amount Paid *</label>
                  <Input placeholder="e.g. R3,500" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} required />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Service Paid For *</label>
                  <Input placeholder="e.g. Web Design" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} required />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Payment Reference Used *</label>
                  <Input placeholder="e.g. John - Web Design" value={form.reference} onChange={e => setForm(f => ({ ...f, reference: e.target.value }))} required />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Payment Method Used *</label>
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                  value={form.paymentMethod || openMethod || ""}
                  onChange={e => setForm(f => ({ ...f, paymentMethod: e.target.value }))}
                  required
                >
                  <option value="">Select your bank / method</option>
                  {PAYMENT_METHODS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Proof / Transaction Description</label>
                <Textarea
                  placeholder="Paste your transaction ID, confirmation number, or describe your proof (e.g. 'Screenshot from Capitec app, ref TXN123456')"
                  value={form.proofDescription}
                  onChange={e => setForm(f => ({ ...f, proofDescription: e.target.value }))}
                  className="min-h-[90px]"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <Button type="submit" className="w-full bg-primary text-black font-bold py-3 text-base" disabled={loading}>
                {loading ? "Submitting..." : "Submit Payment Proof"}
              </Button>
            </form>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Questions about your payment? WhatsApp us at{" "}
          <a href="https://wa.me/27680459825" className="text-primary underline font-medium">068 045 9825</a>
        </div>
      </div>
    </main>
  );
}
