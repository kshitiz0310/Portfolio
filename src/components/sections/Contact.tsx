import { motion } from "framer-motion";
import { Calendar, Check, Linkedin, Loader2, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FloatingLabel } from "@/components/ui/FloatingLabel";
import { site } from "@/config/site.config";
import { sendContactEmail } from "@/lib/api/contact.functions";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      await sendContactEmail({
        data: {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
      });
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const update =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="contact" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <SectionLabel number="07" text="Contact" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2 max-w-3xl text-center font-display font-light italic text-text-primary"
          style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.1 }}
        >
          Let's build something
          <br />
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-primary"
          >
            worth remembering.
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-md text-center font-sans text-base text-text-muted"
          style={{ lineHeight: 1.7 }}
        >
          {site.contactSubtext}
        </motion.p>

        {/* Three options */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
            {
              icon: Linkedin,
              label: "LinkedIn",
              value: "Connect on LinkedIn",
              href: site.social.linkedin,
            },
            {
              icon: Calendar,
              label: "Schedule",
              value: "Book a 30-min call",
              href: site.calendlyUrl,
            },
          ].map(({ icon: Icon, label, value, href }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-[4px] border bg-card p-6 transition-all duration-500 hover:-translate-y-0.5"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)";
              }}
            >
              <Icon size={18} className="text-primary" />
              <p
                className="mt-4 font-mono text-[11px] uppercase text-text-muted"
                style={{ letterSpacing: "0.18em" }}
              >
                {label}
              </p>
              <p className="mt-1 font-sans text-[14px] text-text-primary">{value}</p>
            </motion.a>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="mx-auto mt-20 max-w-[600px]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <FloatingLabel
              label="Name"
              name="name"
              value={form.name}
              onChange={update("name")}
              required
            />
            <FloatingLabel
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={update("email")}
              required
            />
          </div>
          <div className="mt-10">
            <FloatingLabel
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={update("subject")}
              required
            />
          </div>
          <div className="mt-10">
            <FloatingLabel
              label="Message"
              multiline
              name="message"
              value={form.message}
              onChange={update("message")}
              required
            />
          </div>

          <div className="mt-12 flex flex-col items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-3 bg-primary px-10 py-3.5 font-sans text-[13px] uppercase text-background transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_8px_32px_rgba(201,168,76,0.25)] disabled:opacity-70"
              style={{ letterSpacing: "0.18em", borderRadius: "2px" }}
            >
              {status === "sending" && <Loader2 size={14} className="animate-spin" />}
              {status === "sent" && <Check size={14} />}
              {status === "sending" ? "Sending" : status === "sent" ? "Sent" : "Send Message →"}
            </button>
            {status === "error" && (
              <span
                className="font-mono text-[11px] uppercase text-red-400"
                style={{ letterSpacing: "0.15em" }}
              >
                Something went wrong — please email me directly.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
