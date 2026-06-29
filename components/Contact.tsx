"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { BRAND } from "@/lib/data";

const INFO = [
  {
    icon: Mail,
    label: "Email Us",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: BRAND.phone,
    href: `tel:${BRAND.phone.replace(/\s+/g, "")}`,
  },
  { icon: MapPin, label: "Location", value: BRAND.address, href: null },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading mt-3">Get in Touch</h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-muted">
            Have a question or want to learn more? We&apos;d love to hear from
            you.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Info column */}
          <div className="space-y-6 lg:col-span-2">
            {INFO.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block text-sm leading-relaxed text-ink-muted transition-colors hover:text-brand-600"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-line bg-cream-50 p-4">
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-brand-500" />
                <p className="text-sm font-semibold text-ink">Response Time</p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                We typically respond within 24 hours. For urgent matters, reach
                us directly.
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="card space-y-4 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full Name" required placeholder="Your name" />
              <Field
                label="Email"
                required
                type="email"
                placeholder="you@example.com"
              />
            </div>
            <Field label="Subject" placeholder="What is this regarding?" />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-soft">
                Message <span className="text-brand-500">*</span>
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell us how we can help you..."
                className="w-full resize-none rounded-2xl border border-line bg-cream-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand-300 focus:bg-white"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              {sent ? "Message Sent ✓" : "Send Message"}
              {!sent && <Send size={15} />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label} {required && <span className="text-brand-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-line bg-cream-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand-300 focus:bg-white"
      />
    </div>
  );
}
