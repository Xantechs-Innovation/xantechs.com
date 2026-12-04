import {
  Mail,
  MessageSquare,
  ArrowRight,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedBeams from "@/components/ui/AnimatedBeams";
import { useState, FormEvent } from "react";

const SUBJECT_OPTIONS = [
  "New project",
  "App support",
  "Collaboration",
  "Something else",
];

const CONTACT_EMAIL = "Xantechs00@gmail.com";

/**
 * Web3Forms delivers the POST straight to CONTACT_EMAIL, so the visitor never
 * needs a mail client.
 *
 * Setup (free, no account): enter CONTACT_EMAIL at https://web3forms.com and
 * paste the access key it emails you below. Until a key is present the form
 * falls back to opening the visitor's mail app.
 */
const WEB3FORMS_ACCESS_KEY = "174df601-4bcf-4749-95a4-acc90315b54c";

const isDirectSendEnabled = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
  WEB3FORMS_ACCESS_KEY,
);

type Status = "idle" | "sending" | "success" | "error";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const { name, email, subject, message } = formData;

    // Not configured yet — fall back to the visitor's mail client.
    if (!isDirectSendEnabled) {
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject || "New Contact Form Submission",
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoLink;
      return;
    }

    setStatus("sending");

    // Never leave the button spinning if the mail service stalls.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: subject
            ? `${subject} — xantechs.com`
            : "New enquiry from xantechs.com",
          from_name: "XANTECHS website",
          name,
          email,
          message,
          botcheck: "",
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message || "Submission failed");
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isSending = status === "sending";

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-secondary/30 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern" />
      <AnimatedBeams className="opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-wide uppercase text-sm">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Interested in our work, want to collaborate, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="block rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card className="group bg-card/80 backdrop-blur-sm border-border hover:border-primary/30 hover:shadow-card transition-all duration-300">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email Us</p>
                    <p className="text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
                  </div>
                </CardContent>
              </Card>
            </a>

            <Card className="group bg-card/80 backdrop-blur-sm border-border hover:border-primary/30 hover:shadow-card transition-all duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
                  <MessageSquare className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Quick Response</p>
                  <p className="text-sm text-muted-foreground">Within 24 hours</p>
                </div>
              </CardContent>
            </Card>

            <Card className="group bg-card/80 backdrop-blur-sm border-border hover:border-primary/30 hover:shadow-card transition-all duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">Remote-first, Worldwide</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 bg-card/80 backdrop-blur-sm border-border shadow-card">
            <CardContent className="p-6 md:p-8">
              {status === "success" ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Message sent</h3>
                  <p className="max-w-sm text-muted-foreground">
                    Thanks for reaching out — we'll get back to you within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setStatus("idle")}
                    className="mt-2"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-sm font-medium text-foreground">Name</label>
                      <Input
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={isSending}
                        placeholder="Your name"
                        className="bg-background border-border focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-sm font-medium text-foreground">Email</label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSending}
                        placeholder="you@example.com"
                        className="bg-background border-border focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="text-sm font-medium text-foreground">
                      Subject <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={isSending}
                        className="flex h-10 w-full appearance-none rounded-md border border-border bg-background px-3 py-2 pr-9 text-base text-foreground ring-offset-background transition-colors focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      >
                        <option value="">Choose a topic</option>
                        {SUBJECT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-sm font-medium text-foreground">Message</label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={isSending}
                      placeholder="Tell us what's on your mind..."
                      className="bg-background border-border focus:border-primary min-h-[120px]"
                    />
                  </div>

                  {/* Spam trap — bots fill this, people never see it */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSending}
                    className="w-full gradient-primary shadow-glow group h-12"
                  >
                    {isSending ? "Sending…" : "Send Message"}
                    {!isSending && (
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </Button>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span>
                        Something went wrong sending that. Email us directly at{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
                          {CONTACT_EMAIL}
                        </a>
                        .
                      </span>
                    </p>
                  )}

                  <p className="text-center text-xs text-muted-foreground">
                    {isDirectSendEnabled
                      ? "Goes straight to our inbox — no email app needed."
                      : "We'll reply within 24 hours."}
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
