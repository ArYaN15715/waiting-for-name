import { CALL_LINK, WHATSAPP_LINK } from "@/data/properties";
import { MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

function addRipple(e: React.MouseEvent<HTMLAnchorElement>, goldColor: boolean) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const ripple = document.createElement("span");
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: ripple-burst 600ms ease-out forwards;
    background: ${goldColor ? "rgba(255,255,255,0.35)" : "rgba(201,162,39,0.35)"};
    width: 80px;
    height: 80px;
    left: ${x - 40}px;
    top: ${y - 40}px;
    pointer-events: none;
  `;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

export function CTASection() {
  const whatsappRef = useRef<HTMLAnchorElement>(null);

  return (
    <section
      id="contact"
      className="py-24 md:py-32 relative overflow-hidden"
      data-ocid="cta.section"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1C1C1C 0%, #2E2A1F 30%, #C9A227 60%, #E5C76B 80%, #A8841E 100%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 8s linear infinite",
        }}
      />

      {/* Charcoal radial overlay — gold-tinted at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(201,162,39,0.10) 0%, rgba(28,28,28,0.82) 55%, rgba(28,28,28,0.96) 100%)",
        }}
      />

      {/* Gold top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, #C9A227, transparent)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span
              className="w-6 h-px opacity-60"
              style={{ background: "#C9A227" }}
            />
            <span
              className="font-body text-xs tracking-widest uppercase"
              style={{ color: "#C9A227" }}
            >
              Get In Touch
            </span>
            <span
              className="w-6 h-px opacity-60"
              style={{ background: "#C9A227" }}
            />
          </div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ color: "#F8F6F1" }}
          >
            Need Property Assistance?
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="font-body text-base mb-10 max-w-sm mx-auto leading-relaxed"
            style={{ color: "rgba(248,246,241,0.65)" }}
          >
            Serving Alkapuri, Gotri, Makarpura and all prime areas of Vadodara
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* WhatsApp button with pulse rings */}
            <div className="relative inline-flex items-center justify-center">
              {/* Pulse ring 1 */}
              <span
                className="absolute inset-0 rounded-sm pointer-events-none"
                style={{
                  border: "2px solid rgba(201,162,39,0.55)",
                  animation: "pulse-ring 2s ease-out infinite",
                }}
              />
              {/* Pulse ring 2 */}
              <span
                className="absolute inset-0 rounded-sm pointer-events-none"
                style={{
                  border: "2px solid rgba(201,162,39,0.35)",
                  animation: "pulse-ring 2s ease-out 0.75s infinite",
                }}
              />

              <a
                ref={whatsappRef}
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => addRipple(e, true)}
                className="relative inline-flex items-center gap-2 px-8 py-3.5 rounded-sm font-display text-sm font-semibold tracking-wide overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #C9A227, #E5C76B)",
                  color: "#1C1C1C",
                  boxShadow: "0 2px 20px rgba(201,162,39,0.45)",
                  transition:
                    "transform 200ms ease-out, box-shadow 200ms ease-out",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "scale(1.04)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 4px 28px rgba(201,162,39,0.65)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "scale(1)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 2px 20px rgba(201,162,39,0.45)";
                }}
                data-ocid="cta.whatsapp_button"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>

            {/* Call button */}
            <a
              href={CALL_LINK}
              onClick={(e) => addRipple(e, false)}
              className="relative inline-flex items-center gap-2 px-8 py-3.5 rounded-sm font-display text-sm font-semibold tracking-wide overflow-hidden"
              style={{
                border: "1.5px solid rgba(248,246,241,0.35)",
                color: "#F8F6F1",
                transition:
                  "transform 200ms ease-out, border-color 200ms ease-out, color 200ms ease-out, box-shadow 200ms ease-out",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = "translateY(-2px)";
                el.style.borderColor = "#C9A227";
                el.style.color = "#E5C76B";
                el.style.boxShadow = "0 2px 16px rgba(201,162,39,0.22)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "rgba(248,246,241,0.35)";
                el.style.color = "#F8F6F1";
                el.style.boxShadow = "none";
              }}
              data-ocid="cta.call_button"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </motion.div>

          {/* Phone number */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 font-body text-xs tracking-widest"
            style={{ color: "rgba(248,246,241,0.35)" }}
          >
            +91 7572905655 · Alkapuri, Vadodara
          </motion.p>
        </motion.div>
      </div>

      <style>{`
        @keyframes gradient-shift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.7; }
          80%  { transform: scale(1.5); opacity: 0;   }
          100% { transform: scale(1.5); opacity: 0;   }
        }

        @keyframes ripple-burst {
          to { transform: scale(3); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
