import { motion } from "motion/react";
import { useState } from "react";

const pillars = [
  {
    emoji: "🏙️",
    title: "Local Experience",
    desc: "Years of focused work in Vadodara's residential and commercial property market. We understand the localities, pricing, and timing.",
    num: "01",
  },
  {
    emoji: "💬",
    title: "Straightforward Communication",
    desc: "We don't oversell. You get clear, honest information at every stage — no inflated promises, no vague answers.",
    num: "02",
  },
  {
    emoji: "✓",
    title: "Service Consistency",
    desc: "Every client gets the same level of attention regardless of property size or budget. Consistency is our standard.",
    num: "03",
  },
  {
    emoji: "₹",
    title: "Transparent Pricing",
    desc: "No hidden costs. Fee structures explained before any engagement so there are no surprises at the end.",
    num: "04",
  },
];

function TrustCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "translateY(-8px)" : "translateY(0px)",
        boxShadow: hovered
          ? "0 8px 32px rgba(201,162,39,0.25), 0 0 0 1px rgba(201,162,39,0.3)"
          : "0 2px 10px rgba(28,28,28,0.07)",
        transition: "transform 300ms ease-out, box-shadow 300ms ease-out",
        position: "relative",
        overflow: "hidden",
      }}
      className="bg-background rounded-md"
      data-ocid={`trust.pillar.${index + 1}`}
    >
      {/* Gold left border via inset element (animates width) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: hovered ? 4 : 2,
          backgroundColor: "#C9A227",
          transition: "width 300ms ease-out",
          borderRadius: "4px 0 0 4px",
        }}
      />

      {/* Faint number watermark */}
      <div
        style={{
          position: "absolute",
          top: 8,
          right: 12,
          fontSize: 72,
          fontWeight: 800,
          color: "#C9A227",
          opacity: hovered ? 0.15 : 0.05,
          lineHeight: 1,
          transition: "opacity 300ms ease-out",
          fontFamily: "var(--font-display, Montserrat, sans-serif)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {pillar.num}
      </div>

      <div className="pl-6 pr-5 py-6">
        {/* Emoji icon */}
        <div
          style={{
            fontSize: 26,
            marginBottom: 12,
            display: "inline-block",
            transform: hovered ? "scale(1.2)" : "scale(1)",
            transition: "transform 300ms ease-out",
            filter: hovered ? "sepia(1) saturate(2) hue-rotate(5deg)" : "none",
          }}
          aria-hidden="true"
        >
          {pillar.emoji}
        </div>

        <h3 className="font-display text-base font-bold text-foreground mb-2">
          {pillar.title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {pillar.desc}
        </p>
      </div>
    </motion.div>
  );
}

export function Trust() {
  return (
    <section
      id="trust"
      className="bg-card py-20 md:py-28"
      data-ocid="trust.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold">
              Our Values
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">
              Why Clients{" "}
              <span className="relative inline-block">
                Trust Us
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />
              </span>
            </h2>
            <p className="font-body text-muted-foreground text-base mt-4">
              We keep it straightforward.
            </p>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {pillars.map((pillar, i) => (
            <TrustCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
