import { CALL_LINK, WHATSAPP_LINK } from "@/data/properties";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

const TRUST_BADGES = [
  "500+ Transactions",
  "15+ Years Experience",
  "Alkapuri Specialist",
  "Clear Communication",
];

const PARTICLES = [
  { id: 1, left: "8%", duration: 12, delay: 0 },
  { id: 2, left: "22%", duration: 9, delay: 2.5 },
  { id: 3, left: "38%", duration: 14, delay: 1 },
  { id: 4, left: "55%", duration: 10, delay: 4 },
  { id: 5, left: "68%", duration: 11, delay: 0.8 },
  { id: 6, left: "80%", duration: 13, delay: 3 },
  { id: 7, left: "92%", duration: 8, delay: 1.8 },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax — update CSS vars, no re-renders
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = ((e.clientX - rect.left - cx) / cx) * -15;
    const dy = ((e.clientY - rect.top - cy) / cy) * -8;
    el.style.setProperty("--mouse-x", `${dx}px`);
    el.style.setProperty("--mouse-y", `${dy}px`);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    // Only enable on devices with fine pointer (desktop)
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  // Scroll-based scroll hint fade
  const { scrollY } = useScroll();
  const scrollHintOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
      style={{ "--mouse-x": "0px", "--mouse-y": "0px" } as React.CSSProperties}
    >
      {/* ── Layer 1: Base gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #1C1C1C 0%, #2E2A1F 100%)",
        }}
      />

      {/* ── Layer 2: Gold geometric mesh ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 15% 60%, rgba(201,162,39,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 60% 50% at 85% 25%, rgba(229,199,107,0.05) 0%, transparent 55%),
            radial-gradient(ellipse 40% 30% at 50% 90%, rgba(168,132,30,0.04) 0%, transparent 50%)
          `,
        }}
      />

      {/* ── Layer 3: Ken Burns image ── */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.22,
          willChange: "transform",
          animation: "kenBurns 20s ease-in-out infinite alternate",
          transform: "translate(var(--mouse-x), var(--mouse-y)) scale(1.0)",
        }}
      />

      {/* ── Layer 4: Dark gradient overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(170deg, rgba(28,28,28,0.60) 0%, rgba(20,20,15,0.78) 100%)",
        }}
      />

      {/* ── Layer 5: Centre warm glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 50% 50%, rgba(201,162,39,0.08) 0%, transparent 70%)",
        }}
      />

      {/* ── Floating particles ── */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute bottom-0 pointer-events-none rounded-full"
          style={{
            left: p.left,
            width: "3px",
            height: "3px",
            backgroundColor: "rgba(201,162,39,0.20)",
            willChange: "transform, opacity",
            animation: `particleFloat ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 mb-7"
        >
          <span
            className="inline-block px-4 py-1.5 font-body text-xs tracking-[0.18em] uppercase rounded-sm"
            style={{
              border: "1px solid rgba(201,162,39,0.50)",
              color: "#E5C76B",
              background: "rgba(201,162,39,0.06)",
              letterSpacing: "0.18em",
            }}
          >
            Vadodara&rsquo;s Trusted Property Partner
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="font-display font-bold leading-[1.08] tracking-tight mb-5"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 5rem)",
            color: "#F8F6F1",
          }}
        >
          Professional Property
          <br />
          <span className="relative inline-block mt-1">
            <span className="gold-text">Services in Vadodara</span>
            <motion.span
              className="absolute -bottom-1.5 left-0 right-0 h-0.5"
              style={{ background: "linear-gradient(90deg, #C9A227, #E5C76B)" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
            />
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="font-body text-base sm:text-lg mt-4 mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ color: "rgba(248,246,241,0.68)" }}
        >
          Transparent dealings, clear communication, and deep local knowledge
          across Alkapuri and Vadodara&rsquo;s prime neighbourhoods.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={CALL_LINK}
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-sm font-display text-sm font-bold tracking-wide transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #C9A227, #E5C76B)",
              color: "#1C1C1C",
              boxShadow: "0 4px 20px rgba(201,162,39,0.35)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform =
                "scale(1.03)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 6px 28px rgba(201,162,39,0.55)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform =
                "scale(1)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 4px 20px rgba(201,162,39,0.35)";
            }}
            data-ocid="hero.call_button"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-sm font-display text-sm font-bold tracking-wide transition-all duration-300"
            style={{
              border: "1.5px solid rgba(201,162,39,0.70)",
              color: "#E5C76B",
              background: "rgba(201,162,39,0.04)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "linear-gradient(135deg, #C9A227, #E5C76B)";
              (e.currentTarget as HTMLAnchorElement).style.color = "#1C1C1C";
              (e.currentTarget as HTMLAnchorElement).style.transform =
                "scale(1.03)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor =
                "transparent";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "rgba(201,162,39,0.04)";
              (e.currentTarget as HTMLAnchorElement).style.color = "#E5C76B";
              (e.currentTarget as HTMLAnchorElement).style.transform =
                "scale(1)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor =
                "rgba(201,162,39,0.70)";
            }}
            data-ocid="hero.whatsapp_button"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
        </motion.div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {TRUST_BADGES.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.9 + i * 0.15,
                ease: "easeOut",
              }}
              className="font-body text-xs tracking-wide px-3 py-1.5 rounded-sm"
              style={{
                color: "rgba(248,246,241,0.60)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {badge}
            </motion.span>
          ))}
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        style={{ opacity: scrollHintOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <span
          className="font-body text-[10px] tracking-widest uppercase"
          style={{ color: "rgba(201,162,39,0.55)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown
            className="w-5 h-5"
            style={{ color: "rgba(201,162,39,0.55)" }}
          />
        </motion.div>
      </motion.div>

      {/* ── Bottom page-blend gradient ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, oklch(0.972 0.008 75) 100%)",
        }}
      />

      {/* ── Ken Burns + particle keyframes ── */}
      <style>{`
        @keyframes kenBurns {
          from { transform: translate(var(--mouse-x, 0px), var(--mouse-y, 0px)) scale(1.0); }
          to   { transform: translate(var(--mouse-x, 0px), var(--mouse-y, 0px)) scale(1.08); }
        }
        @keyframes particleFloat {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          85%  { opacity: 0.18; }
          100% { transform: translateY(-90vh) translateX(12px); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
