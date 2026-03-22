import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitMessage } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageSquare, Send } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone is required"),
  message: z.string().min(10, "Please provide some details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const { mutate: submitMessage, isPending, isSuccess } = useSubmitMessage();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = (data: ContactFormValues) => {
    submitMessage({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        messageType: "contact"
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Message Sent!",
          description: "Your message has been securely recorded.",
        });
      }
    });
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello CircuitSentry! I sent a message online.\n\n` +
      `*Name:* ${form.getValues().name}\n` +
      `*Message:* ${form.getValues().message}`
    );
    window.open(`https://wa.me/27680459825?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Get In Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have a question, need an urgent repair, or want to discuss a large project? We're available and ready to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Contact Info */}
          <div className="space-y-10">
            <div className="glass-panel p-8 rounded-2xl border border-primary/20 bg-primary/5">
              <h3 className="text-2xl font-bold text-white mb-6">Direct Contact</h3>
              
              <div className="space-y-6">
                <a href="tel:+27680459825" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Call for Emergencies</p>
                    <p className="text-xl font-bold text-white group-hover:text-primary transition-colors">068 045 9825</p>
                  </div>
                </a>

                <a href="https://wa.me/27680459825" target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/30 transition-colors">
                    <MessageSquare className="w-6 h-6 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">WhatsApp Chat</p>
                    <p className="text-xl font-bold text-white group-hover:text-[#25D366] transition-colors">068 045 9825</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Service Area</p>
                    <p className="font-medium text-white">South Africa (Nationwide)</p>
                  </div>
                </div>
              </div>
            </div>

            <img 
              src={`${import.meta.env.BASE_URL}images/about-circuit.png`} 
              alt="Electrical Panel abstract"
              className="w-full h-64 object-cover rounded-2xl opacity-60 mix-blend-luminosity border border-white/5"
            />
          </div>

          {/* Contact Form */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl">
            <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
            
            {isSuccess ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h4>
                <p className="text-muted-foreground mb-8">
                  We've received your details. If this is urgent, please send it directly to our WhatsApp.
                </p>
                <Button 
                  onClick={openWhatsApp}
                  className="bg-[#25D366] text-white hover:bg-[#20bd5a] w-full"
                  size="lg"
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Continue to WhatsApp
                </Button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Full Name</label>
                    <Input placeholder="Jane Doe" {...form.register("name")} />
                    {form.formState.errors.name && <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Email Address</label>
                    <Input placeholder="jane@example.com" type="email" {...form.register("email")} />
                    {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Phone Number</label>
                  <Input placeholder="068 045 9825" {...form.register("phone")} />
                  {form.formState.errors.phone && <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[150px]" {...form.register("message")} />
                  {form.formState.errors.message && <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>}
                </div>

                <Button type="submit" className="w-full h-14 text-lg" isLoading={isPending}>
                  Send Message
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
