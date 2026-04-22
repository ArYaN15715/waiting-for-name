import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const areas = [
  {
    name: "Alkapuri",
    tagline: "Premium residential hub",
    desc: "Vadodara's most sought-after address — premium homes and commercial spaces.",
  },
  {
    name: "Makarpura",
    tagline: "Industrial & residential blend",
    desc: "Business properties with strong road connectivity and mixed-use appeal.",
  },
  {
    name: "Gotri",
    tagline: "Emerging growth corridor",
    desc: "Fast-growing residential neighbourhood with excellent future potential.",
  },
];

// Decorative pin positions as % within the map container
const decorativePins = [
  { id: "pin-alkapuri", top: "38%", left: "48%", delay: 0, label: "Alkapuri" },
  {
    id: "pin-makarpura",
    top: "55%",
    left: "62%",
    delay: 0.18,
    label: "Makarpura",
  },
  { id: "pin-gotri", top: "28%", left: "33%", delay: 0.32, label: "Gotri" },
];

export function Location() {
  const [activeArea, setActiveArea] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      id="location"
      className="section-bg-alt py-20 md:py-28"
      data-ocid="location.section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold">
              Where We Operate
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">
              Our Service{" "}
              <span className="relative inline-block">
                Area
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />
              </span>
            </h2>
            <p className="font-body text-muted-foreground text-base mt-4 max-w-md mx-auto">
              Specialized in Alkapuri and prime areas of Vadodara
            </p>
          </motion.div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
          {/* Left: area cards */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-foreground mb-6">
              Key Areas We Serve
            </h3>

            {areas.map((area, i) => {
              const isActive = activeArea === area.name;
              return (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.42, delay: i * 0.12 }}
                  onClick={() => setActiveArea(isActive ? null : area.name)}
                  className="relative flex gap-4 items-start p-4 rounded-sm cursor-pointer transition-all duration-200 border"
                  style={{
                    borderColor: isActive ? "#C9A227" : "rgba(201,162,39,0.18)",
                    background: isActive
                      ? "rgba(201,162,39,0.07)"
                      : "transparent",
                    borderLeftWidth: isActive ? "3px" : "1px",
                  }}
                  data-ocid={`location.area.${i + 1}`}
                >
                  {/* Gold pin icon with drop animation */}
                  <motion.div
                    initial={{ y: -8, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.12 + 0.2,
                      type: "spring",
                      stiffness: 200,
                      damping: 12,
                    }}
                    className="mt-0.5 shrink-0"
                  >
                    <MapPin className="w-5 h-5" style={{ color: "#C9A227" }} />
                  </motion.div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display text-sm font-bold text-foreground">
                        {area.name}
                      </span>
                      <span
                        className="font-body text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(201,162,39,0.12)",
                          color: "#A8841E",
                        }}
                      >
                        {area.tagline}
                      </span>
                    </div>
                    <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* Location badge */}
            <div className="flex items-center gap-2 mt-6 pt-5 border-t border-border">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="font-body text-sm text-muted-foreground">
                Serving Alkapuri, Vadodara, Gujarat
              </span>
            </div>
          </motion.div>

          {/* Right: Google Map with decorative pins */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="relative"
            data-ocid="location.map"
          >
            {/* Decorative gold frame */}
            <div
              className="absolute -inset-1.5 rounded-sm pointer-events-none z-0"
              style={{
                background:
                  "linear-gradient(135deg, #C9A227 0%, transparent 40%, transparent 60%, #E5C76B 100%)",
                opacity: 0.35,
              }}
            />

            {/* Map container */}
            <div
              className="relative rounded-sm overflow-hidden z-10"
              style={{
                boxShadow:
                  "0 4px 32px rgba(201,162,39,0.18), 0 1px 4px rgba(0,0,0,0.12)",
                border: "1px solid rgba(201,162,39,0.3)",
              }}
            >
              {/* Shimmer overlay — fades out when map loads */}
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                animate={{ opacity: mapLoaded ? 0 : 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  background:
                    "linear-gradient(90deg, #F1EFEA 0%, #EAE4D8 50%, #F1EFEA 100%)",
                  backgroundSize: "200% 100%",
                  animation: mapLoaded
                    ? "none"
                    : "shimmer 1.5s infinite linear",
                }}
              />

              <iframe
                title="Alkapuri, Vadodara"
                src="https://maps.google.com/maps?q=Alkapuri,+Vadodara,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                style={{
                  width: "100%",
                  height: "400px",
                  border: 0,
                  display: "block",
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
              />

              {/* Decorative SVG pin markers */}
              {decorativePins.map((pin) => (
                <motion.div
                  key={pin.id}
                  initial={{ y: -30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 10,
                    delay: 0.6 + pin.delay,
                  }}
                  className="absolute z-30 pointer-events-none"
                  style={{ top: pin.top, left: pin.left }}
                >
                  <svg
                    width="22"
                    height="28"
                    viewBox="0 0 22 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-md"
                    aria-label={`Location pin: ${pin.label}`}
                    role="img"
                  >
                    <path
                      d="M11 0C4.925 0 0 4.925 0 11c0 7.5 11 17 11 17s11-9.5 11-17C22 4.925 17.075 0 11 0z"
                      fill="#C9A227"
                    />
                    <circle cx="11" cy="11" r="4.5" fill="#1C1C1C" />
                    <circle cx="11" cy="11" r="2.5" fill="#E5C76B" />
                  </svg>
                  {/* Ripple ring under pin */}
                  <motion.div
                    animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                    transition={{
                      duration: 1.8,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: pin.delay,
                      ease: "easeOut",
                    }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
                    style={{ background: "rgba(201,162,39,0.5)" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
}
