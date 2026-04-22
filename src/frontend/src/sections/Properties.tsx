import { CALL_LINK, WHATSAPP_LINK, properties } from "@/data/properties";
import type { Property } from "@/types";
import { Heart, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* ─── Badge styles ─────────────────────────────────────────────────────────── */
const badgeConfig: Record<
  Property["badge"],
  { label: string; className: string }
> = {
  "For Sale": {
    label: "For Sale",
    className: "bg-[#C9A227] text-[#1C1C1C]",
  },
  "For Rent": {
    label: "For Rent",
    className: "bg-[#2E2E2E] text-[#F8F6F1]",
  },
  "Hot Deal": {
    label: "🔥 Hot Deal",
    className: "bg-[#B94040] text-white",
  },
};

/* ─── Count-up hook ─────────────────────────────────────────────────────────── */
function useCountUp(target: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // ease-out cubic
      const eased = 1 - (1 - progress) ** 3;
      setCount(Number.parseFloat((eased * target).toFixed(2)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, trigger]);

  return count;
}

/* ─── Price display ─────────────────────────────────────────────────────────── */
function AnimatedPrice({
  value,
  unit,
  trigger,
}: {
  value: number;
  unit: Property["priceUnit"];
  trigger: boolean;
}) {
  const count = useCountUp(value, 1.2, trigger);
  const display =
    unit === "Cr"
      ? `₹ ${count.toFixed(count % 1 === 0 ? 0 : 1)} Cr`
      : `₹ ${Math.round(count)} L`;
  return (
    <span
      className="font-display text-2xl font-bold"
      style={{ color: "#C9A227" }}
    >
      {trigger ? display : `₹ ${value}${unit === "Cr" ? " Cr" : " L"}`}
    </span>
  );
}

/* ─── Property Card ─────────────────────────────────────────────────────────── */
function PropertyCard({ prop, index }: { prop: Property; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });
  const badge = badgeConfig[prop.badge];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative flex flex-col bg-background rounded-sm overflow-hidden"
      style={{
        boxShadow: "0 2px 12px rgba(28,28,28,0.08)",
        transition: "transform 300ms ease, box-shadow 300ms ease",
      }}
      whileHover={{
        y: -6,
        boxShadow:
          "0 12px 32px rgba(201,162,39,0.18), 0 4px 16px rgba(28,28,28,0.12)",
      }}
      data-ocid={`properties.item.${index + 1}`}
    >
      {/* ── Image wrapper ─────────────────────────────────────── */}
      <div className="relative overflow-hidden" style={{ height: "210px" }}>
        <img
          src={prop.image}
          alt={prop.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Dark gradient overlay — always present, deepens on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-400"
          style={{
            background:
              "linear-gradient(to top, rgba(20,20,15,0.65) 0%, transparent 55%)",
          }}
        />

        {/* "View Details" button slides up on hover */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <button
            type="button"
            className="font-display text-xs font-semibold tracking-wide px-5 py-2 rounded-sm"
            style={{
              background: "linear-gradient(135deg, #C9A227, #E5C76B)",
              color: "#1C1C1C",
            }}
            data-ocid={`properties.view_details_button.${index + 1}`}
            onClick={() => {
              window.open(WHATSAPP_LINK, "_blank", "noopener,noreferrer");
            }}
          >
            View Details
          </button>
        </div>

        {/* Badge top-left */}
        <span
          className={`absolute top-3 left-3 text-[10px] font-display font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm ${badge.className}`}
          data-ocid={`properties.badge.${index + 1}`}
        >
          {badge.label}
        </span>

        {/* Favorite/Share icons top-right */}
        <div className="absolute top-3 right-3 flex gap-1.5">
          <span className="w-7 h-7 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/60 cursor-pointer hover:text-primary transition-colors duration-200">
            <Heart className="w-3.5 h-3.5" />
          </span>
          <span className="w-7 h-7 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/60 cursor-pointer hover:text-primary transition-colors duration-200">
            <Share2 className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5">
        {/* Price */}
        <div className="mb-2">
          <AnimatedPrice
            value={prop.priceValue}
            unit={prop.priceUnit}
            trigger={isInView}
          />
        </div>

        {/* Title */}
        <h3 className="font-display text-base font-bold text-foreground leading-snug mb-1 truncate">
          {prop.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-muted-foreground mb-2">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-primary" />
          <span className="font-body text-xs truncate">{prop.location}</span>
        </div>

        {/* Area + Type */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-body text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-sm">
            {prop.area}
          </span>
          <span className="font-body text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-sm">
            {prop.type}
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-border flex gap-2.5">
          <a
            href={CALL_LINK}
            className="flex-1 inline-flex items-center justify-center gap-1.5 border border-border rounded-sm px-3 py-2 font-body text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors duration-200"
            data-ocid={`properties.call_button.${index + 1}`}
          >
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm px-3 py-2 font-display text-sm font-semibold text-[#1C1C1C] transition-opacity duration-200 hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #C9A227, #E5C76B)" }}
            data-ocid={`properties.whatsapp_button.${index + 1}`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */
export function Properties() {
  return (
    <section
      id="properties"
      className="bg-card py-20 md:py-28"
      data-ocid="properties.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold">
              Listings
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">
              Featured{" "}
              <span className="relative inline-block">
                Properties
                <span
                  className="absolute left-0 right-0 h-0.5 -bottom-1"
                  style={{
                    background: "linear-gradient(90deg, #C9A227, #E5C76B)",
                  }}
                />
              </span>
            </h2>
            <p className="font-body text-muted-foreground text-sm mt-4">
              Sample listings — call or WhatsApp to discuss availability
            </p>
          </motion.div>
        </div>

        {/* Desktop grid / Mobile swipe carousel */}
        <div
          className="
            flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4
            scrollbar-hide
            sm:grid sm:grid-cols-2 sm:overflow-visible sm:snap-none sm:pb-0 sm:mx-0 sm:px-0
            lg:grid-cols-4 lg:max-w-7xl lg:mx-auto
          "
          data-ocid="properties.list"
        >
          {properties.map((prop, i) => (
            <div
              key={prop.id}
              className="snap-start shrink-0 w-[78vw] sm:w-auto"
            >
              <PropertyCard prop={prop} index={i} />
            </div>
          ))}
        </div>

        {/* Mobile scroll hint */}
        <p className="text-center font-body text-xs text-muted-foreground mt-4 sm:hidden">
          ← Swipe to explore →
        </p>
      </div>
    </section>
  );
}
