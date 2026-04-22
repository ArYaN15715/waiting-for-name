import { Building2, Eye, MessageSquare, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const cards = [
  {
    icon: Building2,
    title: "Local Expertise",
    desc: "Dedicated focus on Alkapuri and premium Vadodara areas. We know the market — the prices, the trends, and the nuances.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    desc: "No jargon. Direct updates, honest timelines, and clear next steps so you always know where things stand.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    desc: "Every step — from listing to handover — is explained upfront. No surprises, no hidden procedures.",
  },
  {
    icon: Shield,
    title: "Service Consistency",
    desc: "Same quality of attention whether it's a flat or a commercial property. Every client matters equally.",
  },
];

function ApproachCard({
  card,
  index,
}: {
  card: (typeof cards)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = card.icon;

  return (
    <motion.div
      key={card.title}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "translateY(-6px)" : "translateY(0px)",
        boxShadow: hovered
          ? "0 8px 32px rgba(201,162,39,0.25), 0 0 0 1px rgba(201,162,39,0.3)"
          : "0 2px 8px rgba(28,28,28,0.07)",
        borderLeftWidth: hovered ? "4px" : "2px",
        borderLeftColor: "#C9A227",
        borderLeftStyle: "solid",
        backgroundColor: hovered ? "rgba(201,162,39,0.04)" : "#F8F6F1",
        transition:
          "transform 300ms ease-out, box-shadow 300ms ease-out, border-left-width 300ms ease-out, background-color 300ms ease-out",
      }}
      className="rounded-md p-6 cursor-default"
      data-ocid={`approach.card.${index + 1}`}
    >
      <div className="mb-4">
        <Icon
          style={{
            width: 24,
            height: 24,
            color: "#C9A227",
            transform: hovered ? "scale(1.15)" : "scale(1)",
            transition: "transform 300ms ease-out",
          }}
        />
      </div>
      <h3 className="font-display text-base font-bold text-foreground mb-2">
        {card.title}
      </h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        {card.desc}
      </p>
    </motion.div>
  );
}

export function OurApproach() {
  return (
    <section
      id="approach"
      className="section-bg-alt py-20 md:py-28"
      data-ocid="approach.section"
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
              How We Work
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">
              Our{" "}
              <span className="relative inline-block">
                Approach
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />
              </span>
            </h2>
            <p className="font-body text-muted-foreground text-base mt-4 max-w-md mx-auto">
              How we work with every client
            </p>
          </motion.div>
        </div>

        {/* Split layout: cards left, image right */}
        <div className="flex flex-col lg:flex-row gap-10 max-w-5xl mx-auto items-stretch">
          {/* Left: 2×2 card grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cards.map((card, i) => (
              <ApproachCard key={card.title} card={card} index={i} />
            ))}
          </div>

          {/* Right: decorative image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:w-80 xl:w-96 rounded-md overflow-hidden relative flex-shrink-0 min-h-[280px]"
            data-ocid="approach.image"
          >
            <div className="w-full h-full group overflow-hidden rounded-md">
              <img
                src="https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80"
                alt="Professional property advisory"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{
                  transition: "transform 600ms ease-out",
                  minHeight: 280,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)";
                }}
              />
            </div>
            {/* Gold overlay tint */}
            <div
              className="absolute inset-0 rounded-md pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(201,162,39,0.12) 0%, rgba(28,28,28,0.35) 100%)",
              }}
            />
            {/* Caption badge */}
            <div
              className="absolute bottom-4 left-4 right-4 rounded px-3 py-2"
              style={{ background: "rgba(28,28,28,0.72)" }}
            >
              <p className="font-body text-xs text-white/90 leading-snug">
                Trusted property advisory in Vadodara since day one
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
