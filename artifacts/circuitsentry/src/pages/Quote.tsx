import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitMessage } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calculator, MessageSquare, ArrowRight, CheckCircle2, Tag } from "lucide-react";
import { getSaleStatus, applyDiscount } from "@/hooks/use-sale";

const SERVICES = {
  "Website Design (Basic)": 3500,
  "Website Design (Advanced)": 8000,
  "Software Development": 15000,
  "Digital Platform / Portal": 12000,
  "Cellphone Repair": 350,
  "PJOY Phone Unlock": 250,
} as const;

type ServiceKey = keyof typeof SERVICES;

const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone is required"),
  message: z.string().min(10, "Please provide some project details"),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function Quote() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<ServiceKey | "">("");
  const [calculatedRange, setCalculatedRange] = useState<string | null>(null);
  const [discountedRange, setDiscountedRange] = useState<string | null>(null);

  const sale = getSaleStatus();
  const { mutate: submitQuote, isPending } = useSubmitMessage();

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const handleCalculate = () => {
    if (!selectedService) return;
    const basePrice = SERVICES[selectedService];
    const maxPrice = Math.round(basePrice * 1.4);

    const originalRange = `R${basePrice.toLocaleString("en-ZA")} – R${maxPrice.toLocaleString("en-ZA")}`;
    setCalculatedRange(originalRange);

    if (sale.isActive) {
      const discBase = applyDiscount(basePrice, sale.discountPercent);
      const discMax = applyDiscount(maxPrice, sale.discountPercent);
      setDiscountedRange(`R${discBase.toLocaleString("en-ZA")} – R${discMax.toLocaleString("en-ZA")}`);
    } else {
      setDiscountedRange(null);
    }

    setStep(2);
  };

  const onSubmit = (data: QuoteFormValues) => {
    if (!selectedService || !calculatedRange) return;
    const finalPrice = sale.isActive && discountedRange
      ? `${discountedRange} (20% sale discount applied)`
      : calculatedRange;

    submitQuote(
      {
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          service: selectedService,
          estimatedPrice: finalPrice,
          messageType: "quote",
        },
      },
      { onSuccess: () => setStep(3) }
    );
  };

  const sendToWhatsApp = () => {
    const finalPrice = sale.isActive && discountedRange ? discountedRange : calculatedRange;
    const saleNote = sale.isActive ? "\n🎉 *20% WEBSITE SALE APPLIED!*" : "";
    const text = encodeURIComponent(
      `Hello CircuitSentry! I requested a quote online.\n\n` +
        `*Service:* ${selectedService}\n` +
        `*Estimated Price:* ${finalPrice}${saleNote}\n\n` +
        `*My Name:* ${form.getValues().name}\n` +
        `*Phone:* ${form.getValues().phone}\n\n` +
        `*Details:* ${form.getValues().message}`
    );
    window.open(`https://wa.me/27680459825?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen pt-28 pb-20 relative flex flex-col items-center">
      <div className="absolute top-40 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="w-full max-w-2xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 relative">
            <Calculator className="w-8 h-8 text-primary" />
            {sale.isActive && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded-full">
                SALE
              </span>
            )}
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-4">Project Estimator</h1>
          <p className="text-muted-foreground">Select a service to get a rough cost estimate instantly.</p>
          {sale.isActive && (
            <div className="mt-4 inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold px-4 py-2 rounded-full">
              <Tag className="w-4 h-4" />
              {sale.discountPercent}% OFF websites this week — prices already reduced below!
            </div>
          )}
        </div>

        <div className="glass-panel p-6 sm:p-10 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {/* STEP 1: SELECT SERVICE */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col gap-8"
              >
                <div>
                  <label className="block text-sm font-medium text-white mb-4">Select Service Required</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(Object.keys(SERVICES) as ServiceKey[]).map((service) => {
                      const base = SERVICES[service];
                      const isWebsite = service.toLowerCase().includes("website") || service.toLowerCase().includes("web");
                      const showDiscount = sale.isActive && isWebsite;
                      const discounted = showDiscount ? applyDiscount(base, sale.discountPercent) : null;

                      return (
                        <button
                          key={service}
                          onClick={() => setSelectedService(service)}
                          className={`text-left px-4 py-4 rounded-xl border transition-all duration-200 relative ${
                            selectedService === service
                              ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                              : "border-border bg-card/50 text-muted-foreground hover:bg-secondary/80"
                          }`}
                        >
                          {showDiscount && (
                            <span className="absolute top-2 right-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                              -{sale.discountPercent}%
                            </span>
                          )}
                          <span className="font-semibold block mb-1">{service}</span>
                          <span className="text-xs">
                            {showDiscount ? (
                              <>
                                <span className="line-through text-muted-foreground mr-1">
                                  R{base.toLocaleString("en-ZA")}
                                </span>
                                <span className="text-yellow-400 font-bold">
                                  R{discounted!.toLocaleString("en-ZA")}
                                </span>
                              </>
                            ) : (
                              <span className="text-muted-foreground">From R{base.toLocaleString("en-ZA")}</span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Button
                  variant="calculator"
                  size="lg"
                  className="w-full h-16 text-lg mt-4"
                  onClick={handleCalculate}
                  disabled={!selectedService}
                >
                  Calculate Estimate
                </Button>
              </motion.div>
            )}

            {/* STEP 2: FORM & ESTIMATE */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col gap-8"
              >
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                  <p className="text-sm text-primary font-medium uppercase tracking-widest mb-2">Estimated Range</p>
                  {sale.isActive && discountedRange ? (
                    <>
                      <p className="text-sm text-muted-foreground line-through mb-1">{calculatedRange}</p>
                      <p className="text-4xl font-display font-extrabold text-yellow-400 mb-1">{discountedRange}</p>
                      <span className="inline-flex items-center gap-1.5 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full mb-2">
                        <Tag className="w-3 h-3" /> {sale.discountPercent}% SALE DISCOUNT APPLIED
                      </span>
                    </>
                  ) : (
                    <p className="text-4xl font-display font-extrabold text-white mb-2">{calculatedRange}</p>
                  )}
                  <p className="text-sm text-muted-foreground">For: {selectedService}</p>
                </div>

                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white">Full Name</label>
                      <Input placeholder="John Doe" {...form.register("name")} />
                      {form.formState.errors.name && (
                        <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white">Email Address</label>
                      <Input placeholder="john@example.com" type="email" {...form.register("email")} />
                      {form.formState.errors.email && (
                        <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Phone Number (For WhatsApp)</label>
                    <Input placeholder="068 045 9825" {...form.register("phone")} />
                    {form.formState.errors.phone && (
                      <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Project Details / Description</label>
                    <Textarea
                      placeholder="Please describe your requirements, goals, or device model..."
                      {...form.register("message")}
                    />
                    {form.formState.errors.message && (
                      <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/3">
                      Back
                    </Button>
                    <Button type="submit" className="w-2/3" isLoading={isPending}>
                      Save & Continue
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 flex flex-col items-center gap-6"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-3xl font-display font-bold text-white">Quote Saved!</h3>
                {sale.isActive && (
                  <div className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold px-4 py-2 rounded-xl flex items-center gap-2">
                    <Tag className="w-4 h-4" /> Your {sale.discountPercent}% sale discount has been recorded!
                  </div>
                )}
                <p className="text-muted-foreground max-w-md mx-auto">
                  Your details have been securely recorded. For the fastest response, send this estimate directly to our
                  WhatsApp right now.
                </p>
                <Button
                  size="lg"
                  onClick={sendToWhatsApp}
                  className="bg-[#25D366] text-white hover:bg-[#20bd5a] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] w-full sm:w-auto px-8 py-6 text-lg mt-4 h-auto"
                >
                  <MessageSquare className="mr-3 w-6 h-6" />
                  Send Quote on WhatsApp
                </Button>
                <button
                  onClick={() => { setStep(1); setSelectedService(""); setCalculatedRange(null); setDiscountedRange(null); }}
                  className="text-sm text-muted-foreground hover:text-white mt-4 transition-colors"
                >
                  Calculate another quote
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
