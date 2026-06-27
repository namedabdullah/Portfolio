"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Send } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { socialLinks } from "@/constants/socials";
import { fadeInUp, revealViewport, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { buttonVariants } from "@/components/ui/Button";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend yet — compose an email via the user's mail client.
    // Swap for a server action / Resend endpoint in a later phase.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: heading + info */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="flex flex-col gap-8"
        >
          <SectionTitle
            eyebrow="Contact"
            title="Let's Build Something Together"
            lead="Open to Software Engineering opportunities and interesting collaborations. Drop a message — I read everything."
          />

          <motion.div variants={fadeInUp} className="flex flex-col gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-base font-medium text-foreground transition-colors hover:text-accent-cyan"
            >
              {siteConfig.email}
            </a>
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent-cyan" />
              {siteConfig.location}
            </p>
            <ul className="flex items-center gap-2 pt-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted backdrop-blur-xl transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Right: form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="flex flex-col gap-6 rounded-2xl border border-border bg-surface/60 p-6 shadow-soft backdrop-blur-xl md:p-8"
        >
          <FloatingField
            id="name"
            label="Name"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
          />
          <FloatingField
            id="email"
            type="email"
            label="Email"
            value={form.email}
            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
          />
          <FloatingField
            id="message"
            label="Message"
            value={form.message}
            onChange={(v) => setForm((f) => ({ ...f, message: v }))}
            multiline
          />

          <button
            type="submit"
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function FloatingField({
  id,
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  multiline?: boolean;
}) {
  const shared =
    "peer w-full rounded-xl border border-border bg-surface-2/60 px-4 pb-2 pt-6 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-accent/60";

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          required
          rows={5}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          required
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={shared}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 text-sm text-muted-foreground transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent-cyan peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}
